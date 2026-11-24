/**
 * JoinUs — Seção "Faça Parte" na Página Inicial
 * Slide-Light com apresentação do processo seletivo e botão de ação
 * que leva diretamente para a página dedicada do formulário (/faca-parte).
 */
import React from 'react';
import { Link } from 'react-router-dom';
import contacts from '../config/contacts';

export default function JoinUs() {
  return (
    <section className="section-contact slide-light" id="faca-parte">
      <div className="container contact-container">
        <header className="section-header">
          <div className="section-index-tag">
            <span className="section-num">06</span>
            <span className="section-category">Processo Seletivo • Faça Parte</span>
          </div>
          <h2 className="section-title">Plante seu futuro na Seeds Tecnologia.</h2>
          <p className="section-lead">
            Exclusivo para estudantes dos cursos de tecnologia da Universidade Ceuma. Aprenda na prática, conecte-se com o mercado e construa soluções reais antes de se formar.
          </p>
        </header>

        <div className="contact-layout">
          {/* Informações da EJ */}
          <div className="contact-info">
            <div className="contact-block">
              <span className="info-label">Quem pode participar?</span>
              <p className="info-text">
                Alunos matriculados em <strong>Engenharia de Computação, Engenharia de Software, ADS e Sistemas de Informação</strong> do Ceuma.
              </p>
            </div>

            <div className="contact-block">
              <span className="info-label">O que você ganha na Seeds?</span>
              <p className="info-text">
                Vivência em desenvolvimento ágil, portfólio real com clientes do mercado, tecnologias modernas (Web, Automações &amp; IA) e software house do Oxygeni Hub.
              </p>
            </div>

            <div className="contact-note">
              <span className="note-badge">Gestão 2026–2027</span>
              <p className="note-desc">
                As vagas abrangem desenvolvimento de software, automações, design, marketing e liderança de projetos.
              </p>
            </div>
          </div>

          {/* Card de Ação — Leva para a Página Dedicada do Formulário */}
          <div
            className="contact-form-wrapper"
            style={{
              backgroundColor: '#ffffff',
              border: '1.5px solid var(--light-border)',
              borderRadius: '12px',
              padding: '2.5rem 2rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              boxShadow: '0 8px 30px rgba(0,0,0,0.04)',
            }}
          >
            <div style={{ marginBottom: '1.75rem' }}>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: 'var(--color-seeds-orange)',
                  backgroundColor: 'rgba(255, 91, 4, 0.1)',
                  padding: '0.35rem 0.75rem',
                  borderRadius: '999px',
                  marginBottom: '1rem',
                }}
              >
                ✦ Inscrições Abertas
              </span>
              <h3
                style={{
                  fontSize: '1.5rem',
                  fontWeight: 800,
                  letterSpacing: '-0.02em',
                  color: 'var(--light-text)',
                  marginBottom: '0.75rem',
                }}
              >
                Pronto para dar o próximo passo na sua carreira?
              </h3>
              <p
                style={{
                  fontSize: '0.92rem',
                  color: 'var(--light-text-muted)',
                  lineHeight: 1.6,
                }}
              >
                O formulário oficial de candidatura foi movido para uma página exclusiva com suporte a anexo de currículo (PDF/DOCX) e seleção detalhada do seu curso.
              </p>
            </div>

            {/* O BOTÃO QUE LEVA PARA A OUTRA PÁGINA */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Link
                to="/faca-parte"
                className="btn btn-primary"
                style={{
                  padding: '1rem 1.75rem',
                  fontSize: '1rem',
                  fontWeight: 700,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.65rem',
                  textDecoration: 'none',
                }}
              >
                <span>Acessar Formulário de Inscrição</span>
                <svg className="btn-arrow" width="18" height="18" viewBox="0 0 16 16" fill="none">
                  <path d="M3.33334 8H12.6667M12.6667 8L8.66668 4M12.6667 8L8.66668 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>

              <p style={{ fontSize: '0.78rem', color: 'var(--light-text-subtle)', textAlign: 'center', margin: 0 }}>
                Leva apenas 2 minutos • Anexo de currículo opcional
              </p>
            </div>

            {/* Canal Alternativo via WhatsApp */}
            <div
              style={{
                marginTop: '1.75rem',
                paddingTop: '1.5rem',
                borderTop: '1px solid var(--light-border)',
                fontSize: '0.82rem',
                color: 'var(--light-text-muted)',
              }}
            >
              Prefere tirar dúvidas antes?{' '}
              <a
                href={contacts.whatsappUrl('Olá! Gostaria de saber mais sobre o processo seletivo da Seeds.')}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'var(--color-seeds-orange)', fontWeight: 600, textDecoration: 'underline' }}
              >
                Fale conosco pelo {contacts.canal} →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
