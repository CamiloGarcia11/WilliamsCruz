'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Film, Headphones, Megaphone, Phone, Presentation } from 'lucide-react';
import { FadeIn } from './MotionPrimitives';

type MediaTab = 'videos' | 'slides' | 'audio' | 'novedades';

const ACCORDION_ITEMS = [
  {
    id: 'que-es-ley-546',
    category: 'Conceptos Básicos',
    question: '¿Qué es la Ley 546 de 1999 y en qué me beneficia si no sé de finanzas?',
    answer:
      'Es la Ley de Vivienda en Colombia. Permite a quienes tienen un crédito hipotecario o leasing habitacional solicitar al banco una reestructuración inteligente para reducir el tiempo en años y pagar menos intereses, sin cambiar de banco.',
  },
  {
    id: 'frecuencia-revision',
    category: 'Educación Financiera · 4 min de lectura',
    question: '¿Con qué frecuencia deberías revisar el recibo (extracto) de tu crédito?',
    answer:
      'Revisar tu extracto bancario cada mes te permite verificar que el dinero que pagas esté bajando realmente el capital de tu deuda y que los cobros de seguros se mantengan en los niveles correctos.',
  },
  {
    id: 'credito-reciente',
    category: 'Beneficios de Ley · 5 min de lectura',
    question: '¿Puedo usar la Ley de Vivienda si saqué mi crédito hace poco tiempo?',
    answer:
      'Sí. Puedes aplicar los beneficios de la Ley 546 de 1999 desde el inicio, incluso desde la primera cuota. Entre más pronto actúes, mayor es la cantidad de intereses futuros que logras ahorrar.',
  },
  {
    id: 'abono-inteligente',
    category: 'Amortización Inteligente · 6 min de lectura',
    question: 'Abono inteligente vs. abono tradicional: ¿cuál es la diferencia?',
    answer:
      'Cuando haces un abono tradicional por tu cuenta, muchas veces solo reduces un poco el saldo sin cambiar la estructura del crédito. El abono inteligente reestructura legalmente el plazo completo ante el banco para recortar años de cuotas y ahorrar millones en intereses.',
  },
  {
    id: 'mismo-banco-sin-anticipos',
    category: 'Garantía y Proceso',
    question: '¿Debo cambiar de banco o pagar dinero por adelantado?',
    answer:
      'No. Tu crédito permanece en tu banco actual durante todo el proceso. El estudio financiero es 100% gratis, respondemos en menos de 24 horas hábiles y no cobramos anticipos: los honorarios aplican únicamente cuando ves el resultado aprobado en el extracto oficial de tu banco.',
  },
  {
    id: 'uvr-a-pesos',
    category: 'Estabilidad · UVR a Pesos',
    question: '¿Qué significa cambiar mi crédito de UVR a Pesos?',
    answer:
      'La UVR es una unidad que sube con la inflación, haciendo que tu cuota y deuda aumenten. Pasar tu crédito de UVR a Pesos colombianos fija una cuota mensual constante y predecible para que sepas exactamente cuánto pagarás cada mes.',
  },
];

export default function ResourcesAndFaqSection() {
  const [activeTab, setActiveTab] = useState<MediaTab>('videos');
  const [openAccordionId, setOpenAccordionId] = useState<string>(ACCORDION_ITEMS[0].id);

  const toggleAccordion = (id: string) => {
    setOpenAccordionId((prev) => (prev === id ? '' : id));
  };

  return (
    <>
      {/* 5. RECURSOS MULTIMEDIA EN PESTAÑAS (DIVULGACIÓN PROGRESIVA) */}
      <section className="ed-section-white" aria-label="Recursos multimedia y novedades">
        <div className="container">
          <FadeIn className="ed-section-header" style={{ marginBottom: '32px' }}>
            <span className="ed-eyebrow">Casos Reales y Material Explicativo</span>
            <h2 className="ed-h2">Explora videos, presentación, audios y novedades</h2>
            <p className="ed-lead">
              Elige el formato que prefieras para conocer casos reales y explicaciones paso a paso en lenguaje claro.
            </p>
          </FadeIn>

          {/* Selector de pestañas */}
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '32px' }}>
            <div className="ed-tabs-bar" role="tablist" aria-label="Categorías multimedia">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'videos'}
                onClick={() => setActiveTab('videos')}
                className="ed-tab"
              >
                <Film size={15} />
                Videos y Casos
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'slides'}
                onClick={() => setActiveTab('slides')}
                className="ed-tab"
              >
                <Presentation size={15} />
                Presentación
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'audio'}
                onClick={() => setActiveTab('audio')}
                className="ed-tab"
              >
                <Headphones size={15} />
                Audios
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'novedades'}
                onClick={() => setActiveTab('novedades')}
                className="ed-tab"
              >
                <Megaphone size={15} />
                Novedades y Convocatoria
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              role="tabpanel"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Panel: Videos */}
              {activeTab === 'videos' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
                  <div className="grid-2" style={{ gap: '24px' }}>
                    <div className="ed-media-frame">
                      <div className="ed-media-caption">
                        <span>Presentación Institucional</span>
                        <span style={{ fontSize: '12px', color: 'var(--ink-muted)', fontWeight: 500 }}>Susfinanzas SAS</span>
                      </div>
                      <div style={{ position: 'relative', width: '100%', aspectRatio: '16/9', backgroundColor: '#000000' }}>
                        <video
                          src="/Presentacion1.mp4"
                          controls
                          playsInline
                          preload="metadata"
                          style={{ width: '100%', height: '100%', objectFit: 'contain', position: 'absolute', inset: 0 }}
                        />
                      </div>
                    </div>

                    <div className="ed-media-frame">
                      <div className="ed-media-caption">
                        <span>Testimonio · Experiencia de Éxito Real</span>
                      </div>
                      <div style={{ position: 'relative', width: '100%', aspectRatio: '16/9', backgroundColor: '#000000' }}>
                        <iframe
                          width="100%"
                          height="100%"
                          src="https://www.youtube.com/embed/xWrkPvQNR-k?start=3"
                          title="Testimonio de cliente satisfecho"
                          frameBorder="0"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                          allowFullScreen
                          style={{ border: 'none', position: 'absolute', inset: 0, width: '100%', height: '100%' }}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="video-cards-flex-row">
                    <div className="video-card-vertical-wrapper">
                      <div className="ed-media-frame" style={{ height: '100%' }}>
                        <div className="ed-media-caption">
                          <span>Opinión · Estudio Hipoteca</span>
                        </div>
                        <div style={{ position: 'relative', width: '100%', aspectRatio: '9/16', backgroundColor: '#000000' }}>
                          <video
                            src="/opinion.mp4"
                            controls
                            playsInline
                            preload="metadata"
                            style={{ width: '100%', height: '100%', objectFit: 'contain', position: 'absolute', inset: 0 }}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="video-card-vertical-wrapper">
                      <div className="ed-media-frame" style={{ height: '100%' }}>
                        <div className="ed-media-caption">
                          <span>Opinión · Ahorro Logrado</span>
                        </div>
                        <div style={{ position: 'relative', width: '100%', aspectRatio: '9/16', backgroundColor: '#000000' }}>
                          <video
                            src="/opinion_2.mp4"
                            controls
                            playsInline
                            preload="metadata"
                            style={{ width: '100%', height: '100%', objectFit: 'contain', position: 'absolute', inset: 0 }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Panel: Presentación Google Slides */}
              {activeTab === 'slides' && (
                <div style={{ maxWidth: '920px', margin: '0 auto' }}>
                  <div className="ed-media-frame">
                    <div className="ed-media-caption">
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                        <Presentation size={16} color="var(--brand-primary)" />
                        Guía de Reducción Hipotecaria y Ley de Vivienda
                      </span>
                      <span style={{ fontSize: '12px', color: 'var(--ink-muted)', fontWeight: 500 }}>
                        Diapositivas oficiales
                      </span>
                    </div>
                    <div style={{ position: 'relative', width: '100%', aspectRatio: '16/9', backgroundColor: '#000000' }}>
                      <iframe
                        src="https://docs.google.com/presentation/d/e/2PACX-1vQv2ATzZjdmbjljfIDFaOybnS3oCAdCW81FZER6D6ZHid4P_aSwXfUM5YVilNzWzQ/embed?start=false&loop=true&delayms=5000"
                        title="Presentación Susfinanzas SAS - Ley de Vivienda"
                        frameBorder="0"
                        width="100%"
                        height="100%"
                        allowFullScreen
                        style={{ border: 'none', position: 'absolute', inset: 0, width: '100%', height: '100%' }}
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Panel: Audios explicativos en diseño limpio */}
              {activeTab === 'audio' && (
                <div className="grid-2" style={{ gap: '24px', maxWidth: '920px', margin: '0 auto' }}>
                  <article className="ed-card">
                    <span className="ed-eyebrow" style={{ marginBottom: '8px' }}>
                      Audio Explicativo
                    </span>
                    <h3 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--ink-primary)', marginBottom: '8px' }}>
                      &ldquo;El Ritmo de tu Ahorro&rdquo; — Susfinanzas SAS
                    </h3>
                    <p style={{ fontSize: '14.5px', color: 'var(--ink-secondary)', lineHeight: 1.6, marginBottom: '18px', flex: 1 }}>
                      Escucha paso a paso cómo la Ley 546 de 1999 te ayuda a reducir años de tu hipoteca y ahorrar millones de pesos sin cambiar de banco.
                    </p>
                    <audio controls preload="metadata" src="/audio_2.mpeg" style={{ width: '100%', marginBottom: '16px' }} />
                    <a
                      href="https://wa.me/573169773057?text=Hola!%20Escuch%C3%A9%20la%20canci%C3%B3n%20explicativa%20de%20Susfinanzas%20SAS%20en%20la%20p%C3%A1gina%20web%20y%20deseo%20agendar%20mi%20estudio%20financiero%20sin%20costo."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ed-btn ed-btn-whatsapp ed-btn-sm"
                    >
                      <Phone size={15} />
                      Consultar por WhatsApp
                    </a>
                  </article>

                  <article className="ed-card">
                    <span className="ed-eyebrow" style={{ marginBottom: '8px' }}>
                      Nota de Voz · Williams Cruz
                    </span>
                    <h3 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--ink-primary)', marginBottom: '8px' }}>
                      Claves para Reducir tu Crédito de Vivienda
                    </h3>
                    <p style={{ fontSize: '14.5px', color: 'var(--ink-secondary)', lineHeight: 1.6, marginBottom: '18px', flex: 1 }}>
                      Explicación directa sobre cómo funciona la reducción de plazo en créditos hipotecarios y leasing habitacional bajo la Ley 546 de 1999.
                    </p>
                    <audio controls preload="metadata" src="/audio_1.mpeg" style={{ width: '100%', marginBottom: '16px' }} />
                    <a
                      href="https://wa.me/573169773057?text=Hola!%20Escuch%C3%A9%20el%20audio%20explicativo%20y%20me%20gustar%C3%ADa%20recibir%20asesor%C3%ADa%20para%20mi%20cr%C3%A9dito%20de%20vivienda."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ed-btn ed-btn-whatsapp ed-btn-sm"
                    >
                      <Phone size={15} />
                      Consultar por WhatsApp
                    </a>
                  </article>
                </div>
              )}

              {/* Panel: Novedades y Convocatoria */}
              {activeTab === 'novedades' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                  <div className="grid-2" style={{ gap: '24px' }}>
                    <article className="ed-card">
                      <span className="ed-eyebrow" style={{ marginBottom: '8px' }}>
                        Presentación Oficial
                      </span>
                      <h3 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--ink-primary)', marginBottom: '10px' }}>
                        Descubre Susfinanzas SAS &amp; Williams Cruz
                      </h3>
                      <img
                        src="/comercial1.jpeg"
                        alt="Presentación oficial Susfinanzas SAS y Williams Cruz"
                        style={{
                          width: '100%',
                          maxHeight: '320px',
                          objectFit: 'contain',
                          borderRadius: 'var(--radius-md)',
                          backgroundColor: 'var(--surface-canvas)',
                          marginBottom: '14px',
                        }}
                      />
                      <p style={{ fontSize: '14.5px', color: 'var(--ink-secondary)', lineHeight: 1.6, marginBottom: '16px', flex: 1 }}>
                        Asesoramos y gestionamos ante las entidades bancarias la aplicación de la Ley 546 de 1999 para reducir el plazo de créditos hipotecarios o leasing habitacional.
                      </p>
                      <a
                        href="https://wa.me/573169773057?text=Hola!%20Vi%20la%20presentaci%C3%B3n%20de%20Susfinanzas%20SAS%20y%20deseo%20m%C3%A1s%20informaci%C3%B3n."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ed-btn ed-btn-whatsapp ed-btn-sm"
                      >
                        <Phone size={15} />
                        Más información por WhatsApp
                      </a>
                    </article>

                    <article className="ed-card">
                      <span className="ed-eyebrow" style={{ marginBottom: '8px' }}>
                        Convocatoria Comercial · Cobertura Nacional
                      </span>
                      <h3 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--ink-primary)', marginBottom: '10px' }}>
                        Únete al Equipo Comercial de Susfinanzas SAS
                      </h3>
                      <img
                        src="/comercial.jpeg"
                        alt="Convocatoria comercial para asesores financieros en Susfinanzas SAS"
                        style={{
                          width: '100%',
                          maxHeight: '320px',
                          objectFit: 'contain',
                          borderRadius: 'var(--radius-md)',
                          backgroundColor: 'var(--surface-canvas)',
                          marginBottom: '14px',
                        }}
                      />
                      <p style={{ fontSize: '14.5px', color: 'var(--ink-secondary)', lineHeight: 1.6, marginBottom: '16px', flex: 1 }}>
                        Convocatoria abierta para asesores financieros con horario flexible, capacitaciones, sistema comercial estandarizado y el respaldo de una empresa fundada en 2012.
                      </p>
                      <a
                        href="https://wa.me/573169773057?text=Hola!%20Vi%20la%20convocatoria%20comercial%20de%20Susfinanzas%20SAS%20y%20deseo%20m%C3%A1s%20informaci%C3%B3n%20para%20unirme%20al%20equipo%20de%20asesores."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ed-btn ed-btn-whatsapp ed-btn-sm"
                      >
                        <Phone size={15} />
                        Postularme por WhatsApp
                      </a>
                    </article>
                  </div>

                  <div className="grid-3" style={{ gap: '20px' }}>
                    <div className="ed-media-frame">
                      <div className="ed-media-caption">
                        <span>Caso de Éxito · Reducción Real</span>
                      </div>
                      <div style={{ position: 'relative', width: '100%', aspectRatio: '9/16', backgroundColor: '#000000' }}>
                        <video
                          src="/Presentacion__1.mp4"
                          controls
                          playsInline
                          preload="metadata"
                          style={{ width: '100%', height: '100%', objectFit: 'contain', position: 'absolute', inset: 0 }}
                        />
                      </div>
                    </div>

                    <div className="ed-media-frame">
                      <div className="ed-media-caption">
                        <span>El Error Común al Pagar Hipoteca</span>
                      </div>
                      <div style={{ position: 'relative', width: '100%', aspectRatio: '9/16', backgroundColor: '#000000' }}>
                        <video
                          src="/Presentacion__2.mp4"
                          controls
                          playsInline
                          preload="metadata"
                          style={{ width: '100%', height: '100%', objectFit: 'contain', position: 'absolute', inset: 0 }}
                        />
                      </div>
                    </div>

                    <div className="ed-media-frame">
                      <div className="ed-media-caption">
                        <span>14 Años Transformando Créditos</span>
                      </div>
                      <div style={{ position: 'relative', width: '100%', aspectRatio: '9/16', backgroundColor: '#000000' }}>
                        <video
                          src="/Presentacion_3.mp4"
                          controls
                          playsInline
                          preload="metadata"
                          style={{ width: '100%', height: '100%', objectFit: 'contain', position: 'absolute', inset: 0 }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* 6. PREGUNTAS FRECUENTES Y GUÍAS EN ACORDEONES */}
      <section id="preguntas" className="ed-section" aria-label="Preguntas frecuentes y guías financieras">
        <div className="container" style={{ maxWidth: '820px' }}>
          <FadeIn className="ed-section-header" style={{ marginBottom: '36px' }}>
            <span className="ed-eyebrow">Guías y Preguntas Frecuentes</span>
            <h2 className="ed-h2">Todo explicado en palabras sencillas</h2>
            <p className="ed-lead">
              Haz clic en cualquier pregunta para entender cómo funciona la Ley 546 de 1999 y cómo protegemos tu patrimonio.
            </p>
          </FadeIn>

          <div className="ed-accordion-list">
            {ACCORDION_ITEMS.map((item) => {
              const isOpen = openAccordionId === item.id;
              return (
                <div key={item.id} className="ed-accordion-item">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleAccordion(item.id)}
                    className="ed-accordion-trigger"
                  >
                    <span style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
                      <span
                        style={{
                          fontSize: '11.5px',
                          fontWeight: 700,
                          color: 'var(--brand-primary)',
                          textTransform: 'uppercase',
                          letterSpacing: '0.05em',
                        }}
                      >
                        {item.category}
                      </span>
                      <span>{item.question}</span>
                    </span>
                    <ChevronDown
                      size={18}
                      color="var(--ink-muted)"
                      style={{
                        flexShrink: 0,
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.25s cubic-bezier(0.22, 1, 0.36, 1)',
                      }}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                        style={{ overflow: 'hidden' }}
                      >
                        <div className="ed-accordion-panel">
                          <p className="prose-measure">{item.answer}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
