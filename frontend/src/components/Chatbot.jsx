/**
 * Chatbot — Assistente Virtual da Seeds Tecnologia
 * Interface flutuante sem IA externa (baseada em regras).
 * Cores e tipografia ajustadas para alto contraste e legibilidade.
 */
import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import contacts from '../config/contacts';
import { rolarPara } from '../utils/rolar';
import { getEventos } from '../services/api';

export default function Chatbot() {
  const navigate = useNavigate();
  const [aberto, setAberto] = useState(false);
  const [mensagens, setMensagens] = useState([
    {
      tipo: 'bot',
      texto: 'Olá! 👋 Sou o assistente da Seeds Tecnologia.\nComo posso ajudar você hoje?',
    },
  ]);
  const [mostrarOpcoes, setMostrarOpcoes] = useState(true);
  const [carregando, setCarregando] = useState(false);

  const mensagensRef = useRef(null);

  useEffect(() => {
    if (mensagensRef.current) {
      mensagensRef.current.scrollTop = mensagensRef.current.scrollHeight;
    }
  }, [mensagens, mostrarOpcoes, carregando]);

  const opcoes = [
    { id: 'servicos', texto: '🚀 O que a Seeds faz?' },
    { id: 'orcamento', texto: '💼 Quero um orçamento' },
    { id: 'entrar', texto: '🎓 Quero entrar na EJ' },
    { id: 'eventos', texto: '📅 Próximos eventos' },
  ];

  const handleOpcao = async (opcao) => {
    setMensagens((prev) => [...prev, { tipo: 'usuario', texto: opcao.texto }]);
    setMostrarOpcoes(false);
    setCarregando(true);

    await new Promise((r) => setTimeout(r, 450));

    switch (opcao.id) {
      case 'servicos':
        setMensagens((prev) => [
          ...prev,
          {
            tipo: 'bot',
            texto:
              'Atuamos em 3 frentes principais:\n\n⚡ Automações & Integrações com n8n\n🌐 Sites Institucionais & Sistemas Web\n🎪 Hackathons & Eventos de Tecnologia\n\nPodemos criar um projeto personalizado para o seu objetivo!',
          },
        ]);
        setCarregando(false);
        setMostrarOpcoes(true);
        break;

      case 'orcamento':
        setMensagens((prev) => [
          ...prev,
          {
            tipo: 'bot',
            texto: `Perfeito! Vamos conectar você com a equipe da Seeds pelo ${contacts.canal} para alinhar escopo, prazos e valores:`,
            acao: {
              tipo: 'link',
              url: contacts.whatsappUrl('Olá! Vim pelo assistente do site da Seeds e gostaria de um orçamento.'),
              label: `Abrir ${contacts.canal} 💬`,
            },
          },
        ]);
        setCarregando(false);
        setMostrarOpcoes(true);
        break;

      case 'entrar':
        setMensagens((prev) => [
          ...prev,
          {
            tipo: 'bot',
            texto: 'Excelente escolha! 🌟 O processo seletivo é para alunos de TI da Universidade Ceuma. Acesse a página do nosso formulário de inscrição:',
            acao: {
              tipo: 'rota',
              destino: '/faca-parte',
              label: 'Abrir Página de Inscrição ✍️',
            },
          },
        ]);
        setCarregando(false);
        setMostrarOpcoes(true);
        break;

      case 'eventos':
        try {
          const eventos = (await getEventos('proximos')).filter((e) => !e.exemplo);
          if (eventos && eventos.length > 0) {
            const lista = eventos
              .map((e) => `• ${e.nome}${e.data ? ` (${new Date(e.data + 'T00:00:00').toLocaleDateString('pt-BR')})` : ''}`)
              .join('\n');
            setMensagens((prev) => [
              ...prev,
              {
                tipo: 'bot',
                texto: `Próximos eventos na agenda:\n\n${lista}\n\nConfira todos os detalhes na seção de eventos!`,
                acao: {
                  tipo: 'scroll',
                  destino: 'eventos',
                  label: 'Ver agenda no site 📅',
                },
              },
            ]);
          } else {
            setMensagens((prev) => [
              ...prev,
              {
                tipo: 'bot',
                texto: 'Não há novos eventos marcados nesta semana. Confira as novidades em nosso Instagram!',
                acao: {
                  tipo: 'link',
                  url: contacts.instagramUrl,
                  label: 'Acessar @seedstecnologia 📸',
                },
              },
            ]);
          }
        } catch {
          setMensagens((prev) => [
            ...prev,
            {
              tipo: 'bot',
              texto: `Não consegui acessar a agenda no momento, mas você pode falar com a gente pelo ${contacts.canal}!`,
              acao: {
                tipo: 'link',
                url: contacts.whatsappUrl('Olá! Gostaria de saber dos próximos eventos da Seeds.'),
                label: `Falar no ${contacts.canal}`,
              },
            },
          ]);
        }
        setCarregando(false);
        setMostrarOpcoes(true);
        break;

      default:
        setCarregando(false);
        setMostrarOpcoes(true);
    }
  };

  const handleAcao = (acao) => {
    if (acao.tipo === 'link') {
      window.open(acao.url, '_blank', 'noopener,noreferrer');
    } else if (acao.tipo === 'rota') {
      navigate(acao.destino);
      setAberto(false);
    } else if (acao.tipo === 'scroll') {
      if (rolarPara(acao.destino)) {
        setAberto(false);
      }
    }
  };

  return (
    <>
      {/* Botão Flutuante */}
      <button
        onClick={() => setAberto(!aberto)}
        className={`fixed bottom-6 right-6 z-40 w-14 h-14 rounded-2xl bg-seeds-orange hover:bg-orange-600 text-white shadow-[0_0_25px_rgba(255,91,4,0.4)] hover:scale-105 transition-all duration-300 flex items-center justify-center border-none cursor-pointer ${
          aberto ? 'scale-0 opacity-0 pointer-events-none' : 'scale-100 opacity-100'
        }`}
        aria-label="Abrir assistente virtual"
      >
        <span className="text-2xl">🌱</span>
      </button>

      {/* Janela do Chatbot */}
      <div
        className={`fixed bottom-6 right-6 z-50 w-[90vw] sm:w-[380px] h-[520px] max-h-[85vh] bg-[#16232B] border border-white/10 rounded-3xl shadow-[0_12px_40px_rgba(0,0,0,0.6)] flex flex-col overflow-hidden transition-all duration-300 origin-bottom-right ${
          aberto
            ? 'scale-100 opacity-100 pointer-events-auto visible'
            : 'scale-90 opacity-0 pointer-events-none invisible'
        }`}
        role="dialog"
      >
        {/* Header do Chat */}
        <div className="px-5 py-4 bg-gradient-to-r from-seeds-green/70 to-seeds-dark border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-lg">
              🌱
            </div>
            <div>
              <h4 className="font-fontSatoshi font-bold text-sm text-white leading-tight">
                Assistente Seeds
              </h4>
              <p className="font-mono text-[10px] text-emerald-400 font-medium flex items-center gap-1.5 mt-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Online agora
              </p>
            </div>
          </div>
          <button
            onClick={() => setAberto(false)}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center text-xs transition-colors border-none cursor-pointer"
            aria-label="Fechar chat"
          >
            ✕
          </button>
        </div>

        {/* Mensagens */}
        <div
          ref={mensagensRef}
          className="flex-1 overflow-y-auto p-4 space-y-3.5"
        >
          {mensagens.map((msg, i) => (
            <div
              key={i}
              className={`flex ${msg.tipo === 'usuario' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[85%] px-4 py-3 rounded-2xl text-xs sm:text-sm leading-relaxed whitespace-pre-line text-white ${
                  msg.tipo === 'usuario'
                    ? 'bg-seeds-orange rounded-tr-none font-semibold shadow-md'
                    : 'bg-[#121c22] rounded-tl-none border border-white/10 shadow-sm'
                }`}
              >
                {msg.texto}
                {msg.acao && (
                  <button
                    onClick={() => handleAcao(msg.acao)}
                    className="mt-3 block w-full py-2.5 px-3 rounded-xl bg-seeds-orange hover:bg-orange-600 text-white text-xs font-bold transition-all text-center border-none shadow-md cursor-pointer"
                  >
                    {msg.acao.label}
                  </button>
                )}
              </div>
            </div>
          ))}

          {carregando && (
            <div className="flex justify-start">
              <div className="bg-[#121c22] border border-white/10 px-4 py-3 rounded-2xl rounded-tl-none flex gap-1.5 items-center">
                <span className="w-1.5 h-1.5 bg-seeds-orange rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-1.5 h-1.5 bg-seeds-orange rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-1.5 h-1.5 bg-seeds-orange rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          )}
        </div>

        {/* Botões de Ações Rápidas (Opções enviadas para o assistente) */}
        {mostrarOpcoes && !carregando && (
          <div className="p-3 bg-[#111c23] border-t border-white/10 grid grid-cols-2 gap-2">
            {opcoes.map((op) => (
              <button
                key={op.id}
                onClick={() => handleOpcao(op)}
                className="text-left text-[11px] sm:text-xs font-semibold text-white bg-[#1b2b35] hover:bg-[#075056] hover:text-white border border-white/15 hover:border-seeds-orange/60 p-2.5 rounded-xl transition-all shadow-sm active:scale-[0.98] cursor-pointer block truncate"
                title={op.texto}
              >
                {op.texto}
              </button>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
