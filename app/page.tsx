'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Lock,
  Phone,
  PiggyBank,
  Presentation,
  Quote,
  Sparkles,
  Star,
  TrendingDown,
} from 'lucide-react';
import SimuladorAhorro from '../components/interactive/SimuladorAhorro';
import QuizFinanciero from '../components/interactive/QuizFinanciero';
import AnimatedTitle from '../components/animations/AnimatedTitle';
import FinancialEcosystem3D from '../components/interactive/FinancialEcosystem3D';
import NewsModal from '../components/ui/NewsModal';
import AudioPlayerCard from '../components/ui/AudioPlayerCard';

const GUIDES = [
  {
    category: 'Educación Financiera',
    title: '¿Con qué frecuencia deberías revisar tu crédito de vivienda?',
    excerpt:
      'Monitorear tu extracto bancario mensualmente te permite vigilar que cada peso adicional amortice directamente a capital y que los cobros de seguros se mantengan en los niveles correctos.',
    readTime: '4 min de lectura',
  },
  {
    category: 'Beneficios de Ley',
    title: '¿Puedo usar la Ley de Vivienda si mi crédito es reciente?',
    excerpt:
      'Aplica de inmediato los beneficios de la Ley 546 de 1999 sin esperas innecesarias. Actuar tempranamente, incluso desde la primera cuota, te permite ahorrar la mayor cantidad de intereses futuros.',
    readTime: '5 min de lectura',
  },
  {
    category: 'Amortización Inteligente',
    title: 'Abono inteligente vs. abono tradicional: diferencias clave',
    excerpt:
      'El abono inteligente reestructura legalmente el plazo completo y la amortización del crédito bancario, reduciendo años de cuotas e intereses frente a los abonos pasivos tradicionales.',
    readTime: '6 min de lectura',
  },
];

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

export default function Home() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div style={{ position: 'relative', overflowX: 'hidden', backgroundColor: 'var(--surface-canvas)' }}>
      {/* Panel de Notificaciones al cargar la página */}
      <NewsModal />

      {/* 1. HERO SECTION */}
      <section className="min-hero" aria-label="Presentación principal">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'center', gap: '48px' }}>
            {/* Columna de texto */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}
            >
              <div className="min-pill-eyebrow">
                <Sparkles size={14} color="var(--brand-primary)" />
                <span>Williams Cruz · Asesor Financiero en Reducción Hipotecaria</span>
              </div>

              <AnimatedTitle tag="h1" className="min-h1">
                Rediseñamos Futuros,{' '}
                <span style={{ color: 'var(--brand-primary)' }}>liberamos vidas</span>
              </AnimatedTitle>

              <p className="min-lead">
                Con el respaldo de más de 1.000 profesionales aliados a nivel nacional, te ayudamos a liberarte de tu deuda hipotecaria mediante un sistema estratégico y humano que transforma la incertidumbre en tranquilidad financiera.
              </p>

              <div className="min-hero-note">
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 600, color: 'var(--ink-primary)', marginBottom: '4px' }}>
                  <Lock size={15} color="var(--brand-primary)" />
                  <span>Estudio Sin Costo · Ahorro de hasta el 40% en intereses</span>
                </div>
                <span>
                  Si tienes un crédito de vivienda o leasing habitacional, solicita un análisis personalizado para descubrir cuánto tiempo e intereses puedes ahorrar en tu deuda actual.
                </span>
              </div>

              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', paddingTop: '4px' }}>
                <button
                  type="button"
                  className="min-btn min-btn-primary"
                  onClick={() => scrollToSection('simulador-ahorro')}
                >
                  Auditar mi Crédito con Extracto
                  <ArrowRight size={17} />
                </button>
                <button
                  type="button"
                  className="min-btn min-btn-outline"
                  onClick={() => scrollToSection('servicios-categorias')}
                >
                  Ver Servicios
                </button>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  fontSize: '13px',
                  color: 'var(--ink-muted)',
                  paddingTop: '4px',
                }}
              >
                <div style={{ display: 'flex', gap: '2px' }} aria-label="Calificación 5 de 5">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star key={idx} size={14} fill="var(--brand-accent)" color="var(--brand-accent)" />
                  ))}
                </div>
                <span>Haciendo de Colombia un país de menos deudores y más propietarios.</span>
              </div>
            </motion.div>

            {/* Visual 3D en marco minimalista */}
            <motion.div
              className="min-hero-visual"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <FinancialEcosystem3D />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. SERVICIOS OFICIALES */}
      <section id="servicios-categorias" className="min-section-subtle">
        <div className="container">
          <div className="min-section-header">
            <span className="min-eyebrow">Portafolio de Asesoría</span>
            <AnimatedTitle className="min-h2">
              Los 2 Servicios Oficiales de Susfinanzas SAS
            </AnimatedTitle>
            <p className="min-lead" style={{ fontSize: '16px' }}>
              Asesoramos y gestionamos ante tu banco actual para mejorar las condiciones de tu crédito hipotecario o leasing habitacional.
            </p>
          </div>

          <div className="grid-2" style={{ gap: '24px' }}>
            {/* Servicio 1 */}
            <article className="min-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <span className="min-eyebrow">Servicio 01 · Principal</span>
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

              <h3 style={{ fontSize: '21px', fontWeight: 700, color: 'var(--ink-primary)', marginBottom: '12px', letterSpacing: '-0.015em' }}>
                Reducción del Tiempo e Intereses
              </h3>
              <p style={{ fontSize: '15px', color: 'var(--ink-secondary)', lineHeight: 1.65, marginBottom: '24px' }}>
                Negociamos ante tu banco actual aplicando la <strong>Ley 546 de 1999</strong> para recalcular la cuota y pagar la deuda de manera inteligente. Recortamos años de plazo y ahorramos intereses sin cambiar de entidad ni hacer anticipos.
              </p>

              <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 28px 0', display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '14px', color: 'var(--ink-secondary)', flex: 1 }}>
                <li style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <CheckCircle2 size={16} color="var(--brand-primary)" />
                  <span>Tu crédito permanece en tu banco actual.</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <CheckCircle2 size={16} color="var(--brand-primary)" />
                  <span>Sin anticipos: cobro únicamente contra resultados positivos.</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <CheckCircle2 size={16} color="var(--brand-primary)" />
                  <span>Cambio reflejado formalmente en el extracto oficial del banco.</span>
                </li>
              </ul>

              <button
                type="button"
                className="min-btn min-btn-primary"
                onClick={() => scrollToSection('simulador-ahorro')}
                style={{ width: '100%' }}
              >
                Auditar mi Crédito con Extracto
                <ArrowRight size={16} />
              </button>
            </article>

            {/* Servicio 2 */}
            <article className="min-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <span className="min-eyebrow" style={{ color: 'var(--brand-accent)' }}>
                  Servicio 02 · Estabilidad
                </span>
                <div
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '10px',
                    backgroundColor: 'var(--brand-accent-soft)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <PiggyBank size={20} color="var(--brand-accent)" />
                </div>
              </div>

              <h3 style={{ fontSize: '21px', fontWeight: 700, color: 'var(--ink-primary)', marginBottom: '12px', letterSpacing: '-0.015em' }}>
                Cambio de UVR a Pesos
              </h3>
              <p style={{ fontSize: '15px', color: 'var(--ink-secondary)', lineHeight: 1.65, marginBottom: '24px' }}>
                Gestionamos la conversión de créditos hipotecarios o leasing habitacionales pactados en Unidades de Valor Real (UVR) a Pesos colombianos, fijando una cuota constante y eliminando la incertidumbre por inflación.
              </p>

              <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 28px 0', display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '14px', color: 'var(--ink-secondary)', flex: 1 }}>
                <li style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <CheckCircle2 size={16} color="var(--brand-accent)" />
                  <span>Blindaje frente al incremento futuro de la inflación (UVR).</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <CheckCircle2 size={16} color="var(--brand-accent)" />
                  <span>Cuota mensual fija y predecible durante toda la deuda.</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <CheckCircle2 size={16} color="var(--brand-accent)" />
                  <span>Trámite directo con la documentación oficial de tu banco.</span>
                </li>
              </ul>

              <button
                type="button"
                className="min-btn min-btn-outline"
                onClick={() => scrollToSection('quiz-lead')}
                style={{ width: '100%' }}
              >
                Consultar Cambio a Pesos
                <ArrowRight size={16} />
              </button>
            </article>
          </div>
        </div>
      </section>

      {/* 3. TRAYECTORIA Y RESPALDO INSTITUCIONAL */}
      <section className="min-section-dark">
        <div className="container">
          <div className="min-section-header">
            <span className="min-eyebrow min-eyebrow-dark">Experiencia y Respaldo Institucional</span>
            <AnimatedTitle className="min-h2 min-h2-dark">
              Susfinanzas SAS: Trayectoria desde 2012
            </AnimatedTitle>
            <p style={{ color: 'var(--ink-inverse-muted)', fontSize: '16px', lineHeight: 1.65 }}>
              Fundada en 2012 por <strong>Carlos Ernesto Puyo</strong> y <strong>Jorge Salazar</strong>. Somos una compañía privada amparada en la Ley 546 de 1999, supervisada por <strong>Supersociedades</strong> y con <strong>marca registrada</strong> de uso exclusivo.
            </p>
          </div>

          <div className="grid-2" style={{ alignItems: 'center', gap: '48px' }}>
            {/* Columna izquierda: Testimonio editorial y métricas */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
              <blockquote className="min-card-dark" style={{ margin: 0 }}>
                <Quote size={20} color="#93c5fd" style={{ marginBottom: '14px' }} />
                <p style={{ fontSize: '16px', color: 'rgba(255, 255, 255, 0.9)', fontStyle: 'italic', lineHeight: 1.7, marginBottom: '20px' }}>
                  &ldquo;Muchas gracias por el acompañamiento; la verdad es que ha sido una asesoría en la que hemos podido confiar plenamente y los resultados son reales. ¡Gracias de corazón por ayudarnos a reducir nuestra hipoteca!&rdquo;
                </p>
                <footer>
                  <div style={{ fontWeight: 700, color: '#ffffff', fontSize: '15px' }}>Familia Velásquez Vásquez</div>
                  <div style={{ fontSize: '13px', color: 'rgba(255, 255, 255, 0.55)' }}>Caso de éxito · Reducción de plazo</div>
                </footer>
              </blockquote>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '8px', fontWeight: 600 }}>
                    <span>Plazos Acortados (Hasta 25 años)</span>
                    <span style={{ color: '#fbbf24' }}>99% Efectividad</span>
                  </div>
                  <div className="min-progress-track">
                    <div className="min-progress-fill-amber" style={{ width: '99%' }} />
                  </div>
                </div>

                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '8px', fontWeight: 600 }}>
                    <span>Procesos Exitosos (+22.000 Familias)</span>
                    <span style={{ color: '#93c5fd' }}>95% Satisfacción</span>
                  </div>
                  <div className="min-progress-track">
                    <div className="min-progress-fill-blue" style={{ width: '95%' }} />
                  </div>
                </div>
              </div>
            </div>

            {/* Columna derecha: Imagen de equipo y 2 cifras clave */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', alignItems: 'center' }}>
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
                  alt="Nuestro Equipo, Tu Aliado Financiero"
                  style={{
                    width: '100%',
                    height: 'auto',
                    display: 'block',
                    objectFit: 'cover',
                    objectPosition: 'center 15%',
                  }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', width: '100%', maxWidth: '440px' }}>
                <div className="min-card-dark" style={{ padding: '20px', textAlign: 'center' }}>
                  <span style={{ display: 'block', fontSize: '26px', fontWeight: 800, color: '#93c5fd', letterSpacing: '-0.02em' }}>
                    +22k
                  </span>
                  <span style={{ fontSize: '12px', color: 'rgba(255, 255, 255, 0.6)', fontWeight: 500 }}>
                    Casos de Éxito
                  </span>
                </div>
                <div className="min-card-dark" style={{ padding: '20px', textAlign: 'center' }}>
                  <span style={{ display: 'block', fontSize: '26px', fontWeight: 800, color: '#fbbf24', letterSpacing: '-0.02em' }}>
                    Ley 546
                  </span>
                  <span style={{ fontSize: '12px', color: 'rgba(255, 255, 255, 0.6)', fontWeight: 500 }}>
                    Amparo Jurídico
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. DIAGNÓSTICO Y AUDITORÍA DE REDUCCIÓN HIPOTECARIA */}
      <section id="simulador-ahorro" className="min-section">
        <div className="container">
          <div className="min-section-header" style={{ marginBottom: '44px' }}>
            <span className="min-eyebrow">Estudio Gratuito · Ley 546 de 1999</span>
            <AnimatedTitle className="min-h2">
              Diagnóstico y Auditoría de Reducción Hipotecaria
            </AnimatedTitle>
            <p className="min-lead" style={{ fontSize: '16px' }}>
              Evaluamos tu extracto de forma confidencial para estructurar tu propuesta de ahorro sin ningún costo ni anticipos.
            </p>
          </div>

          <SimuladorAhorro />
        </div>
      </section>

      {/* 5. GUÍAS E INFORMACIÓN FINANCIERA */}
      <section className="min-section-subtle">
        <div className="container">
          <div className="min-section-header">
            <span className="min-eyebrow">Guías y Recursos</span>
            <AnimatedTitle className="min-h2">
              Educación e Información Financiera
            </AnimatedTitle>
            <p className="min-lead" style={{ fontSize: '16px' }}>
              Decisiones inteligentes y transparentes para proteger tu patrimonio de vivienda.
            </p>
          </div>

          <div className="grid-3" style={{ gap: '24px' }}>
            {GUIDES.map((guide) => (
              <article key={guide.title} className="min-card">
                <span className="min-eyebrow" style={{ marginBottom: '12px' }}>
                  {guide.category}
                </span>
                <h3 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--ink-primary)', lineHeight: 1.35, marginBottom: '12px' }}>
                  {guide.title}
                </h3>
                <p style={{ fontSize: '14px', color: 'var(--ink-secondary)', lineHeight: 1.65, flex: 1, marginBottom: '20px' }}>
                  {guide.excerpt}
                </p>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    borderTop: '1px solid var(--hairline)',
                    paddingTop: '16px',
                    fontSize: '13px',
                  }}
                >
                  <span style={{ color: 'var(--ink-muted)' }}>{guide.readTime}</span>
                  <a
                    href="#quiz-lead"
                    className="min-link"
                    style={{
                      fontWeight: 600,
                      color: 'var(--brand-primary)',
                      textDecoration: 'none',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                    }}
                  >
                    Consultar gratis <ArrowRight size={14} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. PRESENTACIÓN INTERACTIVA (GOOGLE SLIDES) */}
      <section className="min-section">
        <div className="container" style={{ maxWidth: '980px' }}>
          <div className="min-section-header" style={{ marginBottom: '40px' }}>
            <span className="min-eyebrow">Presentación Interactiva</span>
            <AnimatedTitle className="min-h2">
              Guía de Reducción Hipotecaria y Ley de Vivienda
            </AnimatedTitle>
            <p className="min-lead" style={{ fontSize: '16px' }}>
              Explora nuestras diapositivas oficiales para conocer cómo aplicar la Ley 546 de 1999, recalcular tu crédito y ahorrar millones en intereses.
            </p>
          </div>

          <div className="min-media-frame">
            <div className="min-media-caption">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                <Presentation size={16} color="var(--brand-primary)" />
                Presentación Oficial Susfinanzas SAS
              </span>
              <span style={{ fontSize: '12px', color: 'var(--ink-muted)', fontWeight: 500 }}>
                Diapositivas interactivas
              </span>
            </div>

            <div style={{ position: 'relative', width: '100%', aspectRatio: '16/9', background: '#000000' }}>
              <iframe
                src="https://docs.google.com/presentation/d/e/2PACX-1vQv2ATzZjdmbjljfIDFaOybnS3oCAdCW81FZER6D6ZHid4P_aSwXfUM5YVilNzWzQ/embed?start=false&loop=true&delayms=5000"
                title="Presentación Susfinanzas SAS - Ley de Vivienda"
                frameBorder="0"
                width="100%"
                height="100%"
                allowFullScreen={true}
                style={{ border: 'none', position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 7. QUIZ FUNNEL PARA CAPTAR LEADS */}
      <section id="quiz-lead" className="min-section-dark">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'center', gap: '48px' }}>
            <div>
              <span className="min-eyebrow min-eyebrow-dark" style={{ marginBottom: '12px' }}>
                Estudio Financiero Sin Costo
              </span>
              <AnimatedTitle className="min-h2 min-h2-dark" style={{ marginBottom: '16px' }}>
                ¿Califica tu crédito para reducción de plazo?
              </AnimatedTitle>
              <p style={{ color: 'var(--ink-inverse-muted)', fontSize: '16px', lineHeight: 1.65, marginBottom: '28px' }}>
                No todos los créditos son iguales. Responde estas 5 preguntas rápidas para que Williams Cruz y su equipo calculen la viabilidad de tu caso y presenten una propuesta de optimización.
              </p>

              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {[
                  'Estudio financiero 100% gratis',
                  'Respuesta en menos de 24 horas hábiles',
                  'Análisis personalizado bajo la Ley 546 de 1999',
                ].map((item) => (
                  <li key={item} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '15px', color: 'rgba(255, 255, 255, 0.88)' }}>
                    <CheckCircle2 size={18} color="#93c5fd" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <QuizFinanciero />
            </div>
          </div>
        </div>
      </section>

      {/* 8. VIDEOS, AUDIOS Y OPINIONES DE CLIENTES */}
      <section className="min-section-subtle" style={{ borderBottom: 'none' }}>
        <div className="container">
          <div className="min-section-header">
            <span className="min-eyebrow">Casos Reales y Multimedia</span>
            <AnimatedTitle className="min-h2">
              Videos, Audios y Opiniones de Clientes
            </AnimatedTitle>
            <p className="min-lead" style={{ fontSize: '16px' }}>
              Conoce nuestro procedimiento legal bajo la Ley 546 de 1999, notas de audio explicativas y testimonios reales de clientes.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '40px', marginBottom: '56px' }}>
            {/* Video de presentación 16:9 */}
            <div style={{ width: '100%', maxWidth: '920px', margin: '0 auto' }}>
              <div className="min-media-frame">
                <div className="min-media-caption">
                  <span>Video de Presentación Institucional</span>
                  <span style={{ fontSize: '12px', color: 'var(--ink-muted)', fontWeight: 500 }}>Susfinanzas SAS</span>
                </div>
                <div style={{ position: 'relative', width: '100%', aspectRatio: '16/9', background: '#000000' }}>
                  <video
                    src="/Presentacion1.mp4"
                    controls
                    playsInline
                    preload="metadata"
                    style={{ width: '100%', height: '100%', objectFit: 'contain', position: 'absolute', top: 0, left: 0 }}
                  />
                </div>
              </div>
            </div>

            {/* 2 Videos verticales de opinión (9:16) */}
            <div className="video-cards-flex-row">
              <div className="video-card-vertical-wrapper">
                <div className="min-media-frame" style={{ height: '100%' }}>
                  <div className="min-media-caption">
                    <span>Opinión · Estudio Hipoteca</span>
                  </div>
                  <div style={{ position: 'relative', width: '100%', aspectRatio: '9/16', background: '#000000' }}>
                    <video
                      src="/opinion.mp4"
                      controls
                      playsInline
                      preload="metadata"
                      style={{ width: '100%', height: '100%', objectFit: 'contain', position: 'absolute', top: 0, left: 0 }}
                    />
                  </div>
                </div>
              </div>

              <div className="video-card-vertical-wrapper">
                <div className="min-media-frame" style={{ height: '100%' }}>
                  <div className="min-media-caption">
                    <span>Opinión · Ahorro Logrado</span>
                  </div>
                  <div style={{ position: 'relative', width: '100%', aspectRatio: '9/16', background: '#000000' }}>
                    <video
                      src="/opinion_2.mp4"
                      controls
                      playsInline
                      preload="metadata"
                      style={{ width: '100%', height: '100%', objectFit: 'contain', position: 'absolute', top: 0, left: 0 }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Video testimonio YouTube 16:9 */}
            <div style={{ width: '100%', maxWidth: '820px', margin: '0 auto' }}>
              <div className="min-media-frame">
                <div className="min-media-caption">
                  <span>Video Testimonio · Experiencia de Éxito Real</span>
                </div>
                <div style={{ position: 'relative', width: '100%', aspectRatio: '16/9', background: '#000000' }}>
                  <iframe
                    width="100%"
                    height="100%"
                    src="https://www.youtube.com/embed/xWrkPvQNR-k?start=3"
                    title="Testimonio de cliente satisfecho"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    style={{ border: 'none', position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
                  />
                </div>
              </div>
            </div>

            {/* Audio explicativo */}
            <div style={{ width: '100%', maxWidth: '920px', margin: '0 auto' }}>
              <AudioPlayerCard
                src="/audio_2.mpeg"
                title="'El Ritmo de tu Ahorro' - Canción Oficial Susfinanzas SAS"
                subtitle="Aprende de forma práctica cómo funciona nuestra asesoría"
                speaker="Susfinanzas SAS & Williams Cruz"
                description="Escucha esta canción explicativa donde conocerás paso a paso cómo la Ley 546 de 1999 te ayuda a reducir años de tu hipoteca y ahorrar millones de pesos sin cambiar de banco."
                whatsappMessage="Hola! Escuché la canción explicativa de Susfinanzas SAS en la página web y deseo agendar mi estudio financiero sin costo."
                badgeText="Audio Explicativo"
              />
            </div>

            {/* CTA único y claro de WhatsApp para la sección multimedia */}
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <a
                href="https://wa.me/573169773057?text=Hola!%20Vi%20los%20videos%20y%20testimonios%20en%20la%20p%C3%A1gina%20web%20y%20deseo%20recibir%20asesor%C3%ADa."
                target="_blank"
                rel="noopener noreferrer"
                className="min-btn min-btn-whatsapp"
              >
                <Phone size={16} />
                Asesoría Directa por WhatsApp (316 977 3057)
              </a>
            </div>
          </div>

          {/* 3 Tarjetas de Testimonios */}
          <div className="grid-3" style={{ gap: '24px' }}>
            {TESTIMONIALS.map((t) => (
              <article key={t.nombre} className="min-card">
                <div style={{ display: 'flex', gap: '3px', marginBottom: '16px' }} aria-label="5 de 5 estrellas">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={15} fill="var(--brand-accent)" color="var(--brand-accent)" />
                  ))}
                </div>

                <p style={{ fontSize: '14.5px', color: 'var(--ink-secondary)', lineHeight: 1.65, flex: 1, marginBottom: '20px' }}>
                  &ldquo;{t.texto}&rdquo;
                </p>

                <div style={{ borderTop: '1px solid var(--hairline)', paddingTop: '16px' }}>
                  <div style={{ fontWeight: 700, color: 'var(--ink-primary)', fontSize: '15px', marginBottom: '4px' }}>
                    {t.nombre}
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '13px', color: 'var(--ink-muted)', marginBottom: '12px' }}>
                    <span>Banco: {t.banco}</span>
                    <span style={{ fontWeight: 600, color: 'var(--brand-primary)' }}>{t.ahorro}</span>
                  </div>
                  <a
                    href={`https://wa.me/573169773057?text=${encodeURIComponent(
                      `Hola! Vi la opinión de ${t.nombre} sobre su caso con el banco ${t.banco} (Ahorro: ${t.ahorro}) y me gustaría recibir asesoría.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-link"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      fontSize: '13px',
                      fontWeight: 600,
                      color: 'var(--whatsapp-green)',
                      textDecoration: 'none',
                    }}
                  >
                    <Phone size={13} />
                    Consultar caso similar
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
