import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import RagChatPanel from '../../components/ui/RagChatPanel';

export const metadata = {
  title: 'Asesoría en Línea | Susfinanzas SAS',
  description:
    'Consulta tus dudas sobre reducción de crédito hipotecario, Ley 546 de 1999 y cambio de UVR a Pesos con Susfinanzas SAS.',
};

export default function ChatPage() {
  return (
    <section className="min-section-subtle min-chat-page-wrapper" style={{ borderBottom: 'none' }}>
      <div className="container" style={{ maxWidth: '880px' }}>
        <div style={{ marginBottom: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
          <div>
            <Link
              href="/"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '13px',
                fontWeight: 600,
                color: 'var(--ink-muted)',
                textDecoration: 'none',
                marginBottom: '6px',
              }}
            >
              <ArrowLeft size={14} /> Volver al inicio
            </Link>
            <h1 style={{ fontSize: '22px', fontWeight: 800, color: 'var(--ink-primary)', letterSpacing: '-0.02em' }}>
              Asesoría en Línea · Susfinanzas SAS
            </h1>
          </div>
        </div>

        <div className="min-chat-page-box">
          <RagChatPanel mode="page" />
        </div>
      </div>
    </section>
  );
}
