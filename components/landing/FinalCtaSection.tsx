import React from 'react';
import { ArrowRight, Phone } from 'lucide-react';
import { FadeIn } from './MotionPrimitives';

export default function FinalCtaSection() {
  return (
    <section className="ed-section-white" style={{ borderBottom: 'none' }} aria-label="Llamado a la acción final">
      <div className="container" style={{ maxWidth: '860px' }}>
        <FadeIn>
          <div
            className="ed-card-muted"
            style={{
              textAlign: 'center',
              padding: '48px 32px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '16px',
            }}
          >
            <span className="ed-eyebrow">Estudio Gratuito · Sin Anticipos</span>
            <h2 className="ed-h2" style={{ maxWidth: '22ch' }}>
              Descubre cuánto tiempo e intereses puedes ahorrar hoy
            </h2>
            <p className="ed-lead" style={{ maxWidth: '54ch' }}>
              Solicita tu análisis personalizado bajo la Ley 546 de 1999. Te explicamos todo en lenguaje claro y te respondemos en menos de 24 horas hábiles.
            </p>

            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center', paddingTop: '8px' }}>
              <a href="#diagnostico" className="ed-btn ed-btn-primary">
                Solicitar Estudio Gratis
                <ArrowRight size={17} />
              </a>
              <a
                href="https://wa.me/573169773057?text=Hola!%20Vi%20la%20p%C3%A1gina%20web%20de%20Susfinanzas%20SAS%20y%20deseo%20recibir%20asesor%C3%ADa%20para%20mi%20cr%C3%A9dito%20de%20vivienda."
                target="_blank"
                rel="noopener noreferrer"
                className="ed-btn ed-btn-whatsapp"
              >
                <Phone size={16} />
                Hablar por WhatsApp
              </a>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
