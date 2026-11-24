/**
 * Portfolio — Seção Portfólio e Conquistas
 * Gateway Incode, OxyCamp e Vitória no CEON 2026
 */
import React from 'react';
import SmartImage from '../components/SmartImage';

const PROJETOS = [
  {
    slotId: 'portfolio-ceon',
    tag: '1º LUGAR NACIONAL 🏆',
    titulo: 'Vitória no CEON 2026',
    desc: 'A Seeds conquistou o primeiro lugar na maior competição de Empresas Juniores do Brasil, provando a qualidade das nossas soluções no cenário nacional.',
    destaque: true,
  },
  {
    slotId: 'portfolio-oxycamp',
    tag: 'INOVAÇÃO & HUB',
    titulo: 'OxyCamp Experience',
    desc: 'Organização e participação no OxyCamp, evento de imersão tecnológica e inovação promovido pelo Oxygeni Hub.',
    destaque: false,
  },
  {
    slotId: 'portfolio-incode',
    tag: 'DESENVOLVIMENTO',
    titulo: 'Gateway Incode',
    // TODO: Confirmar detalhes do que a Seeds fez no projeto da Incode. Texto atual é neutro e provisório.
    desc: 'Participação no desenvolvimento de soluções tecnológicas para o gateway da Incode.',
    destaque: false,
  },
];

export default function Portfolio() {
  return (
    <section className="section-services slide-dark" id="portfolio" style={{ paddingTop: '5rem' }}>
      <div className="container">
        <header className="section-header">
          <div className="section-index-tag">
            <span className="section-num">03</span>
            <span className="section-category">Portfólio &amp; Conquistas</span>
          </div>
          <h2 className="section-title">
            Resultados que falam pela nossa engenharia.
          </h2>
          <p className="section-lead">
            Projetos desafiadores entregues e conquistas que marcam a trajetória da nossa Empresa Júnior.
          </p>
        </header>

        <div className="portfolio-grid">
          {PROJETOS.map((p) => (
            <article
              key={p.slotId}
              className={`portfolio-card ${p.destaque ? 'highlight' : ''}`}
            >
              <div style={{ position: 'relative', aspectRatio: '16/10', overflow: 'hidden', backgroundColor: '#000' }}>
                <SmartImage
                  slotId={p.slotId}
                  className="w-100 h-100 object-fit-cover"
                  containerClassName="w-100 h-100"
                />
                <span
                  style={{
                    position: 'absolute',
                    top: '1rem',
                    left: '1rem',
                    fontSize: '0.68rem',
                    fontWeight: 700,
                    letterSpacing: '0.08em',
                    padding: '0.3rem 0.6rem',
                    borderRadius: '2px',
                    backgroundColor: p.destaque ? 'var(--color-seeds-orange)' : 'rgba(0,0,0,0.7)',
                    color: '#ffffff',
                  }}
                >
                  {p.tag}
                </span>
              </div>

              <div style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--dark-text)', marginBottom: '0.6rem' }}>
                  {p.titulo}
                </h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--dark-text-muted)', lineHeight: 1.5 }}>
                  {p.desc}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
