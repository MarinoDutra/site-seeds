/**
 * AboutUs — Seção Quem Somos (fundo roxo escuro em degradê, igual ao Portfólio — estilos em style.css, seção #quem-somos)
 * Apresentação institucional da Seeds e foto da equipe
 */
import React from 'react';
import SmartImage from '../components/SmartImage';

const CURSOS = [
  'Engenharia de Computação',
  'Engenharia de Software',
  'Análise e Desenvolvimento de Sistemas',
  'Sistemas de Informação',
];

export default function AboutUs() {
  return (
    <section className="section-team-slide slide-dark" id="quem-somos">
      <div className="container team-unified-container">
        <header className="team-unified-header">
          <div className="section-index-tag">
            <span className="section-num">01</span>
            <span className="section-category">Quem Somos</span>
          </div>
          <h2 className="section-title">
            A software house do Oxygeni Hub na Universidade Ceuma.
          </h2>
          <p className="section-lead">
            A Seeds Tecnologia é a software house formada por estudantes dos 4 cursos de computação e tecnologia da Universidade Ceuma, entregando soluções reais com responsabilidade profissional.
          </p>
        </header>

        <div className="row align-items-center g-5">
          <div className="col-lg-6">
            <div className="pe-lg-4" style={{ color: 'var(--light-text)' }}>
              <p style={{ fontSize: '1.05rem', lineHeight: 1.7, marginBottom: '1.25rem', opacity: 0.9 }}>
                Acreditamos que cada projeto é uma semente: com o cultivo certo, ele se torna algo que transforma negócios e impulsiona carreiras.
              </p>
              <p style={{ fontSize: '0.95rem', lineHeight: 1.6, color: 'var(--light-text-muted)', marginBottom: '1.75rem' }}>
                Desenvolvemos produtos digitais, integrações e automações de ponta a ponta, conectando o conhecimento universitário às demandas reais do mercado corporativo.
              </p>

              <div className="d-flex flex-wrap gap-2 pt-2">
                {CURSOS.map((curso) => (
                  <span
                    key={curso}
                    style={{
                      border: '1px solid var(--light-border)',
                      padding: '0.4rem 0.85rem',
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      borderRadius: '2px',
                      backgroundColor: 'var(--light-surface)',
                      color: 'var(--light-text)',
                    }}
                  >
                    {curso}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="col-lg-6">
            <div
              style={{
                boxShadow: '0 12px 36px rgba(0,0,0,0.35)',
                overflow: 'hidden',
                border: '1px solid var(--light-border)',
              }}
            >
              <SmartImage
                slotId="equipe-completa"
                className="w-100 h-auto"
                containerClassName="w-100"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
