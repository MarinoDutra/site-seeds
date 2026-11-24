/**
 * WhatWeDo — Seção 3 (Serviços) — Bloco Preto Sólido
 * Estrutura original de cards com as 3 frentes + Timeline de 5 fases
 */
import React from 'react';

const ETAPAS = [
  { num: '01', titulo: 'Primeiro Papo', desc: 'Entendemos seu desafio e objetivos.' },
  { num: '02', titulo: 'Proposta & Escopo', desc: 'Definição transparente de entregas e prazos.' },
  { num: '03', titulo: 'Desenvolvimento Ágil', desc: 'Construção com qualidade e validações contínuas.' },
  { num: '04', titulo: 'Testes & Homologação', desc: 'Garantia de estabilidade e segurança.' },
  { num: '05', titulo: 'Entrega & Suporte', desc: 'Deploy oficial com treinamento e acompanhamento.' },
];

export default function WhatWeDo() {
  return (
    <section className="section-services slide-dark" id="servicos">
      <div className="container services-container">
        <header className="section-header js-services-header">
          <div className="section-index-tag">
            <span className="section-num">02</span>
            <span className="section-category">Serviços &amp; Soluções</span>
          </div>
          <h2 className="section-title js-services-title">
            Engenharia digital com precisão artesanal.
          </h2>
          <p className="section-lead js-services-lead">
            Desenvolvemos soluções sólidas e escaláveis, desenhadas especificamente para resolver os gargalos reais do seu negócio.
          </p>
        </header>

        {/* Grid de Serviços */}
        <div className="services-grid mb-5">
          {/* Card 1: Aplicações Web */}
          <article className="service-card js-service-card">
            <div className="service-card-top">
              <span className="service-index">02.1</span>
              <div className="service-pill">Front &amp; Back</div>
            </div>
            <h3 className="service-name">Aplicações Web</h3>
            <p className="service-description">
              Desenvolvimento de plataformas web ultra-rápidas, interfaces responsivas de alto contraste e arquiteturas resilientes focadas em experiência do usuário e conversão.
            </p>
            <div className="service-features">
              <div className="feature-item">
                <span className="feature-bullet">•</span>
                <span>Portais corporativos e Dashboards</span>
              </div>
              <div className="feature-item">
                <span className="feature-bullet">•</span>
                <span>Single Page Applications (SPA)</span>
              </div>
              <div className="feature-item">
                <span className="feature-bullet">•</span>
                <span>Design System &amp; Acessibilidade Web</span>
              </div>
            </div>
            <div className="service-footer">
              <span className="service-techs">HTML5 • CSS Moderno • JS ES6+ • React • REST</span>
            </div>
          </article>

          {/* Card 2: Automações & IA */}
          <article className="service-card highlight-card js-service-card">
            <div className="service-card-top">
              <span className="service-index">02.2</span>
              <div className="service-pill special">Foco em n8n</div>
            </div>
            <h3 className="service-name">Automações &amp; IA</h3>
            <p className="service-description">
              Elimine tarefas manuais repetitivas e conecte seus sistemas através de pipelines automatizados no n8n potencializados com agentes inteligentes e modelos de linguagem.
            </p>
            <div className="service-features">
              <div className="feature-item">
                <span className="feature-bullet">•</span>
                <span>Workflows inteligentes com n8n self-hosted</span>
              </div>
              <div className="feature-item">
                <span className="feature-bullet">•</span>
                <span>Integração de LLMs e assistentes operacionais</span>
              </div>
              <div className="feature-item">
                <span className="feature-bullet">•</span>
                <span>Sincronização de bancos de dados e CRMs</span>
              </div>
            </div>
            <div className="service-footer">
              <span className="service-techs">n8n • Webhooks • LLM APIs • Automações</span>
            </div>
          </article>

          {/* Card 3: Soluções Customizadas */}
          <article className="service-card js-service-card">
            <div className="service-card-top">
              <span className="service-index">02.3</span>
              <div className="service-pill">Engenharia Sob Medida</div>
            </div>
            <h3 className="service-name">Soluções Customizadas</h3>
            <p className="service-description">
              Consultoria técnica e desenvolvimento de softwares customizados para demandas específicas de engenharia, negócios e automação de rotinas complexas.
            </p>
            <div className="service-features">
              <div className="feature-item">
                <span className="feature-bullet">•</span>
                <span>Engenharia de dados e relatórios automatizados</span>
              </div>
              <div className="feature-item">
                <span className="feature-bullet">•</span>
                <span>Arquitetura de microsserviços sob medida</span>
              </div>
              <div className="feature-item">
                <span className="feature-bullet">•</span>
                <span>Hackathons, workshops e capacitação tech</span>
              </div>
            </div>
            <div className="service-footer">
              <span className="service-techs">Node.js • Python • Spring Boot • MySQL</span>
            </div>
          </article>
        </div>

        {/* Processo em 5 Etapas (Linha do Tempo Minimalista) */}
        <div
          className="pt-5 mt-5"
          style={{ borderTop: '1px solid var(--dark-border)' }}
        >
          <div className="mb-4">
            <span
              style={{
                fontSize: '0.75rem',
                fontWeight: 700,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: 'var(--color-seeds-orange)',
              }}
            >
              Metodologia de Entrega
            </span>
            <h3 style={{ fontSize: '1.45rem', fontWeight: 800, color: 'var(--dark-text)', marginTop: '0.35rem' }}>
              Nosso processo em 5 etapas
            </h3>
          </div>

          <div className="row g-4 pt-2">
            {ETAPAS.map((et) => (
              <div key={et.num} className="col-12 col-md">
                <div style={{ borderLeft: '2px solid var(--color-seeds-teal)', paddingLeft: '1rem' }}>
                  <span
                    style={{
                      fontFamily: 'monospace',
                      fontSize: '1rem',
                      fontWeight: 800,
                      color: 'var(--color-seeds-orange)',
                    }}
                  >
                    {et.num}
                  </span>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: 700, marginTop: '0.35rem', marginBottom: '0.2rem' }}>
                    {et.titulo}
                  </h4>
                  <p style={{ fontSize: '0.8rem', color: 'var(--dark-text-muted)', lineHeight: 1.4 }}>
                    {et.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
