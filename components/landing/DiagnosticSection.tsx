'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ClipboardCheck, FileSearch } from 'lucide-react';
import SimuladorAhorro from '../interactive/SimuladorAhorro';
import QuizFinanciero from '../interactive/QuizFinanciero';
import { FadeIn } from './MotionPrimitives';

export default function DiagnosticSection() {
  const [activeTab, setActiveTab] = useState<'auditoria' | 'quiz'>('auditoria');

  return (
    <section id="diagnostico" className="ed-section" aria-label="Diagnóstico y auditoría de crédito">
      {/* Anclas de compatibilidad para enlaces internos existentes */}
      <div id="simulador-ahorro" />
      <div id="quiz-lead" />

      <div className="container">
        <FadeIn className="ed-section-header" style={{ marginBottom: '32px' }}>
          <span className="ed-eyebrow">Estudio Gratuito · Ley 546 de 1999</span>
          <h2 className="ed-h2">Diagnóstico y Auditoría de tu Crédito</h2>
          <p className="ed-lead">
            Si tienes tu recibo mensual del banco (extracto), súbelo en la primera opción. Si no lo tienes a la mano, responde 5 preguntas sencillas en la segunda pestaña.
          </p>
        </FadeIn>

        {/* Tabs de selección única */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '32px' }}>
          <div className="ed-tabs-bar" role="tablist" aria-label="Modalidad de diagnóstico">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'auditoria'}
              onClick={() => setActiveTab('auditoria')}
              className="ed-tab"
            >
              <FileSearch size={16} />
              Auditar con Extracto
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'quiz'}
              onClick={() => setActiveTab('quiz')}
              className="ed-tab"
            >
              <ClipboardCheck size={16} />
              Evaluar Viabilidad (5 pasos)
            </button>
          </div>
        </div>

        {/* Panel activo con transición suave */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            role="tabpanel"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            {activeTab === 'auditoria' ? (
              <SimuladorAhorro />
            ) : (
              <div style={{ maxWidth: '680px', margin: '0 auto' }}>
                <QuizFinanciero />
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
