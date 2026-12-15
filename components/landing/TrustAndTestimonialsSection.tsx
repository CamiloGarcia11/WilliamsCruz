import React from 'react';
import { Phone, Quote, ShieldCheck, Star } from 'lucide-react';
import { FadeIn, InteractiveCard } from './MotionPrimitives';

const TESTIMONIALS = [
  {
    nombre: 'Andrés Morales',
    banco: 'Davivienda',
    ahorro: 'Redujo de 15 a 9 años',
    texto:
      'Estaba pagando una cuota altísima y sentía que todo se iba a intereses. Con la asesoría de Williams Cruz logré reducir 6 años de cuotas sin cambiarme de banco. Excelente servicio y muy transparente.',
  },
  {
    nombre: 'Sandra Milena',
    banco: 'Bancolombia',
    ahorro: 'Ahorro de $38 millones',
    texto:
      'Mi banco no me explicaba cómo hacer abonos inteligentes de forma legal. Williams redactó toda la solicitud y en menos de 45 días ya tenía mi nuevo extracto con menos cuotas pendientes.',
  },
  {
    nombre: 'Carlos E. Restrepo',
    banco: 'Banco de Bogotá',
    ahorro: 'Redujo 7.5 años de plazo',
    texto:
      'Excelente servicio. Hacen el estudio gratis y te dicen con exactitud cuánto ahorrarás. Todo el trámite es directo con tu banco actual. Muy satisfecho con el resultado y acompañamiento.',
  },
];

export default function TrustAndTestimonialsSection() {
  return (
    <section id="respaldo" className="ed-section-navy" aria-label="Trayectoria y testimonios">
      <div className="container">
        {/* Encabezado institucional */}
        <FadeIn className="ed-section-header">
          <span className="ed-eyebrow ed-eyebrow-inverse">Trayectoria desde 2012</span>
          <h2 className="ed-h2 ed-h2-inverse">Respaldo Institucional y Casos Reales</h2>
          <p style={{ color: 'var(--ink-inverse-muted)', fontSize: '16.5px', lineHeight: 1.65, maxWidth: '62ch' }}>
            Susfinanzas SAS fue fundada en 2012 por <strong>Carlos Ernesto Puyo</strong> y{' '}
            <strong>Jorge Salazar</strong>. Somos una compañía privada amparada en la Ley 546 de 1999, supervisada por{' '}
            <strong>Supersociedades</strong> y con <strong>marca registrada</strong> de uso exclusivo.
          </p>
        </FadeIn>

        {/* Bloque de respaldo + imagen del equipo */}
        <div className="grid-2" style={{ alignItems: 'center', gap: '40px', marginBottom: '56px' }}>
          <FadeIn style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <blockquote className="ed-card-navy" style={{ margin: 0 }}>
              <Quote size={20} color="#93c5fd" style={{ marginBottom: '12px' }} />
              <p
                style={{
                  fontSize: '16px',
                  color: 'rgba(255, 255, 255, 0.92)',
                  fontStyle: 'italic',
                  lineHeight: 1.7,
                  marginBottom: '16px',
                }}
              >
                &ldquo;Muchas gracias por el acompañamiento; la verdad es que ha sido una asesoría en la que hemos podido confiar plenamente y los resultados son reales. ¡Gracias de corazón por ayudarnos a reducir nuestra hipoteca!&rdquo;
              </p>
              <footer>
                <div style={{ fontWeight: 700, color: '#ffffff', fontSize: '15px' }}>
                  Familia Velásquez Vásquez
                </div>
                <div style={{ fontSize: '13px', color: 'rgba(255, 255, 255, 0.6)' }}>
                  Caso de éxito · Reducción de plazo
                </div>
              </footer>
            </blockquote>

            <div className="grid-2" style={{ gap: '16px' }}>
              <div className="ed-card-navy" style={{ padding: '20px' }}>
                <div style={{ fontSize: '26px', fontWeight: 800, color: '#93c5fd', lineHeight: 1.1, marginBottom: '4px' }}>
                  99%
                </div>
                <div style={{ fontSize: '13.5px', color: 'rgba(255,255,255,0.82)', fontWeight: 600 }}>
                  Efectividad en plazos acortados
                </div>
                <div style={{ fontSize: '12.5px', color: 'rgba(255,255,255,0.58)', marginTop: '2px' }}>
                  Hasta 25 años de reducción
                </div>
              </div>

              <div className="ed-card-navy" style={{ padding: '20px' }}>
                <div style={{ fontSize: '26px', fontWeight: 800, color: '#ffffff', lineHeight: 1.1, marginBottom: '4px' }}>
                  95%
                </div>
                <div style={{ fontSize: '13.5px', color: 'rgba(255,255,255,0.82)', fontWeight: 600 }}>
                  Satisfacción de clientes
                </div>
                <div style={{ fontSize: '12.5px', color: 'rgba(255,255,255,0.58)', marginTop: '2px' }}>
                  +22.000 procesos exitosos
                </div>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.1} style={{ display: 'flex', flexDirection: 'column', gap: '16px', alignItems: 'center' }}>
            <div
              style={{
                width: '100%',
                maxWidth: '440px',
                borderRadius: 'var(--radius-lg)',
                overflow: 'hidden',
                border: '1px solid var(--hairline-dark)',
                backgroundColor: 'var(--surface-dark-elevated)',
              }}
            >
              <img
                src="/aliado.png"
                alt="Equipo de Susfinanzas SAS, aliado financiero"
                style={{
                  width: '100%',
                  height: 'auto',
                  display: 'block',
                  objectFit: 'cover',
                  objectPosition: 'center 15%',
                }}
              />
            </div>

            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '13px',
                color: 'rgba(255, 255, 255, 0.72)',
              }}
            >
              <ShieldCheck size={16} color="#93c5fd" />
              <span>Respaldo de más de 1.000 profesionales aliados a nivel nacional</span>
            </div>
          </FadeIn>
        </div>

        {/* 3 tarjetas de testimonios */}
        <div className="grid-3" style={{ gap: '24px' }}>
          {TESTIMONIALS.map((t, idx) => (
            <InteractiveCard key={t.nombre} delay={0.08 * idx} className="ed-card-navy" style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', gap: '3px', marginBottom: '14px' }} aria-label="Calificación 5 de 5 estrellas">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={14} fill="#fbbf24" color="#fbbf24" />
                ))}
              </div>

              <p style={{ fontSize: '14.5px', color: 'rgba(255,255,255,0.88)', lineHeight: 1.65, flex: 1, marginBottom: '20px' }}>
                &ldquo;{t.texto}&rdquo;
              </p>

              <div style={{ borderTop: '1px solid var(--hairline-dark)', paddingTop: '14px' }}>
                <div style={{ fontWeight: 700, color: '#ffffff', fontSize: '15px', marginBottom: '4px' }}>
                  {t.nombre}
                </div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '8px',
                    fontSize: '13px',
                    color: 'rgba(255,255,255,0.65)',
                    marginBottom: '12px',
                  }}
                >
                  <span>Banco: {t.banco}</span>
                  <span style={{ fontWeight: 600, color: '#93c5fd' }}>{t.ahorro}</span>
                </div>
                <a
                  href={`https://wa.me/573169773057?text=${encodeURIComponent(
                    `Hola! Vi la opinión de ${t.nombre} sobre su caso con el banco ${t.banco} (Ahorro: ${t.ahorro}) y me gustaría recibir asesoría.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontSize: '13px',
                    fontWeight: 600,
                    color: '#4ade80',
                    textDecoration: 'none',
                  }}
                >
                  <Phone size={13} />
                  Consultar caso similar
                </a>
              </div>
            </InteractiveCard>
          ))}
        </div>
      </div>
    </section>
  );
}
