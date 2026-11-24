/**
 * Contact — Seção 4 (Contato Comercial)
 * Estrutura original do template fornecido pela amiga
 */
import React, { useState } from 'react';
import contacts from '../config/contacts';

export default function Contact() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [servico, setServico] = useState('');
  const [mensagem, setMensagem] = useState('');
  const [enviado, setEnviado] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!nome.trim() || !email.trim()) return;

    // Redireciona para o WhatsApp com a mensagem formatada ou dispara feedback
    const textoMsg = `Olá! Meu nome é ${nome} (${email}). Tenho interesse no serviço: ${servico || 'Geral'}. Detalhes: ${mensagem}`;
    const url = contacts.whatsappUrl(textoMsg);
    window.open(url, '_blank', 'noopener,noreferrer');

    setEnviado(true);
    setTimeout(() => setEnviado(false), 6000);
  };

  return (
    <section className="section-contact slide-light" id="contato" style={{ borderTop: '1px solid var(--light-border)' }}>
      <div className="container contact-container">
        <header className="section-header">
          <div className="section-index-tag">
            <span className="section-num">07</span>
            <span className="section-category">Contato &amp; Orçamentos</span>
          </div>
          <h2 className="section-title">Pronto para dar o próximo passo?</h2>
          <p className="section-lead">
            Conte-nos sobre o seu desafio. Nossa equipe técnica analisará a sua demanda e retornará o contato.
          </p>
        </header>

        <div className="contact-layout">
          {/* Informações */}
          <div className="contact-info">
            <div className="contact-block">
              <span className="info-label">
                {contacts.whatsappDisponivel ? 'WhatsApp Comercial (Beatriz)' : 'Contato Comercial'}
              </span>
              <a
                href={contacts.whatsappUrl('Olá! Vim pelo site da Seeds e gostaria de um orçamento.')}
                target="_blank"
                rel="noopener noreferrer"
                className="info-link"
              >
                Falar no {contacts.canal} →
              </a>
            </div>

            {contacts.email && (
              <div className="contact-block">
                <span className="info-label">E-mail Direto</span>
                <a href={`mailto:${contacts.email}`} className="info-link">
                  {contacts.email}
                </a>
              </div>
            )}

            <div className="contact-block">
              <span className="info-label">Sede &amp; Atendimento</span>
              <p className="info-text">Oxygeni Hub — Universidade Ceuma</p>
              <p className="info-text">São Luís — MA, Brasil</p>
            </div>

            <div className="contact-note">
              <span className="note-badge">100% Universitário &amp; Profissional</span>
              <p className="note-desc">
                Como Empresa Júnior, entregamos valor com custos operacionais competitivos e supervisão técnica qualificada.
              </p>
            </div>
          </div>

          {/* Formulário */}
          <div className="contact-form-wrapper">
            <form onSubmit={handleSubmit} className="contact-form" noValidate>
              <div className="form-group">
                <label htmlFor="ct-name" className="form-label">Seu Nome Completo *</label>
                <input
                  type="text"
                  id="ct-name"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  className="form-input"
                  placeholder="Ex: Roberto Silva"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="ct-email" className="form-label">Seu E-mail Corporativo ou Pessoal *</label>
                <input
                  type="email"
                  id="ct-email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="form-input"
                  placeholder="Ex: roberto@empresa.com"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="ct-service" className="form-label">Serviço de Maior Interesse</label>
                <select
                  id="ct-service"
                  value={servico}
                  onChange={(e) => setServico(e.target.value)}
                  className="form-input form-select"
                >
                  <option value="" disabled>Selecione uma área de foco...</option>
                  <option value="web">Aplicações Web &amp; Portais</option>
                  <option value="automations">Automações &amp; IA (n8n)</option>
                  <option value="custom">Soluções Customizadas &amp; Engenharia</option>
                  <option value="other">Outro / Consultoria Geral</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="ct-message" className="form-label">Descrição do Projeto ou Demanda *</label>
                <textarea
                  id="ct-message"
                  rows={4}
                  value={mensagem}
                  onChange={(e) => setMensagem(e.target.value)}
                  className="form-input form-textarea"
                  placeholder="Descreva brevemente seus objetivos, prazos ou ferramentas..."
                  required
                />
              </div>

              <div className="form-actions">
                <button type="submit" className="btn btn-primary btn-submit">
                  <span className="btn-text">Enviar Mensagem pelo {contacts.canal}</span>
                  <svg className="btn-arrow" width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M3.33334 8H12.6667M12.6667 8L8.66668 4M12.6667 8L8.66668 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>

              {enviado && (
                <div className="form-toast is-active" role="alert">
                  <div className="toast-content">
                    <span className="toast-check">✓</span>
                    <div>
                      <strong>Mensagem direcionada com sucesso!</strong>
                      <p>Nossa equipe entrará em contato em breve.</p>
                    </div>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
