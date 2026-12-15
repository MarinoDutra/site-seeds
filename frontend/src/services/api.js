/**
 * api.js — Camada de serviço da Seeds Tecnologia.
 *
 * Abstrai as chamadas à API do backend. Quando a API está indisponível
 * ou retorna erro, utiliza dados simulados como fallback (exceto para
 * operações que precisam gravar dados, como enviarInteresse).
 *
 * Na Fase 2, esta camada será conectada ao backend Spring Boot real.
 */

/** URL base da API, definida no .env */
const API_URL = import.meta.env.VITE_API_URL || '';

/** Verifica se a API está configurada */
export const apiConfigurada = () => Boolean(API_URL);

// ============================================
// DADOS SIMULADOS (para desenvolvimento sem backend)
// ============================================

/**
 * Eventos provisórios (enquanto o backend / a plataforma Rooted não está no ar).
 *
 * ATENÇÃO: só entram aqui informações que a Seeds confirmou.
 *  - "data" e "local" podem ser null: o site mostra "Data a confirmar".
 *  - "exemplo: true" mostra a etiqueta EXEMPLO no site (para ninguém achar que
 *    o evento é real). Apague o item de exemplo quando houver evento de verdade.
 * TODO: preencher data e local do OxyCamp e do CEON 2026 com os dados reais.
 */
const eventosSimulados = {
  proximos: [
    {
      id: 1,
      nome: 'Evento de exemplo',
      data: null,
      descricao: 'Aqui aparecerão os próximos encontros, workshops e hackathons da Seeds.',
      local: null,
      tipo: 'proximos',
      exemplo: true,
    },
  ],
  passados: [
    {
      id: 3,
      nome: 'OxyCamp',
      data: null,
      descricao: 'Evento de imersão tecnológica e inovação promovido pelo Oxygeni Hub.',
      local: null,
      tipo: 'passados',
    },
    {
      id: 4,
      nome: 'CEON 2026',
      data: null,
      descricao: 'A Seeds conquistou o primeiro lugar na competição.',
      local: null,
      tipo: 'passados',
    },
  ],
};

// ============================================
// FUNÇÕES EXPORTADAS
// ============================================

/**
 * Busca a lista de eventos por tipo (próximos ou passados).
 * Se a API falhar ou não estiver configurada, retorna dados simulados.
 *
 * @param {'proximos'|'passados'} tipo - Tipo de eventos a buscar
 * @returns {Promise<Array>} Lista de eventos
 */
export async function getEventos(tipo = 'proximos') {
  // Tenta buscar da API se estiver configurada
  if (apiConfigurada()) {
    try {
      const response = await fetch(`${API_URL}/api/eventos?tipo=${tipo}`);
      if (response.ok) {
        return await response.json();
      }
    } catch (erro) {
      console.warn('[Seeds API] Falha ao buscar eventos, usando dados simulados:', erro.message);
    }
  }

  // Fallback para dados simulados
  return eventosSimulados[tipo] || [];
}

/**
 * Envia formulário de interesse para a API.
 * Suporta tanto JSON simples quanto FormData (com anexo de currículo).
 * Esta função NÃO tem fallback — precisa da API para gravar os dados.
 * Se falhar, lança um erro que o componente deve tratar.
 *
 * @param {Object|FormData} dados - Dados do formulário ou FormData contendo currículo
 * @returns {Promise<Object>} Resposta da API
 * @throws {Error} Se a API não estiver disponível ou retornar erro
 */
export async function enviarInteresse(dados) {
  if (!apiConfigurada()) {
    throw new Error('As inscrições online abrem em breve.');
  }

  try {
    const isFormData = typeof FormData !== 'undefined' && dados instanceof FormData;
    const fetchOptions = {
      method: 'POST',
      body: isFormData ? dados : JSON.stringify(dados),
    };

    // No FormData o próprio browser define o Content-Type com boundary
    if (!isFormData) {
      fetchOptions.headers = { 'Content-Type': 'application/json' };
    }

    const response = await fetch(`${API_URL}/api/interesses`, fetchOptions);

    if (!response.ok) {
      const erro = await response.json().catch(() => ({}));
      throw new Error(erro.mensagem || 'Erro ao enviar formulário.');
    }

    return await response.json();
  } catch (erro) {
    // Re-lança o erro para o componente tratar
    throw new Error(
      erro.message || 'Não foi possível enviar o formulário. Tente novamente ou fale conosco pelo WhatsApp.'
    );
  }
}

/**
 * Busca as opções do chatbot.
 * Retorna dados simulados se a API não estiver disponível.
 *
 * @returns {Promise<Array>} Lista de opções do chatbot
 */
export async function getChatbotOpcoes() {
  if (apiConfigurada()) {
    try {
      const response = await fetch(`${API_URL}/api/chatbot/opcoes`);
      if (response.ok) {
        return await response.json();
      }
    } catch (erro) {
      console.warn('[Seeds API] Falha ao buscar opções do chatbot:', erro.message);
    }
  }

  // Fallback para opções simuladas
  return [
    { id: 'servicos', texto: 'O que a Seeds faz?' },
    { id: 'orcamento', texto: 'Quero um orçamento' },
    { id: 'entrar', texto: 'Quero entrar na Seeds' },
    { id: 'eventos', texto: 'Próximos eventos' },
  ];
}

/**
 * Envia uma mensagem/opção ao chatbot e recebe a resposta.
 * Retorna dados simulados se a API não estiver disponível.
 *
 * @param {string} opcaoId - ID da opção selecionada
 * @returns {Promise<Object>} Resposta do chatbot
 */
export async function getChatbotResposta(opcaoId) {
  if (apiConfigurada()) {
    try {
      const response = await fetch(`${API_URL}/api/chatbot/mensagem`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ opcaoId }),
      });
      if (response.ok) {
        return await response.json();
      }
    } catch (erro) {
      console.warn('[Seeds API] Falha ao enviar mensagem ao chatbot:', erro.message);
    }
  }

  // Fallback: respostas simuladas
  const respostas = {
    servicos: {
      mensagem:
        'A Seeds trabalha em três frentes:\n\n🤖 Automações\n💻 Sites e Sistemas\n🎉 Eventos',
    },
    orcamento: {
      mensagem: 'Ótimo! Fale com a gente pelo WhatsApp! 🚀',
    },
    entrar: {
      mensagem: 'Preencha o formulário de interesse! 🎉',
    },
    eventos: {
      mensagem: 'Confira a seção de eventos do site! 📅',
    },
  };

  return respostas[opcaoId] || { mensagem: 'Desculpe, não entendi. Tente novamente!' };
}

