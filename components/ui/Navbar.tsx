'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { href: '/#servicios', label: 'Servicios' },
  { href: '/#como-funciona', label: 'Cómo funciona' },
  { href: '/#respaldo', label: 'Respaldo' },
  { href: '/#preguntas', label: 'Preguntas' },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        backgroundColor: 'rgba(255, 255, 255, 0.96)',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        borderBottom: '1px solid var(--hairline)',
      }}
    >
      <div
        className="container"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          minHeight: '72px',
          position: 'relative',
        }}
      >
        {/* Logo */}
        <Link
          href="/"
          onClick={() => setMobileMenuOpen(false)}
          style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}
        >
          <img
            src="/logo-wc.png"
            alt="Williams Cruz"
            style={{
              height: '36px',
              width: 'auto',
              objectFit: 'contain',
            }}
          />
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span
              style={{
                fontSize: '17px',
                fontWeight: 800,
                color: 'var(--ink-primary)',
                letterSpacing: '-0.02em',
                lineHeight: 1.15,
              }}
            >
              Williams Cruz
            </span>
            <span
              style={{
                fontSize: '10.5px',
                fontWeight: 600,
                color: 'var(--ink-muted)',
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
              }}
            >
              Susfinanzas SAS
            </span>
          </div>
        </Link>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
          className="mobile-toggle"
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        {/* Navigation Links + Single Primary CTA */}
        <nav
          aria-label="Navegación principal"
          className={`nav-menu nav-desktop-links ${mobileMenuOpen ? 'open' : ''}`}
        >
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="nav-link"
            >
              {item.label}
            </Link>
          ))}

          <Link
            href="/#diagnostico"
            onClick={() => setMobileMenuOpen(false)}
            className="ed-btn ed-btn-primary ed-btn-sm"
          >
            Estudio Gratis
          </Link>
        </nav>
      </div>
    </header>
  );
}
