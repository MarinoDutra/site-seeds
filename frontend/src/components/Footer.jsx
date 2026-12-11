/**
 * Footer — Estilo Davide Cattaneo / Seeds Tecnologia:
 * Contém o Marquee infinito ("TRANSFORMANDO CÓDIGO EM IMPACTO REAL ✦ SEEDS ENGENHARIA & TECNOLOGIA..."),
 * grid editorial em 3 colunas (Marca/Ceuma/Oxygeni, Contato/Sede, Redes Sociais) e barra inferior com copyright.
 */
import React, { useEffect, useRef } from 'react';
import logoHorizontal from '../assets/logoHorizontal.png';
import contacts from '../config/contacts';

export default function Footer() {
  const marqueeTrackRef = useRef(null);

  useEffect(() => {
    // Loop do Marquee com GSAP se disponível
    if (window.gsap && marqueeTrackRef.current) {
      const anim = window.gsap.to(marqueeTrackRef.current, {
        xPercent: -50,
        ease: 'none',
        duration: 22,
        repeat: -1,
      });

      const strip = marqueeTrackRef.current.parentElement;
      const onEnter = () => anim.timeScale(0.4);
      const onLeave = () => anim.timeScale(1.0);

      strip?.addEventListener('mouseenter', onEnter);
      strip?.addEventListener('mouseleave', onLeave);

      return () => {
        anim.kill();
        strip?.removeEventListener('mouseenter', onEnter);
        strip?.removeEventListener('mouseleave', onLeave);
      };
    }
  }, []);

  return (
    <footer className="site-footer slide-dark" id="footer">
      {/* Marquee Banner em Loop Contínuo Estilo Davide Cattaneo */}
      <div className="footer-marquee-strip js-footer-marquee" aria-label="SEEDS Manifesto em Loop">
        <div className="marquee-track" ref={marqueeTrackRef}>
          <div className="marquee-item">
            <span className="marquee-text">TRANSFORMANDO CÓDIGO EM IMPACTO REAL</span>
            <span className="marquee-symbol">✦</span>
            <span className="marquee-text">SEEDS TECNOLOGIA</span>
            <span className="marquee-symbol">✦</span>
            <span className="marquee-text">UNIVERSIDADE CEUMA &amp; OXYGENI HUB</span>
            <span className="marquee-symbol">✦</span>
            <span className="marquee-text">ONDE VOCÊ PLANTA O SEU FUTURO TECNOLÓGICO</span>
            <span className="marquee-symbol">✦</span>
            <span className="marquee-text">SOLUÇÕES DIGITAIS DE ALTA PERFORMANCE</span>
            <span className="marquee-symbol">✦</span>
          </div>
          <div className="marquee-item" aria-hidden="true">
            <span className="marquee-text">TRANSFORMANDO CÓDIGO EM IMPACTO REAL</span>
            <span className="marquee-symbol">✦</span>
            <span className="marquee-text">SEEDS TECNOLOGIA</span>
            <span className="marquee-symbol">✦</span>
            <span className="marquee-text">UNIVERSIDADE CEUMA &amp; OXYGENI HUB</span>
            <span className="marquee-symbol">✦</span>
            <span className="marquee-text">ONDE VOCÊ PLANTA O SEU FUTURO TECNOLÓGICO</span>
            <span className="marquee-symbol">✦</span>
            <span className="marquee-text">SOLUÇÕES DIGITAIS DE ALTA PERFORMANCE</span>
            <span className="marquee-symbol">✦</span>
          </div>
        </div>
      </div>

      <div className="container">
        {/* Grid principal do rodapé */}
        <div className="footer-body">
          {/* Coluna 1: Marca + Tagline + Badge EJ */}
          <div className="footer-col-brand">
            <a href="#hero" className="brand-logo footer-logo inline-block" aria-label="SEEDS Início">
              <img
                src={logoHorizontal}
                alt="Seeds Tecnologia"
                className="h-8 w-auto mb-1"
              />
            </a>
            <p className="footer-tagline">
              Empresa Júnior dos cursos de Engenharia de Computação, Engenharia de Software, ADS e Sistemas de Informação da Universidade Ceuma e software house do Oxygeni Hub.
            </p>
            <span className="footer-ej-badge self-start">
              ✦ Onde você planta o seu futuro tecnológico
            </span>
          </div>

          {/* Coluna 2: Contato & Localização */}
          <div>
            <p className="footer-col-title">Contato &amp; Sede</p>
            <ul className="footer-info-list">
              {/* E-mail e WhatsApp só aparecem quando configurados no .env */}
              {contacts.email && (
                <li className="footer-info-item">
                  <a href={`mailto:${contacts.email}`} className="hover:text-white transition-colors">
                    {contacts.email}
                  </a>
                </li>
              )}
              {contacts.whatsappDisponivel && (
                <li className="footer-info-item">
                  <a
                    href={contacts.whatsappUrl('Olá! Gostaria de falar com a Seeds Tecnologia.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    WhatsApp: {contacts.whatsappExibicao}
                  </a>
                </li>
              )}
              <li className="footer-info-item">
                Universidade Ceuma<br />
                Oxygeni Hub de Inovação &amp; Tecnologia<br />
                Campus Renascença — São Luís, MA<br />
                <a
                  href="https://maps.app.goo.gl/9YmLkrDju7p689vD9?g_st=iw"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-seeds-orange text-xs underline transition-colors inline-block mt-0.5"
                >
                  Ver no Google Maps ↗
                </a>
              </li>
            </ul>
          </div>

          {/* Coluna 3: Redes Sociais */}
          <div>
            <p className="footer-col-title">Redes &amp; Canais</p>
            <div className="footer-social-links">
              <a
                href={contacts.instagramUrl}
                className="footer-social-link"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram SEEDS"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" stroke="currentColor" stroke-width="1.8"/>
                  <circle cx="12" cy="12" r="4.5" stroke="currentColor" stroke-width="1.8"/>
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor"/>
                </svg>
                {contacts.instagram}
              </a>
              {/* TODO: adicionar LinkedIn/GitHub da Seeds quando existirem os perfis oficiais */}
            </div>
          </div>
        </div>

        {/* Barra inferior */}
        <div className="footer-bottom-bar">
          <span className="footer-copy">
            © {new Date().getFullYear()} SEEDS Tecnologia — Empresa Júnior dos Cursos de TI da Universidade Ceuma. Todos os direitos reservados.
          </span>
          {/* TODO: mostrar o CNPJ real da Seeds aqui quando for confirmado */}
          <span className="footer-credits">Software House do Oxygeni Hub</span>
        </div>
      </div>
    </footer>
  );
}
