'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  ExternalLink,
  Maximize2,
  Minimize2,
  Phone,
  RotateCcw,
  Send,
  X,
} from 'lucide-react';

export interface ChatSource {
  title: string;
}

export interface ChatEntry {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  sources?: ChatSource[];
}

interface RagChatPanelProps {
  mode: 'compact' | 'expanded' | 'page';
  onToggleExpand?: () => void;
  onClose?: () => void;
}

const SUGGESTED_QUESTIONS = [
  '¿Cómo reduzco años e intereses de mi hipoteca?',
  '¿Puedo pasar mi crédito de UVR a Pesos?',
  '¿El estudio financiero tiene algún costo?',
  '¿Qué opciones ofrecen con Banco Caja Social?',
];

const INITIAL_MESSAGE: ChatEntry = {
  id: 'welcome',
  role: 'assistant',
  content:
    '¡Hola! Bienvenido a **Susfinanzas SAS**. Estoy aquí para resolver tus dudas sobre reducción de hipoteca (Ley 546 de 1999), cambio de UVR a Pesos o estudio gratuito. ¿En qué te puedo ayudar?',
};

const WHATSAPP_URL =
  'https://wa.me/573169773057?text=Hola%20Williams!%20Deseo%20recibir%20asesor%C3%ADa%20sobre%20mi%20cr%C3%A9dito%20de%20vivienda.';

function WhatsAppInlineButton({ keyId }: { keyId: string }) {
  return (
    <a
      key={keyId}
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '4px',
        padding: '2px 9px',
        margin: '0 2px',
        borderRadius: '9999px',
        backgroundColor: '#16a34a',
        color: '#ffffff',
        fontSize: '12px',
        fontWeight: 600,
        textDecoration: 'none',
        verticalAlign: 'middle',
        lineHeight: 1.5,
      }}
    >
      <Phone size={11} />
      <span>WhatsApp</span>
    </a>
  );
}

function renderInlineFormatting(text: string): React.ReactNode[] {
  // Ocultar cualquier número telefónico si llegara a aparecer y reemplazarlo por WhatsApp
  const normalizedText = text.replace(/(\+?57\s*)?\(?316\)?[\s-]*977[\s-]*3057/g, 'WhatsApp');

  const parts: React.ReactNode[] = [];
  const regex = /(\[[^\]]+\]\(https?:\/\/[^)]+\)|\*\*[^*]+\*\*|\*[^*\n]+\*|\bWhatsApp\b)/gi;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let keyIdx = 0;

  while ((match = regex.exec(normalizedText)) !== null) {
    if (match.index > lastIndex) {
      parts.push(normalizedText.slice(lastIndex, match.index));
    }
    const token = match[0];

    if (/^\[[^\]]+\]\(https?:\/\/wa\.me\/[^)]+\)$/i.test(token) || /^whatsapp$/i.test(token)) {
      parts.push(<WhatsAppInlineButton key={`wa-${keyIdx}`} keyId={`wa-${keyIdx++}`} />);
    } else if (token.startsWith('**') && token.endsWith('**')) {
      const inner = token.slice(2, -2);
      if (/^whatsapp$/i.test(inner.trim())) {
        parts.push(<WhatsAppInlineButton key={`wa-${keyIdx}`} keyId={`wa-${keyIdx++}`} />);
      } else {
        parts.push(
          <strong key={`b-${keyIdx++}`} style={{ fontWeight: 700 }}>
            {inner}
          </strong>
        );
      }
    } else if (token.startsWith('*') && token.endsWith('*')) {
      parts.push(
        <em key={`i-${keyIdx++}`} style={{ fontStyle: 'italic' }}>
          {token.slice(1, -1)}
        </em>
      );
    } else {
      parts.push(token);
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < normalizedText.length) {
    parts.push(normalizedText.slice(lastIndex));
  }

  return parts;
}

function FormattedMessage({ content }: { content: string }) {
  const lines = content.split(/\r?\n/);
  const blocks: React.ReactNode[] = [];
  let listItems: string[] = [];
  let blockKey = 0;

  const flushList = () => {
    if (listItems.length === 0) return;
    blocks.push(
      <ul
        key={`list-${blockKey++}`}
        style={{
          margin: '4px 0',
          paddingLeft: '18px',
          display: 'flex',
          flexDirection: 'column',
          gap: '4px',
        }}
      >
        {listItems.map((item, idx) => (
          <li key={idx} style={{ lineHeight: 1.55 }}>
            {renderInlineFormatting(item)}
          </li>
        ))}
      </ul>
    );
    listItems = [];
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();

    if (!line) {
      flushList();
      continue;
    }

    const bulletMatch = line.match(/^[-*•]\s+(.*)$/);
    if (bulletMatch) {
      listItems.push(bulletMatch[1]);
      continue;
    }

    const numMatch = line.match(/^\d+\.\s+(.*)$/);
    if (numMatch) {
      listItems.push(numMatch[1]);
      continue;
    }

    flushList();

    const headingMatch = line.match(/^#{1,4}\s+(.*)$/);
    if (headingMatch) {
      blocks.push(
        <div
          key={`h-${blockKey++}`}
          style={{ fontWeight: 700, fontSize: '14.5px', marginTop: '4px', color: 'inherit' }}
        >
          {renderInlineFormatting(headingMatch[1])}
        </div>
      );
      continue;
    }

    blocks.push(
      <p key={`p-${blockKey++}`} style={{ margin: 0, lineHeight: 1.55 }}>
        {renderInlineFormatting(line)}
      </p>
    );
  }

  flushList();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      {blocks}
    </div>
  );
}

export default function RagChatPanel({ mode, onToggleExpand, onClose }: RagChatPanelProps) {
  const [messages, setMessages] = useState<ChatEntry[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading, error]);

  const sendMessage = async (textOverride?: string) => {
    const trimmed = (textOverride ?? input).trim();
    if (!trimmed || isLoading) return;

    const userMsg: ChatEntry = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: trimmed,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    if (!textOverride) setInput('');
    setError(null);
    setIsLoading(true);

    try {
      const apiMessages = nextHistory
        .filter((m) => m.id !== 'welcome')
        .map((m) => ({ role: m.role, content: m.content }));

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: apiMessages }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data.error || 'No se pudo obtener respuesta en este momento.');
      }

      const botMsg: ChatEntry = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: data.reply,
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Ocurrió un error al enviar tu consulta. Intenta nuevamente.';
      setError(msg);
    } finally {
      setIsLoading(false);
      inputRef.current?.focus();
    }
  };

  const handleReset = () => {
    setMessages([INITIAL_MESSAGE]);
    setError(null);
    setInput('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage();
  };

  const isPage = mode === 'page';

  const headerBtnStyle: React.CSSProperties = {
    background: 'rgba(255, 255, 255, 0.08)',
    border: '1px solid rgba(255, 255, 255, 0.12)',
    borderRadius: '8px',
    padding: '6px',
    color: 'rgba(255, 255, 255, 0.85)',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'background 0.2s ease',
  };

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        backgroundColor: '#ffffff',
        color: '#0f172a',
        borderRadius: isPage ? '16px' : 'inherit',
        overflow: 'hidden',
      }}
    >
      {/* Header minimalista de marca */}
      <div
        style={{
          padding: '14px 18px',
          backgroundColor: '#0f172a',
          color: '#ffffff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '11px', minWidth: 0 }}>
          <img
            src="/williams_cruz_avatar.jpg"
            alt="Williams Cruz - Susfinanzas SAS"
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              objectFit: 'cover',
              objectPosition: 'center 15%',
              border: '1.5px solid rgba(255, 255, 255, 0.25)',
              flexShrink: 0,
            }}
          />
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: '14px', fontWeight: 700, color: '#ffffff', lineHeight: 1.2 }}>
              Susfinanzas SAS
            </div>
            <div style={{ fontSize: '11.5px', color: 'rgba(255, 255, 255, 0.72)', display: 'flex', alignItems: 'center', gap: '6px', marginTop: '2px' }}>
              <span
                style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  backgroundColor: '#22c55e',
                  display: 'inline-block',
                }}
              />
              <span>Asesoría en línea</span>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexShrink: 0 }}>
          <a
            href="https://wa.me/573169773057?text=Hola%20Williams!%20Deseo%20recibir%20asesor%C3%ADa%20sobre%20mi%20cr%C3%A9dito%20de%20vivienda."
            target="_blank"
            rel="noopener noreferrer"
            title="Hablar por WhatsApp con un asesor"
            aria-label="Hablar por WhatsApp con un asesor"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
              padding: '6px 10px',
              borderRadius: '9999px',
              backgroundColor: '#16a34a',
              color: '#ffffff',
              fontSize: '11.5px',
              fontWeight: 600,
              textDecoration: 'none',
            }}
          >
            <Phone size={12} />
            {mode !== 'compact' && <span>WhatsApp</span>}
          </a>

          <button
            type="button"
            onClick={handleReset}
            title="Reiniciar conversación"
            aria-label="Reiniciar conversación"
            style={headerBtnStyle}
          >
            <RotateCcw size={14} />
          </button>

          {!isPage && onToggleExpand && (
            <button
              type="button"
              className="min-chat-expand-btn"
              onClick={onToggleExpand}
              title={mode === 'expanded' ? 'Reducir ventana' : 'Ampliar ventana'}
              aria-label={mode === 'expanded' ? 'Reducir ventana' : 'Ampliar ventana'}
              style={headerBtnStyle}
            >
              {mode === 'expanded' ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
            </button>
          )}

          {!isPage && (
            <Link
              href="/chat"
              onClick={onClose}
              title="Abrir en página completa"
              aria-label="Abrir chat en página completa"
              style={headerBtnStyle}
            >
              <ExternalLink size={14} />
            </Link>
          )}

          {onClose && (
            <button
              type="button"
              onClick={onClose}
              title="Cerrar chat"
              aria-label="Cerrar chat"
              style={headerBtnStyle}
            >
              <X size={15} />
            </button>
          )}
        </div>
      </div>

      {/* Área de mensajes */}
      <div
        ref={scrollRef}
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: mode === 'compact' ? '16px' : '24px',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
          backgroundColor: '#f8fafc',
        }}
      >
        {messages.map((msg) => {
          const isUser = msg.role === 'user';
          return (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: isUser ? 'flex-end' : 'flex-start',
              }}
            >
              <div
                style={{
                  maxWidth: mode === 'compact' ? '88%' : '76%',
                  padding: '11px 15px',
                  borderRadius: isUser ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
                  backgroundColor: isUser ? '#0f172a' : '#ffffff',
                  color: isUser ? '#ffffff' : '#0f172a',
                  border: isUser ? 'none' : '1px solid #e2e8f0',
                  fontSize: '13.8px',
                  boxShadow: '0 1px 3px rgba(15, 23, 42, 0.04)',
                  overflowWrap: 'anywhere',
                  wordBreak: 'break-word',
                }}
              >
                {isUser ? msg.content : <FormattedMessage content={msg.content} />}
              </div>
            </motion.div>
          );
        })}

        {/* Sugerencias rápidas minimalistas */}
        {messages.length === 1 && !isLoading && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '4px' }}>
            {SUGGESTED_QUESTIONS.map((q) => (
              <motion.button
                key={q}
                type="button"
                whileHover={{ y: -1, borderColor: '#94a3b8' }}
                whileTap={{ scale: 0.98 }}
                onClick={() => sendMessage(q)}
                style={{
                  textAlign: 'left',
                  padding: '8px 12px',
                  borderRadius: '10px',
                  border: '1px solid #e2e8f0',
                  backgroundColor: '#ffffff',
                  color: '#334155',
                  fontSize: '12.5px',
                  fontWeight: 500,
                  cursor: 'pointer',
                  transition: 'border-color 0.2s ease',
                }}
              >
                {q}
              </motion.button>
            ))}
          </div>
        )}

        {/* Indicador de escritura minimalista */}
        {isLoading && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              alignSelf: 'flex-start',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '11px 15px',
              borderRadius: '16px 16px 16px 4px',
              backgroundColor: '#ffffff',
              border: '1px solid #e2e8f0',
              fontSize: '13px',
              color: '#64748b',
            }}
          >
            <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
              {[0, 1, 2].map((dot) => (
                <motion.span
                  key={dot}
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{
                    duration: 1,
                    repeat: Infinity,
                    delay: dot * 0.2,
                  }}
                  style={{
                    width: '5px',
                    height: '5px',
                    borderRadius: '50%',
                    backgroundColor: '#0f172a',
                    display: 'inline-block',
                  }}
                />
              ))}
            </div>
            <span>Escribiendo...</span>
          </motion.div>
        )}

        {/* Estado de error */}
        {error && (
          <div
            role="alert"
            style={{
              padding: '12px 14px',
              borderRadius: '12px',
              backgroundColor: '#fef2f2',
              border: '1px solid #fecaca',
              color: '#991b1b',
              fontSize: '13px',
              display: 'flex',
              alignItems: 'flex-start',
              gap: '8px',
            }}
          >
            <AlertCircle size={16} style={{ flexShrink: 0, marginTop: '2px' }} />
            <div style={{ flex: 1 }}>
              <div>{error}</div>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                  marginTop: '8px',
                  padding: '5px 12px',
                  borderRadius: '9999px',
                  backgroundColor: '#16a34a',
                  fontSize: '12px',
                  fontWeight: 600,
                  color: '#ffffff',
                  textDecoration: 'none',
                }}
              >
                <Phone size={12} />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        )}
      </div>

      {/* Formulario de envío */}
      <form
        onSubmit={handleSubmit}
        style={{
          padding: '12px 14px',
          borderTop: '1px solid #e2e8f0',
          backgroundColor: '#ffffff',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
        }}
      >
        <input
          ref={inputRef}
          type="text"
          className="min-chat-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Escribe tu pregunta..."
          maxLength={1500}
          disabled={isLoading}
          aria-label="Escribe tu pregunta"
          style={{
            flex: 1,
            padding: '10px 14px',
            borderRadius: '9999px',
            border: '1px solid #cbd5e1',
            fontSize: '14px',
            outline: 'none',
            backgroundColor: '#f8fafc',
            color: '#0f172a',
          }}
        />
        <motion.button
          type="submit"
          whileHover={{ scale: isLoading || !input.trim() ? 1 : 1.04 }}
          whileTap={{ scale: isLoading || !input.trim() ? 1 : 0.96 }}
          disabled={isLoading || !input.trim()}
          aria-label="Enviar pregunta"
          style={{
            padding: '10px 15px',
            borderRadius: '9999px',
            border: 'none',
            backgroundColor: '#0f172a',
            color: '#ffffff',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: isLoading || !input.trim() ? 0.4 : 1,
            cursor: isLoading || !input.trim() ? 'not-allowed' : 'pointer',
          }}
        >
          <Send size={15} />
        </motion.button>
      </form>
    </div>
  );
}
