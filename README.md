# Susfinanzas SAS — Sitio Web y Asistente Virtual con Gemini

Aplicación web en **Next.js 16 (App Router)** para **Susfinanzas SAS & Williams Cruz**, con asistente virtual impulsado por **Google Gemini** (`gemini-3.5-flash-lite`) integrado directamente en Vercel ($0 costo de servidores adicionales).

---

## Arquitectura (100 % en Vercel)

```text
Navegador (FloatingChatbot / /chat)
   │  POST /api/chat
   ▼
Next.js Route Handler (app/api/chat/route.ts)
   ├─ Lee la base de conocimiento en knowledge-base/*.md
   ├─ Valida entrada y aplica límite de solicitudes por IP
   └─ Llama a Google Gemini API desde el servidor (GEMINI_API_KEY)
```

- **Sin PC encendido ni servidores extra**: Al hacer `git push` a Vercel, el asistente funciona 24/7 directamente desde las Serverless Functions de Vercel.
- **Seguridad**: `GEMINI_API_KEY` vive únicamente en `.env.local` (local) y en **Vercel → Settings → Environment Variables** (producción). Nunca se expone al navegador.

---

## 1. Desarrollo local

1. **Configurar `.env.local`** a partir de `.env.example`:
   ```env
   GEMINI_API_KEY=tu_clave_de_google_ai_studio
   GEMINI_MODEL=gemini-3.5-flash-lite
   ```
2. **Arrancar el sitio**:
   ```powershell
   npm install
   npm run dev
   ```
3. Abre `http://localhost:3000` y prueba el botón flotante o `http://localhost:3000/chat`.

---

## 2. Agregar más documentos al bot

Coloca cualquier archivo `.md` o `.txt` dentro de la carpeta `knowledge-base/` (actualmente contiene `knowledge-base/susfinanzas-info.md`). Al hacer `git push`, Vercel lo incluirá automáticamente.

---

## 3. Despliegue gratuito en Vercel

1. Sube tus cambios a GitHub (`git push`).
2. Entra a tu proyecto en **Vercel → Settings → Environment Variables**.
3. Agrega la variable:
   - **`GEMINI_API_KEY`**: tu clave de Google AI Studio.
   - **`GEMINI_MODEL`** *(opcional)*: `gemini-3.5-flash-lite`.
4. Haz un **Redeploy** en Vercel. ¡Listo!
