import type { Metadata } from 'next';
import { Outfit } from 'next/font/google';
import Link from 'next/link';
import { Clock, Mail, Phone, ShieldCheck } from 'lucide-react';
import './globals.css';
import React from 'react';
import FloatingChatbot from '../components/ui/FloatingChatbot';
import CookieBanner from '../components/ui/CookieBanner';
import Navbar from '../components/ui/Navbar';

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-sans',
});

export const metadata: Metadata = {
  title: 'Williams Cruz | Asesoría Hipotecaria y Reducción de Créditos',
  description:
    'Reduce los años de tu deuda hipotecaria o leasing habitacional ahorrando hasta un 60% en intereses sin cambiar de banco, amparado por la Ley de Vivienda 546 de 1999.',
  keywords:
    'reduccion credito hipotecario, ley de vivienda colombia, ahorrar intereses banco, abono a capital, leasing habitacional, asesoramiento financiero vivienda',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={outfit.variable}>
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body style={{ margin: 0, padding: 0, minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Navbar />

        <main style={{ flex: 1 }}>{children}</main>

        {/* Footer Editorial Sobrio */}
        <footer
          style={{
            backgroundColor: 'var(--surface-dark)',
            color: 'var(--ink-inverse)',
            padding: '56px 0 28px 0',
            borderTop: '1px solid var(--hairline-dark)',
          }}
        >
          <div className="container">
            <div className="grid-3" style={{ marginBottom: '40px', gap: '32px' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                  <img
                    src="/williams_cruz_avatar.jpg"
                    alt="Williams Cruz"
                    style={{
                      width: '44px',
                      height: '44px',
                      borderRadius: '50%',
                      objectFit: 'cover',
                      objectPosition: 'center 15%',
                      border: '1px solid rgba(255,255,255,0.25)',
                    }}
                  />
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span style={{ fontSize: '16.5px', fontWeight: 700, color: '#ffffff', lineHeight: 1.2 }}>
                      Williams Cruz
                    </span>
                    <span
                      style={{
                        fontSize: '11px',
                        color: 'rgba(255,255,255,0.6)',
                        fontWeight: 500,
                        letterSpacing: '0.04em',
                        textTransform: 'uppercase',
                      }}
                    >
                      Asesor en Reducción Hipotecaria
                    </span>
                  </div>
                </div>
                <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '14px', maxWidth: '300px', lineHeight: 1.6, marginBottom: '16px' }}>
                  Especialista en ingeniería financiera aplicada a la reducción de créditos de vivienda y asesoría hipotecaria.
                </p>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <a
                    href="https://www.facebook.com/share/1Ea58QQuCx/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    title="Facebook"
                    style={{
                      color: 'rgba(255,255,255,0.78)',
                      backgroundColor: 'rgba(255,255,255,0.07)',
                      border: '1px solid rgba(255,255,255,0.12)',
                      width: '36px',
                      height: '36px',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
                  </a>
                  <a
                    href="https://youtube.com/@williamscruz9245?si=G0ctqbefAk80OFsN"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="YouTube"
                    title="YouTube"
                    style={{
                      color: 'rgba(255,255,255,0.78)',
                      backgroundColor: 'rgba(255,255,255,0.07)',
                      border: '1px solid rgba(255,255,255,0.12)',
                      width: '36px',
                      height: '36px',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17z"/><path d="m10 15 5-3-5-3z"/></svg>
                  </a>
                </div>
              </div>

              <div>
                <h5 style={{ fontSize: '13px', fontWeight: 700, color: '#ffffff', marginBottom: '16px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  Susfinanzas SAS
                </h5>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '14px', color: 'rgba(255,255,255,0.72)' }}>
                  <li>
                    <Link href="/empresa" style={{ color: '#93c5fd', textDecoration: 'none', fontWeight: 600 }}>
                      Sobre Susfinanzas SAS (Fundada 2012)
                    </Link>
                  </li>
                  <li>
                    <Link href="/asesoria-credito-inmobiliario" style={{ color: 'rgba(255,255,255,0.85)', textDecoration: 'none' }}>
                      Asesoría en Crédito Inmobiliario
                    </Link>
                  </li>
                  <li>
                    <Link href="/simulador" style={{ color: 'rgba(255,255,255,0.85)', textDecoration: 'none' }}>
                      Auditoría de Extracto
                    </Link>
                  </li>
                  <li>
                    <Link href="/agendar" style={{ color: 'rgba(255,255,255,0.85)', textDecoration: 'none' }}>
                      Agendar Estudio Gratis
                    </Link>
                  </li>
                  <li>
                    <Link href="/chat" style={{ color: 'rgba(255,255,255,0.85)', textDecoration: 'none' }}>
                      Asesoría en Línea
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h5 style={{ fontSize: '13px', fontWeight: 700, color: '#ffffff', marginBottom: '16px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  Contacto Directo
                </h5>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '11px', fontSize: '14px', color: 'rgba(255,255,255,0.72)' }}>
                  <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Phone size={14} color="#4ade80" />
                    <a
                      href="https://wa.me/573169773057"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: '#ffffff', textDecoration: 'none', fontWeight: 600 }}
                    >
                      WhatsApp: 316 977 3057
                    </a>
                  </li>
                  <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Mail size={14} color="rgba(255,255,255,0.6)" />
                    <span>williamscruzsusfinanzas@gmail.com</span>
                  </li>
                  <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Clock size={14} color="rgba(255,255,255,0.6)" />
                    <span>Lun a Vie 7:30 AM - 5:30 PM</span>
                  </li>
                  <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <ShieldCheck size={14} color="#93c5fd" />
                    <span>Ley 546 de 1999 · Servicio Sin Anticipos</span>
                  </li>
                </ul>
              </div>
            </div>

            <div
              style={{
                borderTop: '1px solid rgba(255,255,255,0.1)',
                paddingTop: '20px',
                display: 'flex',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '12px',
                fontSize: '12.5px',
                color: 'rgba(255,255,255,0.55)',
              }}
            >
              <span>© {new Date().getFullYear()} Susfinanzas SAS | Williams Cruz. Todos los derechos reservados.</span>
              <span>Supervisados por Supersociedades · Marca Registrada · Sin Anticipos</span>
            </div>
          </div>
        </footer>

        <FloatingChatbot />
        <CookieBanner />
      </body>
    </html>
  );
}
