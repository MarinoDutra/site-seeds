/**
 * Header — Top Status Bar & Header Minimalista com Menu Radial
 * Baseado 100% no código fornecido pela amiga
 */
import React, { useState, useEffect } from 'react';
import contacts from '../config/contacts';
import { rolarPara } from '../utils/rolar';
import logoHorizontal from '../assets/logoHorizontal.png';

const NAV_LINKS = [
  { idx: '01', label: 'Quem somos', id: 'quem-somos' },
  { idx: '02', label: 'Serviços', id: 'servicos' },
  { idx: '03', label: 'Portfólio', id: 'portfolio' },
  { idx: '04', label: 'Equipe', id: 'equipe' },
  { idx: '05', label: 'Eventos', id: 'eventos' },
];

export default function Header() {
  const [menuAberto, setMenuAberto] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollPara = (id) => {
    if (rolarPara(id)) {
      setMenuAberto(false);
    }
  };

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="top-status-bar" id="topStatusBar">
        <div className="container status-inner">
          <span className="status-badge">
            <span className="status-dot" /> Disponível para novos projetos
          </span>
          <span className="status-location">São Luís, MA — Brasil</span>
        </div>
      </div>

      {/* Header Fixo */}
      <header className={`site-header ${scrolled ? 'scrolled' : ''}`} id="header">
        <div className="container header-container">
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              scrollPara('hero');
            }}
            className="brand-logo"
            aria-label="SEEDS Início"
          >
            <img
              src={logoHorizontal}
              alt="Seeds Tecnologia"
              className="brand-logo-horizontal"
            />
          </a>

          {/* Desktop Navigation */}
          <nav className="nav-desktop" aria-label="Navegação Principal">
            <ul className="nav-links">
              {NAV_LINKS.map(({ idx, label, id }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollPara(id);
                    }}
                    className="nav-link"
                  >
                    <span className="nav-idx">{idx}</span> {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="header-action" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <a
              href={contacts.whatsappUrl('Olá! Vim pelo site da Seeds e gostaria de entrar em contato.')}
              target="_blank"
              rel="noopener noreferrer"
              className="header-tab-btn header-tab-btn-accent"
            >
              <span>Contato</span>
            </a>

            {/* Mobile Menu Button */}
            <button
              className={`mobile-menu-btn ${menuAberto ? 'is-active' : ''}`}
              id="mobileMenuBtn"
              onClick={() => setMenuAberto(!menuAberto)}
              aria-label={menuAberto ? 'Fechar Menu' : 'Abrir Menu'}
              aria-expanded={menuAberto}
            >
              <span className="bar" />
              <span className="bar" />
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <div
          className={`mobile-drawer ${menuAberto ? 'is-open' : ''}`}
          id="mobileDrawer"
          aria-hidden={!menuAberto}
        >
          <div className="navmenu-radial-bg" aria-hidden="true" />
          <div className="navmenu-container">
            <div className="navmenu-header">
              <span className="navmenu-label">MENU // SEEDS NAVEGAÇÃO</span>
            </div>
            <ul className="mobile-nav-links">
              <li className="navmenu-link-wrap">
                <a
                  href="#hero"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollPara('hero');
                  }}
                  className="mobile-nav-link"
                >
                  Início
                </a>
              </li>
              {NAV_LINKS.map(({ idx, label, id }) => (
                <li key={id} className="navmenu-link-wrap">
                  <a
                    href={`#${id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollPara(id);
                    }}
                    className="mobile-nav-link"
                  >
                    <span className="nav-idx">{idx}</span> {label}
                  </a>
                </li>
              ))}
              <li className="navmenu-link-wrap" style={{ marginTop: '0.75rem' }}>
                <a
                  href={contacts.whatsappUrl('Olá! Vim pelo site da Seeds e gostaria de entrar em contato.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuAberto(false)}
                  className="mobile-nav-link"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0.75rem 1.25rem',
                    border: '1.5px solid rgba(255, 91, 4, 0.8)',
                    borderRadius: '8px',
                    color: '#ffffff',
                    backgroundColor: 'rgba(255, 91, 4, 0.15)',
                  }}
                >
                  <span><span className="nav-idx">06</span> Contato (WhatsApp)</span>
                  <span style={{ color: 'var(--color-seeds-orange)' }}>→</span>
                </a>
              </li>
            </ul>
            <div className="mobile-drawer-footer">
              <p className="caption">SEEDS — Empresa Júnior de Engenharia e Tecnologia</p>
              <p className="caption">Universidade Ceuma · São Luís, MA — Brasil</p>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
