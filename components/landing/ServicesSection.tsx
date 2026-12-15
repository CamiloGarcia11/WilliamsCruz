import React from 'react';
import { ArrowRight, CheckCircle2, PiggyBank, TrendingDown } from 'lucide-react';
import { FadeIn, InteractiveCard } from './MotionPrimitives';

const STEPS = [
  {
    number: '01',
    title: 'Envías tu extracto o respondes 5 preguntas',
    description:
      'Subes la foto o PDF de tu último recibo del banco (extracto) o contestas un cuestionario corto. Es confidencial y no tiene ningún costo.',
  },
  {
    number: '02',
    title: 'Revisamos cuánto puedes ahorrar por ley',
    description:
      'En menos de 24 horas hábiles te mostramos con cifras claras cuántos años y cuánto dinero en intereses puedes ahorrarte usando la Ley 546 de 1999.',
  },
  {
    number: '03',
    title: 'Trámite con tu banco y pago solo contra resultados',
    description:
      'No cambias de banco ni pagas anticipos. Cuando el banco apruebe el ajuste y lo veas reflejado en tu nuevo extracto, ahí sí aplican los honorarios.',
  },
];

export default function ServicesSection() {
  return (
    <>
      {/* 2. SERVICIOS OFICIALES */}
      <section id="servicios" className="ed-section">
        <div className="container">
          <FadeIn className="ed-section-header">
            <span className="ed-eyebrow">Portafolio Oficial · Susfinanzas SAS</span>
            <h2 className="ed-h2">¿Cómo te ayudamos con tu crédito de vivienda?</h2>
            <p className="ed-lead">
              No necesitas ser experto en finanzas. Nos encargamos de la parte técnica y legal ante tu banco actual en dos frentes claros:
            </p>
          </FadeIn>

          <div className="grid-2" style={{ gap: '24px' }}>
            {/* Servicio 1 */}
            <InteractiveCard delay={0.05}>
              <article className="ed-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                  <span className="ed-eyebrow">Servicio 01 · Principal</span>
                  <div
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '10px',
                      backgroundColor: 'var(--brand-primary-soft)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <TrendingDown size={20} color="var(--brand-primary)" />
                  </div>
                </div>

                <h3 style={{ fontSize: '21px', fontWeight: 700, color: 'var(--ink-primary)', marginBottom: '12px' }}>
                  Reducción del Tiempo e Intereses
                </h3>
                <p style={{ fontSize: '15px', color: 'var(--ink-secondary)', lineHeight: 1.65, marginBottom: '22px' }}>
                  Muchas veces pagas cuotas durante años y la deuda casi no baja porque la mayor parte se va a intereses. Aplicamos la{' '}
                  <strong>Ley 546 de 1999</strong> para que tu banco recalcule el crédito, recorte años de plazo y ahorres hasta un 40%–60% en intereses.
                </p>

                <ul
                  style={{
                    listStyle: 'none',
                    padding: 0,
                    margin: '0 0 28px 0',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '10px',
                    fontSize: '14.5px',
                    color: 'var(--ink-secondary)',
                    flex: 1,
                  }}
                >
                  <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                    <CheckCircle2 size={17} color="var(--brand-primary)" style={{ marginTop: '3px', flexShrink: 0 }} />
                    <span>Tu crédito sigue en el mismo banco que ya tienes.</span>
                  </li>
                  <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                    <CheckCircle2 size={17} color="var(--brand-primary)" style={{ marginTop: '3px', flexShrink: 0 }} />
                    <span>Sin anticipos: solo pagas cuando ves el resultado aprobado.</span>
                  </li>
                  <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                    <CheckCircle2 size={17} color="var(--brand-primary)" style={{ marginTop: '3px', flexShrink: 0 }} />
                    <span>Verificable directamente en el extracto oficial de tu banco.</span>
                  </li>
                </ul>

                <a href="#diagnostico" className="ed-btn ed-btn-primary" style={{ width: '100%' }}>
                  Auditar mi Crédito con Extracto
                  <ArrowRight size={16} />
                </a>
              </article>
            </InteractiveCard>

            {/* Servicio 2 */}
            <InteractiveCard delay={0.12}>
              <article className="ed-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                  <span className="ed-eyebrow">Servicio 02 · Estabilidad</span>
                  <div
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '10px',
                      backgroundColor: 'var(--surface-subtle)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <PiggyBank size={20} color="var(--ink-primary)" />
                  </div>
                </div>

                <h3 style={{ fontSize: '21px', fontWeight: 700, color: 'var(--ink-primary)', marginBottom: '12px' }}>
                  Cambio de UVR a Pesos
                </h3>
                <p style={{ fontSize: '15px', color: 'var(--ink-secondary)', lineHeight: 1.65, marginBottom: '22px' }}>
                  Si tu crédito está en <strong>UVR</strong>, tu cuota y tu deuda suben cada vez que sube la inflación. Gestionamos el paso a{' '}
                  <strong>Pesos colombianos</strong> para que tengas una cuota fija, clara y predecible todos los meses.
                </p>

                <ul
                  style={{
                    listStyle: 'none',
                    padding: 0,
                    margin: '0 0 28px 0',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '10px',
                    fontSize: '14.5px',
                    color: 'var(--ink-secondary)',
                    flex: 1,
                  }}
                >
                  <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                    <CheckCircle2 size={17} color="var(--brand-primary)" style={{ marginTop: '3px', flexShrink: 0 }} />
                    <span>Proteges tu bolsillo frente a futuras subidas de la inflación.</span>
                  </li>
                  <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                    <CheckCircle2 size={17} color="var(--brand-primary)" style={{ marginTop: '3px', flexShrink: 0 }} />
                    <span>Sabes exactamente cuánto vas a pagar cada mes hasta terminar.</span>
                  </li>
                  <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                    <CheckCircle2 size={17} color="var(--brand-primary)" style={{ marginTop: '3px', flexShrink: 0 }} />
                    <span>Trámite directo con los documentos oficiales de tu entidad.</span>
                  </li>
                </ul>

                <a href="#diagnostico" className="ed-btn ed-btn-secondary" style={{ width: '100%' }}>
                  Consultar Cambio a Pesos
                  <ArrowRight size={16} />
                </a>
              </article>
            </InteractiveCard>
          </div>
        </div>
      </section>

      {/* 3. CÓMO FUNCIONA EN 3 PASOS */}
      <section id="como-funciona" className="ed-section-white">
        <div className="container">
          <FadeIn className="ed-section-header">
            <span className="ed-eyebrow">Paso a Paso · Sin Complicaciones</span>
            <h2 className="ed-h2">Así de simple es el proceso</h2>
            <p className="ed-lead">
              Te acompañamos de principio a fin para que entiendas cada número antes de tomar cualquier decisión.
            </p>
          </FadeIn>

          <div className="grid-3" style={{ gap: '24px' }}>
            {STEPS.map((step, idx) => (
              <InteractiveCard
                key={step.number}
                delay={0.08 * idx}
                className="ed-card-muted"
                style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}
              >
                <span
                  style={{
                    fontSize: '13px',
                    fontWeight: 800,
                    color: 'var(--brand-primary)',
                    letterSpacing: '0.06em',
                  }}
                >
                  PASO {step.number}
                </span>
                <h3 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--ink-primary)', lineHeight: 1.3 }}>
                  {step.title}
                </h3>
                <p style={{ fontSize: '14.5px', color: 'var(--ink-secondary)', lineHeight: 1.6 }}>
                  {step.description}
                </p>
              </InteractiveCard>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
