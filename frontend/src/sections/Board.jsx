/**
 * Board — Seção 4 (Nossa Equipe / Diretoria 2026–2027)
 * Bloco Branco Sólido com fotos P&B em overlap e clique para Fullscreen Modal.
 * Nomes e funções oficiais da gestão Seeds Tecnologia.
 */
import React from 'react';
import { SlotImg } from '../components/SmartImage';

const MEMBROS = [
  {
    id: 'diretoria-presidente',
    slotId: 'diretoria-presidente',
    nome: 'Ana Beatriz de Almeida Bacelar',
    cargo: 'CEO - Diretora-Executiva',
    localidade: 'São Luís, MA',
    telefone: '(98) 98707-5838',
    email: 'abeatrizbac@gmail.com',
    linkedin: 'https://www.linkedin.com/in/anabeatrizbacelar/',
    github: 'https://github.com/AnaBacelar27',
    instagram: '@bardacelar',
    bio: 'Lidera as decisões estratégicas e a representação institucional da SEEDS Tecnologia. Coordena a governança, as diretorias e a interface com clientes corporativos e o ecossistema de inovação do Oxygeni Hub na Universidade Ceuma.',
  },
  {
    id: 'diretoria-solucoes',
    slotId: 'diretoria-solucoes',
    nome: 'Marino Martins Dutra',
    cargo: 'CTO - Diretor de Tecnologia',
    localidade: 'São Luís, MA',
    telefone: '(98) 98145-2687',
    email: 'Marinomartinsd@gmail.com',
    linkedin: 'https://www.linkedin.com/in/marinodutra',
    github: 'https://github.com/MarinoDutra',
    instagram: '@Marino__Dutra',
    bio: 'Responsável pela liderança técnica da software house, arquitetura de sistemas web, automações com pipelines n8n, padrões de código e garantia de qualidade das entregas aos clientes.',
  },
  {
    id: 'diretoria-financeiro',
    slotId: 'diretoria-financeiro',
    nome: 'Aline Serra',
    cargo: 'CFO - Diretora Financeira',
    localidade: 'São Luís, MA',
    telefone: '(98) 98568-0165',
    email: 'alineserra.az@gmail.com',
    linkedin: 'https://www.linkedin.com/in/aline-serra-azzolini-537547452/',
    github: 'https://github.com/Lilyxxx0202',
    instagram: '@aline_azzolini',
    bio: 'Gestão orçamentária, planejamento de sustentabilidade financeira, precificação de propostas comerciais e controle fiscal da software house.',
  },
  {
    id: 'diretoria-paulo-lobo',
    slotId: 'diretoria-paulo-lobo',
    nome: 'Paulo Lobo',
    cargo: 'Desenvolvimento',
    localidade: 'São Luís, MA',
    telefone: '(98) 98826-7230',
    email: 'paulorobertocabrallobo@gmail.com',
    linkedin: 'https://www.linkedin.com/in/paulo-lobo-2b36382b2/',
    github: 'https://github.com/paulolobo7',
    instagram: '@paulolobo7',
    bio: 'Atua na equipe de Desenvolvimento da SEEDS Tecnologia, colaborando na criação de aplicações web, integrações e soluções digitais para os projetos da software house.',
  },
  {
    id: 'diretoria-marketing',
    slotId: 'diretoria-marketing',
    nome: 'Beatriz Almeida Corrêa',
    cargo: 'Comercial/Marketing',
    localidade: 'São Luís, MA',
    bio: 'Lidera a presença da marca Seeds no mercado, estratégias de branding, prospecção e aquisição de clientes, campanhas digitais e comunicação institucional dos eventos da Seeds.',
  },
  {
    id: 'diretoria-secretario-1',
    slotId: 'diretoria-secretario-1',
    nome: 'Vinícius Sousa Sampaio',
    cargo: 'Desenvolvimento',
    localidade: 'São Luís, MA',
    telefone: '(99) 98402-8363',
    email: 'v.sampaio2006@gamil.com',
    github: 'https://github.com/vinizinnnxx',
    instagram: '@vinissampaiio',
    bio: 'Integra o time de Desenvolvimento da SEEDS Tecnologia, contribuindo na construção de sistemas web, interfaces e entregas técnicas de alta performance.',
  },
  {
    id: 'diretoria-secretario-2',
    slotId: 'diretoria-secretario-2',
    nome: 'Paulo Thaylam Gomes Coelho',
    cargo: 'Desenvolvimento',
    localidade: 'São Luís, MA',
    telefone: '(98) 98533-1616',
    email: 'paulo.thaylam.contato@gmail.com',
    linkedin: 'https://www.linkedin.com/in/paulo-thaylam',
    github: 'https://github.com/paulothaylam',
    instagram: '@thaylam.gc',
    bio: 'Atua na frente de Desenvolvimento da SEEDS Tecnologia, participando da arquitetura, implementação e evolução contínua dos produtos digitais da software house.',
  },
  {
    id: 'diretoria-tesoureira-1',
    slotId: 'diretoria-tesoureira-1',
    nome: 'Maria Sophia Silva Cavalcanti',
    cargo: 'Desenvolvimento',
    localidade: 'São Luís, MA',
    bio: 'Atua na equipe de Desenvolvimento da SEEDS Tecnologia, contribuindo na construção de aplicações web, automações e soluções digitais da software house.',
  },
  {
    id: 'diretoria-tesoureiro-2',
    slotId: 'diretoria-tesoureiro-2',
    nome: 'Durval Sousa Junior',
    cargo: 'Desenvolvimento',
    localidade: 'São Luís, MA',
    telefone: '(98) 98906-5379',
    email: 'durvalsousajunior2009@gmail.com',
    linkedin: 'https://www.linkedin.com/in/durval-sousa-b0b8023b0',
    github: 'https://github.com/Durval-Sousa?tab=repositories',
    instagram: '@durval.sousajr',
    bio: 'Desenvolvedor na SEEDS Tecnologia, atuando no desenvolvimento de software, automações e soluções tecnológicas sob medida para clientes e projetos internos.',
  },
  {
    id: 'diretoria-joao-pedro',
    slotId: 'diretoria-joao-pedro',
    nome: 'João Pedro Costa de Abreu',
    cargo: 'Desenvolvimento',
    localidade: 'São Luís, MA',
    telefone: '(98) 98502-1112',
    email: 'joaopedro.abreu696@gmail.com',
    linkedin: 'https://www.linkedin.com/in/joaoabreudev',
    github: 'https://github.com/joaopedro-25',
    bio: 'Integra a área de Desenvolvimento da SEEDS Tecnologia, atuando na criação e manutenção de aplicações web e soluções digitais da software house.',
  },
  {
    id: 'diretoria-noah-henrique',
    slotId: 'diretoria-noah-henrique',
    nome: 'Noah Henrique',
    cargo: 'Comercial/Marketing',
    localidade: 'São Luís, MA',
    telefone: '(98) 98521-9729',
    email: 'rissiolihenrique@gmail.com',
    bio: 'Atua na área Comercial/Marketing da SEEDS Tecnologia, apoiando na prospecção de clientes, relacionamento comercial e divulgação das iniciativas da software house.',
  },
];

export default function Board({ onSelectMembro }) {
  return (
    <section className="section-team-slide slide-light" id="equipe">
      <div className="container team-unified-container">
        <header className="team-unified-header">
          <div className="section-index-tag">
            <span className="section-num">04</span>
            <span className="section-category">Nossa Equipe &amp; Diretoria</span>
          </div>
          <h2 className="section-title">Mentes brilhantes, execução impecável.</h2>
          <p className="section-lead">
            Conheça os membros que lideram a estratégia, tecnologia e gestão da SEEDS na gestão 2026–2027. Clique na foto ou no card de qualquer membro para ver suas informações e contatos.
          </p>
        </header>

        {/* Grid de Cards Unificados com Foto P&B em Overlap */}
        <div className="team-cards-grid">
          {MEMBROS.map((m) => (
            <div
              key={m.id}
              className="team-card"
              tabIndex={0}
              role="button"
              aria-haspopup="dialog"
              aria-label={`Ver perfil completo de ${m.nome}`}
              onClick={() => onSelectMembro(m)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectMembro(m);
                }
              }}
            >
              <div className="team-photo-wrap">
                <SlotImg
                  slotId={m.slotId}
                  alt={m.nome}
                  className="team-avatar"
                />
              </div>
              <div className="team-block-body">
                <h3 className="team-member-name">{m.nome}</h3>
                <p className="team-member-role">{m.cargo}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
