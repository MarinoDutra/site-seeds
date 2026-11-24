/**
 * Events — Agenda de Eventos SEEDS
 * Bloco Preto Sólido intercalado com abas de Próximos e Passados
 */
import React, { useState, useEffect } from 'react';
import { getEventos } from '../services/api';

export default function Events() {
  const [aba, setAba] = useState('proximos');
  const [eventos, setEventos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    const carregar = async () => {
      setCarregando(true);
      setErro(null);
      try {
        const dados = await getEventos(aba);
        setEventos(dados);
      } catch {
        setErro('Não foi possível carregar os eventos.');
        setEventos([]);
      } finally {
        setCarregando(false);
      }
    };
    carregar();
  }, [aba]);

  const formatarData = (dataStr) => {
    // Evento sem data confirmada
    if (!dataStr) return 'Data a confirmar';
    try {
      const d = new Date(dataStr + 'T00:00:00');
      return d.toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' });
    } catch {
      return dataStr;
    }
  };

  return (
    <section className="section-services slide-dark" id="eventos" style={{ paddingTop: '5.5rem' }}>
      <div className="container">
        <header className="section-header">
          <div className="section-index-tag">
            <span className="section-num">05</span>
            <span className="section-category">Comunidade &amp; Conexão</span>
          </div>
          <h2 className="section-title">
            Agenda de eventos e workshops.
          </h2>
          <p className="section-lead">
            Participe dos nossos encontros abertos, hackathons e momentos de capacitação promovidos pela Seeds.
          </p>
        </header>

        {/* Abas */}
        <div className="events-tabs">
          <button
            onClick={() => setAba('proximos')}
            className={`events-tab-btn ${aba === 'proximos' ? 'active' : ''}`}
          >
            Próximos Eventos
          </button>
          <button
            onClick={() => setAba('passados')}
            className={`events-tab-btn ${aba === 'passados' ? 'active' : ''}`}
          >
            Eventos Passados
          </button>
        </div>

        {/* Lista de Eventos */}
        <div>
          {carregando && (
            <p style={{ color: 'var(--dark-text-muted)', fontSize: '0.9rem' }}>
              Carregando eventos...
            </p>
          )}

          {!carregando && erro && (
            <p style={{ color: 'var(--dark-text-muted)', fontSize: '0.9rem' }}>
              {erro}
            </p>
          )}

          {!carregando && !erro && eventos.length === 0 && (
            <p style={{ color: 'var(--dark-text-muted)', fontSize: '0.9rem' }}>
              Nenhum evento registrado nesta categoria.
            </p>
          )}

          {!carregando && !erro && eventos.map((ev) => (
            <div key={ev.id} className="event-row">
              <div>
                <span
                  style={{
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color: 'var(--color-seeds-orange)',
                    display: 'block',
                    marginBottom: '0.2rem',
                  }}
                >
                  {formatarData(ev.data)}
                </span>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--dark-text)', marginBottom: '0.3rem' }}>
                  {ev.nome}
                </h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--dark-text-muted)', maxWidth: '680px' }}>
                  {ev.descricao}
                </p>
                {ev.local && (
                  <span style={{ fontSize: '0.75rem', color: 'var(--dark-text-subtle)', display: 'inline-block', marginTop: '0.4rem' }}>
                    📍 {ev.local}
                  </span>
                )}
              </div>

              <div className="d-none d-md-block">
                <span className="service-pill">
                  {ev.exemplo ? 'Exemplo' : aba === 'proximos' ? 'Confirmado' : 'Encerrado'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
