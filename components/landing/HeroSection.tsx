import React from 'react';
import { ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { FadeIn, InteractiveCard } from './MotionPrimitives';

const KEY_METRICS = [
  { value: '+22.000', label: 'Familias que ya redujeron su deuda' },
  { value: 'Hasta 60%', label: 'Menos dinero pagado en intereses' },
  { value: 'Desde 2012', label: 'Años acompañando en Colombia' },
  { value: '$0 anticipos', label: 'Solo pagas si ves resultados reales' },
];

export default function HeroSection() {
  return (
    <section className="ed-hero" aria-label="Presentación principal">
      <div className="container">
        <div className="grid-2" style={{ alignItems: 'center', gap: '48px' }}>
          {/* Columna principal */}
          <FadeIn style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <span className="ed-eyebrow">
              Williams Cruz · Asesoría Hipotecaria
            </span>

            <h1 className="ed-h1">
              Rediseñamos Futuros,{' '}
              <span style={{ color: 'var(--brand-primary)' }}>liberamos vidas</span>
            </h1>

            <p className="ed-lead">
              Si estás pagando un crédito de vivienda o leasing habitacional, te ayudamos a{' '}
              <strong>terminar de pagarlo en menos años y ahorrar millones en intereses</strong>{' '}
              usando la Ley 546 de 1999, sin cambiar de banco ni pagar dinero por adelantado.
            </p>

            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', paddingTop: '4px' }}>
              <a href="#diagnostico" className="ed-btn ed-btn-primary">
                Auditar mi Crédito Gratis
                <ArrowRight size={17} />
              </a>
              <a href="#como-funciona" className="ed-btn ed-btn-secondary">
                Entender cómo funciona
              </a>
            </div>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '16px',
                paddingTop: '8px',
                fontSize: '13.5px',
                color: 'var(--ink-secondary)',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <CheckCircle2 size={15} color="var(--brand-primary)" />
                Estudio 100% gratuito
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <CheckCircle2 size={15} color="var(--brand-primary)" />
                Sigues con tu mismo banco
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <ShieldCheck size={15} color="var(--brand-primary)" />
                +1.000 profesionales aliados
              </span>
            </div>
          </FadeIn>

          {/* Tarjeta editorial de respaldo y cifras reales */}
          <FadeIn delay={0.12}>
            <aside
              aria-label="Resumen de respaldo y resultados"
              className="ed-card-muted"
              style={{
                backgroundColor: 'var(--surface-canvas)',
                borderColor: 'var(--hairline)',
              }}
            >
              <div style={{ marginBottom: '20px', borderBottom: '1px solid var(--hairline)', paddingBottom: '16px' }}>
                <span className="ed-eyebrow" style={{ marginBottom: '6px' }}>
                  En palabras simples
                </span>
                <h2 style={{ fontSize: '20px', fontWeight: 700, color: 'var(--ink-primary)', lineHeight: 1.3 }}>
                  Menos años de deuda, reflejados directo en tu extracto
                </h2>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '16px',
                  marginBottom: '20px',
                }}
              >
                {KEY_METRICS.map((metric, idx) => (
                  <InteractiveCard
                    key={metric.label}
                    delay={0.08 * idx}
                    style={{
                      backgroundColor: 'var(--surface-elevated)',
                      border: '1px solid var(--hairline)',
                      borderRadius: 'var(--radius-md)',
                      padding: '16px',
                    }}
                  >
                    <div
                      style={{
                        fontSize: '22px',
                        fontWeight: 800,
                        color: 'var(--ink-primary)',
                        letterSpacing: '-0.02em',
                        lineHeight: 1.2,
                        marginBottom: '4px',
                      }}
                    >
                      {metric.value}
                    </div>
                    <div style={{ fontSize: '13px', color: 'var(--ink-secondary)', lineHeight: 1.4 }}>
                      {metric.label}
                    </div>
                  </InteractiveCard>
                ))}
              </div>

              <p style={{ fontSize: '13.5px', color: 'var(--ink-muted)', lineHeight: 1.55 }}>
                Haciendo de Colombia un país de menos deudores y más propietarios. Supervisados por Supersociedades · Marca Registrada.
              </p>
            </aside>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
