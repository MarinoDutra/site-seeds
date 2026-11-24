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
    cargo: 'Presidente',
    localidade: 'São Luís, MA',
    bio: 'Lidera as decisões estratégicas e a representação institucional da SEEDS Tecnologia. Coordena a governança, as diretorias e a interface com clientes corporativos e o ecossistema de inovação do Oxygeni Hub na Universidade Ceuma.',
  },
  {
    id: 'diretoria-vice',
    slotId: 'diretoria-vice',
    nome: 'Matheus Vitor Carneiro Lira',
    cargo: 'Vice-Presidente',
    localidade: 'São Luís, MA',
    bio: 'Atua diretamente na governança interna, expansão operacional, acompanhamento de metas das diretorias e suporte contínuo à presidência na execução dos projetos da Empresa Júnior.',
  },
  {
    id: 'diretoria-solucoes',
    slotId: 'diretoria-solucoes',
    nome: 'Marino Martins Dutra',
    cargo: 'Diretor de Soluções Técnicas',
    localidade: 'São Luís, MA',
    bio: 'Responsável pela liderança técnica da software house, arquitetura de sistemas web, automações com pipelines n8n, padrões de código e garantia de qualidade das entregas aos clientes.',
  },
  {
    id: 'diretoria-marketing',
    slotId: 'diretoria-marketing',
    nome: 'Beatriz Almeida Corrêa',
    cargo: 'Diretora de Marketing',
    localidade: 'São Luís, MA',
    bio: 'Lidera a presença da marca Seeds no mercado, estratégias de branding, prospecção e aquisição de clientes, campanhas digitais e comunicação institucional dos eventos da EJ.',
  },
  {
    id: 'diretoria-financeiro',
    slotId: 'diretoria-financeiro',
    nome: 'Aline Serra',
    cargo: 'Diretora Financeira',
    localidade: 'São Luís, MA',
    bio: 'Gestão orçamentária, planejamento de sustentabilidade financeira, precificação de propostas comerciais e controle fiscal da Empresa Júnior.',
  },
  {
    id: 'diretoria-secretario-1',
    slotId: 'diretoria-secretario-1',
    nome: 'Vinícius Sousa Sampaio',
    cargo: 'Primeiro Secretário',
    localidade: 'São Luís, MA',
    bio: 'Organização administrativa, documentação dos processos seletivos, atas de reuniões, conformidade jurídica/estatutária e comunicação formal da diretoria.',
  },
  {
    id: 'diretoria-secretario-2',
    slotId: 'diretoria-secretario-2',
    nome: 'Paulo Thaylam Gomes Coelho',
    cargo: 'Segundo Secretário',
    localidade: 'São Luís, MA',
    bio: 'Apoio à secretaria geral, gestão de registros internos, controle de correspondências, alinhamento dos conselhos e suporte administrativo às operações da Seeds.',
  },
  {
    id: 'diretoria-tesoureira-1',
    slotId: 'diretoria-tesoureira-1',
    nome: 'Maria Sophia Silva Cavalcanti',
    cargo: 'Primeira Tesoureira',
    localidade: 'São Luís, MA',
    bio: 'Controle de fluxo de caixa diário, conciliação bancária, relatórios de prestação de contas aos conselhos da EJ e suporte financeiro às operações.',
  },
  {
    id: 'diretoria-tesoureiro-2',
    slotId: 'diretoria-tesoureiro-2',
    nome: 'Durval Sousa Junior',
    cargo: 'Segundo Tesoureiro',
    localidade: 'São Luís, MA',
    bio: 'Acompanhamento do contas a pagar e receber, emissão de comprovantes, organização contábil e suporte à tesouraria e diretoria financeira da Seeds.',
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
            Conheça os membros que lideram a estratégia, tecnologia e gestão da SEEDS na gestão 2026–2027. Clique em qualquer card para ver a biografia completa.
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
