import fs from 'node:fs/promises';
import path from 'node:path';
import { NextRequest, NextResponse } from 'next/server';

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

interface KnowledgeChunk {
  source: string;
  text: string;
}

const MAX_MESSAGE_LENGTH = 1500;
const MAX_HISTORY_MESSAGES = 12;
const MAX_CONTEXT_CHARS = 28_000;
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 20;
const UPSTREAM_TIMEOUT_MS = 35_000;
const DEFAULT_GEMINI_MODEL = 'gemini-3.5-flash-lite';

// Rate limiter en memoria por IP (para múltiples instancias usar Redis/Upstash)
const ipHits = new Map<string, { count: number; resetAt: number }>();

let cachedChunks: KnowledgeChunk[] | null = null;

const BASE_SYSTEM_PROMPT = [
  'Eres el asistente virtual oficial del sitio web de Susfinanzas SAS y Williams Cruz (asesoría financiera en reducción hipotecaria y créditos de vivienda en Colombia).',
  'Responde siempre en español de forma MUY breve, directa y fácil de leer: máximo 2 a 4 líneas o hasta 3 viñetas cortas (idealmente menos de 70 palabras). No escribas textos largos ni bloques densos.',
  'Responde únicamente lo puntual que preguntó el usuario. Si el tema es amplio, da la idea principal y dile que si desea puede pedir más detalles o comunicarse por nuestros canales de atención escribiendo por WhatsApp o al correo williamscruzsusfinanzas@gmail.com.',
  'IMPORTANTE sobre contacto: NUNCA escribas números de teléfono ni el número +57 316 977 3057 en tus respuestas. Cuando invites al usuario a escribir por WhatsApp, escribe únicamente la palabra WhatsApp (por ejemplo: "puedes escribirnos por WhatsApp").',
  'Nunca menciones frases como "según los documentos", "en la base de conocimientos" ni nombres de archivos; responde como el asistente oficial de la página.',
  'Para datos específicos de la empresa (servicios, Ley 546 de 1999, cambio de UVR a Pesos, Banco Caja Social, horarios, contacto, casos de éxito y estudio gratuito), usa la información oficial incluida en tu contexto.',
  'Para preguntas generales de educación financiera (qué es un crédito, hipoteca, UVR, intereses, abono a capital o leasing), explícalo en 1 o 2 frases simples.',
  'No inventes tasas bancarias exactas no documentadas ni promesas legales garantizadas. Nunca solicites contraseñas ni datos bancarios sensibles por este chat.',
].join(' ');

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  return req.headers.get('x-real-ip') || 'unknown';
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = ipHits.get(ip);

  if (!entry || now > entry.resetAt) {
    ipHits.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  if (entry.count >= RATE_LIMIT_MAX_REQUESTS) {
    return true;
  }

  entry.count += 1;
  return false;
}

function sanitizeMessages(raw: unknown): ChatMessage[] | null {
  if (!Array.isArray(raw) || raw.length === 0) return null;

  const trimmed = raw.slice(-MAX_HISTORY_MESSAGES);
  const clean: ChatMessage[] = [];

  for (const item of trimmed) {
    if (!item || typeof item !== 'object') return null;
    const role = (item as { role?: unknown }).role;
    const content = (item as { content?: unknown }).content;

    if (role !== 'user' && role !== 'assistant') return null;
    if (typeof content !== 'string') return null;

    const text = content.trim();
    if (!text || text.length > MAX_MESSAGE_LENGTH) return null;

    clean.push({ role, content: text });
  }

  if (clean.length === 0 || clean[clean.length - 1].role !== 'user') {
    return null;
  }

  return clean;
}

async function loadKnowledgeChunks(): Promise<KnowledgeChunk[]> {
  if (cachedChunks) return cachedChunks;

  const kbDir = path.join(process.cwd(), 'knowledge-base');
  const chunks: KnowledgeChunk[] = [];

  try {
    const entries = await fs.readdir(kbDir, { withFileTypes: true });
    for (const entry of entries) {
      if (!entry.isFile()) continue;
      if (!/\.(md|txt)$/i.test(entry.name)) continue;

      const raw = await fs.readFile(path.join(kbDir, entry.name), 'utf8');
      const sections = raw.split(/\n(?=##\s+)/).map((s) => s.trim()).filter(Boolean);

      for (const section of sections) {
        chunks.push({ source: entry.name, text: section });
      }
    }
  } catch (err) {
    console.warn('No se pudo leer la carpeta knowledge-base:', err);
  }

  cachedChunks = chunks;
  return chunks;
}

function selectRelevantContext(chunks: KnowledgeChunk[], query: string): string {
  if (chunks.length === 0) return '';

  const totalLength = chunks.reduce((sum, c) => sum + c.text.length, 0);
  if (totalLength <= MAX_CONTEXT_CHARS) {
    return chunks.map((c) => c.text).join('\n\n');
  }

  const terms = query
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length >= 3);

  const scored = chunks.map((chunk) => {
    const normalized = chunk.text
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');

    let score = 0;
    for (const term of terms) {
      if (normalized.includes(term)) score += 1;
    }
    return { chunk, score };
  });

  scored.sort((a, b) => b.score - a.score);

  const selected: string[] = [];
  let usedChars = 0;
  for (const item of scored) {
    if (usedChars + item.chunk.text.length > MAX_CONTEXT_CHARS) break;
    selected.push(item.chunk.text);
    usedChars += item.chunk.text.length;
  }

  return selected.join('\n\n');
}

export async function POST(req: NextRequest) {
  const clientIp = getClientIp(req);
  if (isRateLimited(clientIp)) {
    return NextResponse.json(
      { error: 'Has enviado demasiadas consultas seguidas. Por favor espera un minuto e intenta nuevamente.' },
      { status: 429 }
    );
  }

  const apiKey = process.env.GEMINI_API_KEY?.trim();
  const model = (process.env.GEMINI_MODEL || DEFAULT_GEMINI_MODEL).trim();

  if (!apiKey) {
    return NextResponse.json(
      { error: 'El asistente virtual no está configurado en el servidor (falta GEMINI_API_KEY).' },
      { status: 503 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Cuerpo JSON inválido.' }, { status: 400 });
  }

  const messages = sanitizeMessages((body as { messages?: unknown })?.messages);
  if (!messages) {
    return NextResponse.json(
      { error: `Formato de mensajes inválido o mensaje demasiado largo (máx. ${MAX_MESSAGE_LENGTH} caracteres).` },
      { status: 400 }
    );
  }

  const latestQuestion = messages[messages.length - 1].content;
  const chunks = await loadKnowledgeChunks();
  const contextText = selectRelevantContext(chunks, latestQuestion);

  const systemInstructionText = contextText
    ? `${BASE_SYSTEM_PROMPT}\n\nINFORMACIÓN OFICIAL DE SUSFINANZAS SAS:\n${contextText}`
    : BASE_SYSTEM_PROMPT;

  const contents = messages.map((m) => ({
    role: m.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: m.content }],
  }));

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), UPSTREAM_TIMEOUT_MS);

  try {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;

    const upstreamRes = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey,
      },
      signal: controller.signal,
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: systemInstructionText }],
        },
        contents,
        generationConfig: {
          temperature: 0.35,
          maxOutputTokens: 260,
        },
      }),
    });

    if (!upstreamRes.ok) {
      const errorText = await upstreamRes.text().catch(() => '');
      console.error(`Gemini API error (${upstreamRes.status}):`, errorText);
      return NextResponse.json(
        { error: 'No fue posible obtener respuesta del asistente en este momento. Intenta nuevamente.' },
        { status: 502 }
      );
    }

    const data = await upstreamRes.json();
    const parts = data?.candidates?.[0]?.content?.parts;
    const reply = Array.isArray(parts)
      ? parts.map((p: { text?: string }) => p?.text || '').join('').trim()
      : '';

    if (!reply) {
      return NextResponse.json(
        { error: 'El asistente no devolvió una respuesta válida.' },
        { status: 502 }
      );
    }

    return NextResponse.json({ reply });
  } catch (err: unknown) {
    const isAbort = err instanceof Error && err.name === 'AbortError';
    console.error('Error connecting to Gemini API:', err);
    return NextResponse.json(
      {
        error: isAbort
          ? 'La consulta tardó demasiado en responder. Por favor intenta con una pregunta más corta.'
          : 'No se pudo conectar con el servicio de asistente virtual.',
      },
      { status: isAbort ? 504 : 502 }
    );
  } finally {
    clearTimeout(timeout);
  }
}
