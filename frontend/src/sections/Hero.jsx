/**
 * Hero — Seção 1 (Bloco Preto Sólido, Inspiração Davide Cattaneo)
 * Código visual original fornecido pela amiga
 */
import React from 'react';
import contacts from '../config/contacts';
import { rolarPara } from '../utils/rolar';

export default function Hero() {
  const scrollPara = (id) => {
    rolarPara(id);
  };

  return (
    <section className="section-hero slide-dark" id="hero">
      <div className="container hero-container">
        <div className="hero-label js-hero-label">
          <span className="label-tag">EMPRESA JÚNIOR DE ENGENHARIA &amp; TECNOLOGIA</span>
          <span className="label-sep">/</span>
          <span className="label-year">EST. 2026</span>
        </div>

        <h1 className="hero-title js-hero-title">
          Onde você planta o seu futuro tecnológico<span className="accent-dot">.</span>
        </h1>

        <p className="hero-subtitle js-hero-subtitle">
          Empresa Júnior dos cursos de tecnologia da Universidade Ceuma e software house do Oxygeni Hub. Unimos computação, automações e engenharia de software para transformar desafios reais em inovação.
        </p>

        <div className="hero-actions js-hero-actions">
          <a
            href={contacts.whatsappUrl('Olá! Vim pelo site da Seeds e gostaria de iniciar um projeto.')}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            <span>Iniciar Projeto</span>
            <svg
              className="btn-arrow"
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M3.33334 8H12.6667M12.6667 8L8.66668 4M12.6667 8L8.66668 12"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
          <button
            onClick={() => scrollPara('servicos')}
            className="btn btn-ghost"
          >
            <span>Explorar Serviços</span>
          </button>
        </div>

        {/* Metrics / Minimal Grid Bar */}
        <div className="hero-meta-grid js-hero-meta">
          <div className="meta-item">
            <span className="meta-val">100%</span>
            <span className="meta-desc">Projetos autorais focados em performance nativa</span>
          </div>
          <div className="meta-item">
            <span className="meta-val">n8n + IA</span>
            <span className="meta-desc">Workflows automatizados e inteligência aplicada</span>
          </div>
          <div className="meta-item">
            <span className="meta-val">4 Cursos</span>
            <span className="meta-desc">Eng. Computação, Eng. Software, ADS e Sistemas Ceuma</span>
          </div>
        </div>

        {/* Minimal Scroll Indicator */}
        <div
          className="hero-scroll-cue js-hero-scroll"
          aria-hidden="true"
          onClick={() => scrollPara('quem-somos')}
          style={{ cursor: 'pointer' }}
        >
          <div className="cue-bar" />
          <span className="cue-text">ROLE PARA EXPLORAR</span>
        </div>
      </div>
    </section>
  );
}
