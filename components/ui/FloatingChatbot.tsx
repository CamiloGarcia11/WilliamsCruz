'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import RagChatPanel from './RagChatPanel';

export default function FloatingChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  const handleClose = () => {
    setIsOpen(false);
    setIsExpanded(false);
  };

  return (
    <>
      {/* Botón flotante minimalista */}
      {!isOpen && (
        <div className="min-chat-fab">
          <motion.button
            type="button"
            className="min-chat-fab-label"
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.3 }}
            whileHover={{ y: -2 }}
            onClick={() => setIsOpen(true)}
            style={{
              background: '#ffffff',
              color: '#0f172a',
              padding: '9px 15px',
              borderRadius: '9999px',
              boxShadow: '0 6px 20px rgba(15, 23, 42, 0.08)',
              fontSize: '13px',
              fontWeight: 600,
              border: '1px solid #e2e8f0',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              cursor: 'pointer',
            }}
          >
            <span
              style={{
                width: '7px',
                height: '7px',
                borderRadius: '50%',
                backgroundColor: '#16a34a',
                display: 'inline-block',
              }}
            />
            <span>¿Dudas sobre tu crédito?</span>
          </motion.button>

          <motion.button
            type="button"
            onClick={() => setIsOpen(true)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            aria-label="Abrir chat de asesoría"
            style={{
              width: '54px',
              height: '54px',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              borderRadius: '50%',
              backgroundColor: '#0f172a',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 10px 26px rgba(15, 23, 42, 0.22)',
              cursor: 'pointer',
            }}
          >
            <MessageCircle size={22} />
          </motion.button>
        </div>
      )}

      {/* Ventana de chat (compacta o ampliada en modal) */}
      <AnimatePresence>
        {isOpen && (
          <>
            {isExpanded && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={handleClose}
                style={{
                  position: 'fixed',
                  inset: 0,
                  backgroundColor: 'rgba(15, 23, 42, 0.45)',
                  backdropFilter: 'blur(3px)',
                  zIndex: 999,
                }}
              />
            )}

            <motion.div
              role="dialog"
              aria-label="Asesoría Susfinanzas SAS"
              className={isExpanded ? 'min-chat-dialog-expanded' : 'min-chat-dialog-compact'}
              initial={{ opacity: 0, y: 16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <RagChatPanel
                mode={isExpanded ? 'expanded' : 'compact'}
                onToggleExpand={() => setIsExpanded((prev) => !prev)}
                onClose={handleClose}
              />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
