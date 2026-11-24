/**
 * InscricaoPage.jsx — Página dedicada ao Formulário de Inscrição (Processo Seletivo).
 *
 * Página separada acessível via rota /faca-parte ou /inscricao,
 * com botão de retorno para a página inicial, visual limpo,
 * formulário com upload de currículo (PDF/DOCX) e conformidade LGPD.
 */
import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { enviarInteresse, apiConfigurada } from '../services/api';
import contacts from '../config/contacts';
import logoHorizontal from '../assets/logoHorizontal.png';

const CURSOS = [
  'Engenharia de Computação',
  'Engenharia de Software',
  'Análise e Desenvolvimento de Sistemas',
  'Sistemas de Informação',
];

const EXTENSOES_PERMITIDAS = ['.pdf', '.doc', '.docx'];
const TAMANHO_MAXIMO_BYTES = 10 * 1024 * 1024; // 10 MB

const FORM_INICIAL = {
  nome: '',
  email: '',
  whatsapp: '',
  curso: '',
  mensagem: '',
  consentimento: false,
};

export default function InscricaoPage() {
  const [form, setForm] = useState({ ...FORM_INICIAL });
  const [curriculo, setCurriculo] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [erros, setErros] = useState({});
  const [status, setStatus] = useState('idle');
  const [erroApi, setErroApi] = useState('');

  const fileInputRef = useRef(null);

  // Garante que a página abra no topo
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'Inscrição | SEEDS Tecnologia — Universidade Ceuma';
  }, []);

  const handleChange = (campo, valor) => {
    setForm((prev) => ({ ...prev, [campo]: valor }));
    if (erros[campo]) {
      setErros((prev) => ({ ...prev, [campo]: '' }));
    }
  };

  /** Formata tamanho de arquivo em KB ou MB */
  const formatarTamanho = (bytes) => {
    if (!bytes && bytes !== 0) return '';
    if (bytes < 1024 * 1024) {
      return `${Math.round(bytes / 1024)} KB`;
    }
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  /** Valida e aplica o arquivo selecionado */
  const validarEAtribuirArquivo = (file) => {
    if (!file) return;

    const nome = file.name.toLowerCase();
    const extensaoValida = EXTENSOES_PERMITIDAS.some((ext) => nome.endsWith(ext));

    if (!extensaoValida) {
      setErros((prev) => ({
        ...prev,
        curriculo: 'Formato inválido. Por favor, envie um arquivo em PDF, DOC ou DOCX.',
      }));
      return;
    }

    if (file.size > TAMANHO_MAXIMO_BYTES) {
      setErros((prev) => ({
        ...prev,
        curriculo: 'Arquivo muito grande. O tamanho máximo permitido é de 10 MB.',
      }));
      return;
    }

    setErros((prev) => ({ ...prev, curriculo: '' }));
    setCurriculo(file);
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) validarEAtribuirArquivo(file);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) validarEAtribuirArquivo(file);
  };

  const handleRemoverArquivo = (e) => {
    e.stopPropagation();
    setCurriculo(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    setErros((prev) => ({ ...prev, curriculo: '' }));
  };

  const validar = () => {
    const novosErros = {};
    if (!form.nome.trim()) novosErros.nome = 'Por favor, insira o seu nome.';
    else if (form.nome.trim().length < 3) novosErros.nome = 'Mínimo de 3 caracteres.';

    if (!form.email.trim()) novosErros.email = 'Por favor, insira um e-mail válido.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) novosErros.email = 'E-mail com formato inválido.';

    if (form.whatsapp.trim()) {
      const digitos = form.whatsapp.replace(/\D/g, '');
      if (digitos.length < 10 || digitos.length > 11) novosErros.whatsapp = 'Insira DDD + número (10 ou 11 dígitos).';
    }

    if (!form.curso) novosErros.curso = 'Selecione o seu curso no Ceuma.';
    if (!form.consentimento) novosErros.consentimento = 'É necessário concordar com os termos da LGPD.';

    return novosErros;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validacao = validar();
    if (Object.keys(validacao).length > 0) {
      setErros(validacao);
      return;
    }

    setStatus('enviando');
    setErroApi('');

    try {
      if (curriculo) {
        const formData = new FormData();
        formData.append('nome', form.nome.trim());
        formData.append('email', form.email.trim());
        if (form.whatsapp.trim()) {
          formData.append('whatsapp', form.whatsapp.replace(/\D/g, ''));
        }
        formData.append('curso', form.curso);
        if (form.mensagem.trim()) {
          formData.append('mensagem', form.mensagem.trim());
        }
        formData.append('consentimento', form.consentimento);
        formData.append('curriculo', curriculo);

        await enviarInteresse(formData);
      } else {
        await enviarInteresse({
          nome: form.nome.trim(),
          email: form.email.trim(),
          whatsapp: form.whatsapp.replace(/\D/g, '') || null,
          curso: form.curso,
          mensagem: form.mensagem.trim() || null,
          consentimento: form.consentimento,
        });
      }

      setStatus('sucesso');
      setForm({ ...FORM_INICIAL });
      setCurriculo(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
      setErros({});
    } catch (erro) {
      setStatus('erro');
      setErroApi(erro.message || 'Erro ao enviar. Tente novamente.');
    }
  };

  return (
    <div className="min-h-screen bg-[#16232B] text-white font-fontSwitzer flex flex-col justify-between">
      {/* Barra de Navegação Superior da Página */}
      <nav className="border-b border-white/10 bg-[#121c22]/90 backdrop-blur-md sticky top-0 z-30">
        <div className="container py-4 flex items-center justify-between">
          <Link to="/" className="d-inline-flex align-items-center gap-2" aria-label="Voltar para a página inicial da SEEDS">
            <img src="/simboloVerde.png" alt="Logo SEEDS" style={{ height: '28px', width: 'auto' }} />
            <span style={{ fontFamily: 'Satoshi, sans-serif', fontWeight: 900, letterSpacing: '-0.02em', fontSize: '1.25rem', color: '#fff' }}>
              SEEDS<span style={{ color: 'var(--color-seeds-orange)' }}>.</span>
            </span>
          </Link>

          {/* Botão de Retorno */}
          <Link
            to="/"
            className="btn btn-ghost"
            style={{
              padding: '0.5rem 1rem',
              fontSize: '0.85rem',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              borderRadius: '999px',
            }}
          >
            <span>←</span>
            <span>Voltar ao Início</span>
          </Link>
        </div>
      </nav>

      {/* Conteúdo Principal — Bloco Claro Unificado para o Formulário */}
      <main className="flex-1 slide-light py-12" style={{ backgroundColor: 'var(--light-bg)', color: 'var(--light-text)' }}>
        <div className="container contact-container">
          {/* Header da Página */}
          <header className="section-header" style={{ marginBottom: '2.5rem' }}>
            <div className="section-index-tag">
              <span className="section-num">06</span>
              <span className="section-category">Processo Seletivo • Inscrição Online</span>
            </div>
            <h1 className="section-title" style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)' }}>
              Plante o seu futuro na Seeds Tecnologia<span className="accent-dot">.</span>
            </h1>
            <p className="section-lead" style={{ maxWidth: '720px' }}>
              Exclusivo para estudantes dos cursos de tecnologia da Universidade Ceuma. Preencha seus dados abaixo e anexe seu currículo para participar das próximas dinâmicas e entrevistas.
            </p>
          </header>

          <div className="contact-layout">
            {/* Coluna Esquerda: Informações Institucionais */}
            <div className="contact-info">
              <div className="contact-block">
                <span className="info-label">Quem pode se inscrever?</span>
                <p className="info-text">
                  Alunos regularmente matriculados em <strong>Engenharia de Computação, Engenharia de Software, ADS ou Sistemas de Informação</strong> na Universidade Ceuma.
                </p>
              </div>

              <div className="contact-block">
                <span className="info-label">O que você vai viver na EJ?</span>
                <p className="info-text">
                  Experiência prática em desenvolvimento ágil, tecnologias de ponta (Web, Automações com n8n, Cloud), projetos reais para empresas parceiras e networking com o Oxygeni Hub.
                </p>
              </div>

              <div className="contact-block">
                <span className="info-label">Como funciona a seleção?</span>
                <p className="info-text">
                  1. Inscrição e triagem curricular<br />
                  2. Dinâmica de grupo e alinhamento cultural<br />
                  3. Entrevista individual com a diretoria<br />
                  4. Onboarding e início dos projetos
                </p>
              </div>

              <div className="contact-note">
                <span className="note-badge">Dúvidas sobre o processo?</span>
                <p className="note-desc">
                  Fale com a nossa equipe diretamente pelo{' '}
                  <a
                    href={contacts.whatsappUrl('Olá! Gostaria de tirar dúvidas sobre o processo seletivo da Seeds.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: 'var(--color-seeds-orange)', fontWeight: 600, textDecoration: 'underline' }}
                  >
                    WhatsApp oficial: {contacts.whatsappExibicao}
                  </a>.
                </p>
              </div>
            </div>

            {/* Coluna Direita: O Formulário de Inscrição */}
            <div className="contact-form-wrapper">
              {!apiConfigurada() && (
                <div
                  style={{
                    backgroundColor: 'rgba(255, 91, 4, 0.08)',
                    border: '1px solid rgba(255, 91, 4, 0.25)',
                    borderRadius: '8px',
                    padding: '0.85rem 1rem',
                    marginBottom: '1.25rem',
                    fontSize: '0.85rem',
                    color: 'var(--light-text)',
                  }}
                >
                  <strong>Inscrições abertas em breve!</strong> Você já pode preencher os campos abaixo para registrar seu interesse antecipado ou falar pelo{' '}
                  <a
                    href={contacts.whatsappUrl('Olá! Gostaria de me inscrever no processo seletivo da Seeds.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: 'var(--color-seeds-orange)', textDecoration: 'underline', fontWeight: 600 }}
                  >
                    {contacts.canal}
                  </a>.
                </div>
              )}

              <form onSubmit={handleSubmit} className="contact-form" noValidate>
                {/* Nome Completo */}
                <div className={`form-group ${erros.nome ? 'has-error' : ''}`}>
                  <label htmlFor="join-nome" className="form-label">Seu Nome Completo *</label>
                  <input
                    type="text"
                    id="join-nome"
                    value={form.nome}
                    onChange={(e) => handleChange('nome', e.target.value)}
                    className="form-input"
                    placeholder="Ex: Gabriel Silva"
                  />
                  <span className="form-error">{erros.nome}</span>
                </div>

                {/* E-mail */}
                <div className={`form-group ${erros.email ? 'has-error' : ''}`}>
                  <label htmlFor="join-email" className="form-label">Seu E-mail (Institucional ou Pessoal) *</label>
                  <input
                    type="email"
                    id="join-email"
                    value={form.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    className="form-input"
                    placeholder="Ex: gabriel@ceuma.com.br"
                  />
                  <span className="form-error">{erros.email}</span>
                </div>

                {/* WhatsApp */}
                <div className={`form-group ${erros.whatsapp ? 'has-error' : ''}`}>
                  <label htmlFor="join-whatsapp" className="form-label">WhatsApp (DDD + Número)</label>
                  <input
                    type="tel"
                    id="join-whatsapp"
                    value={form.whatsapp}
                    onChange={(e) => handleChange('whatsapp', e.target.value)}
                    className="form-input"
                    placeholder="(98) 99999-9999"
                  />
                  <span className="form-error">{erros.whatsapp}</span>
                </div>

                {/* Curso */}
                <div className={`form-group ${erros.curso ? 'has-error' : ''}`}>
                  <label htmlFor="join-curso" className="form-label">Seu Curso na Universidade Ceuma *</label>
                  <select
                    id="join-curso"
                    value={form.curso}
                    onChange={(e) => handleChange('curso', e.target.value)}
                    className="form-input form-select"
                  >
                    <option value="" disabled>Selecione seu curso...</option>
                    {CURSOS.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                  <span className="form-error">{erros.curso}</span>
                </div>

                {/* Upload de Currículo */}
                <div className={`form-group ${erros.curriculo ? 'has-error' : ''}`}>
                  <label className="form-label d-flex justify-content-between align-items-center">
                    <span>Currículo (opcional)</span>
                    <span style={{ fontSize: '0.72rem', color: 'var(--light-text-subtle)', fontWeight: 400 }}>
                      PDF, DOC ou DOCX (máx. 10MB)
                    </span>
                  </label>

                  <input
                    ref={fileInputRef}
                    type="file"
                    id="join-curriculo"
                    accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                    onChange={handleFileChange}
                    style={{ display: 'none' }}
                  />

                  {!curriculo ? (
                    <div
                      onClick={() => fileInputRef.current?.click()}
                      onDragOver={handleDragOver}
                      onDragLeave={handleDragLeave}
                      onDrop={handleDrop}
                      style={{
                        border: `1.5px dashed ${isDragging ? 'var(--color-seeds-orange)' : 'var(--light-border)'}`,
                        backgroundColor: isDragging ? 'rgba(255, 91, 4, 0.05)' : '#f8f9fa',
                        borderRadius: '8px',
                        padding: '1.25rem 1rem',
                        textAlign: 'center',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                      }}
                      role="button"
                      tabIndex={0}
                      aria-label="Anexar currículo em PDF ou DOCX"
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          fileInputRef.current?.click();
                        }
                      }}
                    >
                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.35rem' }}>
                        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ color: 'var(--color-seeds-teal)' }}>
                          <path d="M14 2H6C5.46957 2 4.96086 2.21071 4.58579 2.58579C4.21071 2.96086 4 3.46957 4 4V20C4 20.5304 4.21071 21.0391 4.58579 21.4142C4.96086 21.7893 5.46957 22 6 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V8L14 2Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                          <path d="M14 2V8H20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                          <path d="M12 18V12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                          <path d="M9 15L12 12L15 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                        <p style={{ margin: 0, fontSize: '0.85rem', fontWeight: 600, color: 'var(--light-text)' }}>
                          Clique para anexar ou arraste seu currículo aqui
                        </p>
                        <span style={{ fontSize: '0.72rem', color: 'var(--light-text-muted)' }}>
                          Formatos aceitos: PDF, DOCX ou DOC (até 10 MB)
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        backgroundColor: '#f1f5f9',
                        border: '1.5px solid var(--color-seeds-teal)',
                        borderRadius: '8px',
                        padding: '0.75rem 1rem',
                        gap: '0.75rem',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', overflow: 'hidden' }}>
                        <span style={{ fontSize: '1.35rem' }}>📄</span>
                        <div style={{ minWidth: 0 }}>
                          <p
                            style={{
                              margin: 0,
                              fontSize: '0.85rem',
                              fontWeight: 600,
                              color: 'var(--light-text)',
                              whiteSpace: 'nowrap',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                            }}
                          >
                            {curriculo.name}
                          </p>
                          <span style={{ fontSize: '0.72rem', color: 'var(--light-text-muted)' }}>
                            {formatarTamanho(curriculo.size)} • Pronto para envio
                          </span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={handleRemoverArquivo}
                        style={{
                          background: 'transparent',
                          border: 'none',
                          color: '#ef4444',
                          cursor: 'pointer',
                          fontSize: '0.8rem',
                          fontWeight: 600,
                          padding: '0.35rem 0.6rem',
                          borderRadius: '4px',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.25rem',
                          transition: 'background 0.2s',
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#fee2e2')}
                        onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
                        aria-label="Remover arquivo anexado"
                        title="Remover arquivo"
                      >
                        <span>✕</span>
                        <span>Remover</span>
                      </button>
                    </div>
                  )}
                  {erros.curriculo && <span className="form-error">{erros.curriculo}</span>}
                </div>

                {/* Motivação */}
                <div className="form-group">
                  <label htmlFor="join-mensagem" className="form-label">Por que você quer entrar na Seeds? (opcional)</label>
                  <textarea
                    id="join-mensagem"
                    rows={3}
                    value={form.mensagem}
                    onChange={(e) => handleChange('mensagem', e.target.value)}
                    className="form-input form-textarea"
                    placeholder="Conte brevemente sobre seus objetivos, linguagens de interesse ou motivação..."
                  />
                </div>

                {/* Consentimento LGPD */}
                <div className={`form-group ${erros.consentimento ? 'has-error' : ''}`}>
                  <label className="d-flex align-items-start gap-2" style={{ cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      checked={form.consentimento}
                      onChange={(e) => handleChange('consentimento', e.target.checked)}
                      style={{ marginTop: '0.25rem', accentColor: 'var(--color-seeds-orange)' }}
                    />
                    <span style={{ fontSize: '0.78rem', color: 'var(--light-text-muted)', lineHeight: 1.4 }}>
                      Concordo com o tratamento dos meus dados pessoais para fins exclusivos de processo seletivo da Seeds Tecnologia, de acordo com a LGPD.
                    </span>
                  </label>
                  <span className="form-error">{erros.consentimento}</span>
                </div>

                {/* Ações */}
                <div className="form-actions">
                  <button
                    type="submit"
                    disabled={status === 'enviando'}
                    className="btn btn-primary btn-submit"
                  >
                    <span className="btn-text">
                      {status === 'enviando' ? 'Enviando Candidatura...' : 'Enviar Inscrição'}
                    </span>
                    <svg className="btn-arrow" width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M3.33334 8H12.6667M12.6667 8L8.66668 4M12.6667 8L8.66668 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                </div>

                {/* Toast de Sucesso */}
                <div className={`form-toast ${status === 'sucesso' ? 'is-active' : ''}`} role="alert">
                  <div className="toast-content">
                    <span className="toast-check">✓</span>
                    <div>
                      <strong>Inscrição enviada com sucesso!</strong>
                      <p>Recebemos seus dados e entraremos em contato via WhatsApp/e-mail para os próximos passos.</p>
                    </div>
                  </div>
                </div>

                {/* Erro */}
                {status === 'erro' && (
                  <div style={{ color: '#dc2626', fontSize: '0.82rem', marginTop: '0.5rem' }}>
                    {erroApi}{' '}
                    <a
                      href={contacts.whatsappUrl('Olá! Gostaria de me inscrever na Seeds.')}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: 'var(--color-seeds-orange)', textDecoration: 'underline' }}
                    >
                      Falar pelo {contacts.canal} →
                    </a>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </main>

      {/* Rodapé Simples da Página de Inscrição */}
      <footer className="border-t border-white/10 bg-[#121c22] py-8 text-center text-xs text-white/50 font-mono">
        <div className="container flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} SEEDS Tecnologia — Universidade Ceuma &amp; Oxygeni Hub.</p>
          <Link to="/" className="text-seeds-orange hover:underline">
            Voltar para a página principal
          </Link>
        </div>
      </footer>
    </div>
  );
}
