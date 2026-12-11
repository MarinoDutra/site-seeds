// ==========================================================================
// Configuração de contatos da Seeds Tecnologia
// Centraliza todos os canais de contato usados no site.
//
// IMPORTANTE: o WhatsApp e o e-mail NÃO ficam escritos no código.
// Eles vêm do arquivo frontend/.env (veja o .env.example):
//   VITE_WHATSAPP_NUMBER=5598XXXXXXXXX   (código do país + DDD + número, sem + nem espaços)
//   VITE_CONTACT_EMAIL=contato@exemplo.com
// As variáveis são lidas na hora do "npm run build": depois de mudar o .env,
// rode o build de novo.
//
// Enquanto o WhatsApp não for configurado, todos os botões de contato usam
// o Instagram (@seedstecnologia) como canal alternativo.
// ==========================================================================

// Só dígitos, para evitar espaços, parênteses ou "+" no .env
const whatsappNumero = (import.meta.env.VITE_WHATSAPP_NUMBER || '').replace(/\D/g, '')

// E-mail oficial (vazio = o e-mail não aparece no site)
const emailContato = (import.meta.env.VITE_CONTACT_EMAIL || '').trim()

const instagramUsuario = 'seedstecnologia'
const instagramUrl = `https://instagram.com/${instagramUsuario}`
// Abre direto a conversa (DM) do Instagram
const instagramDmUrl = `https://ig.me/m/${instagramUsuario}`

/**
 * Formata o número para exibição. Ex.: 5598912345678 -> (98) 91234-5678
 */
const formatarNumero = (n) => {
  const celular = n.match(/^55(\d{2})(\d{5})(\d{4})$/)
  if (celular) return `(${celular[1]}) ${celular[2]}-${celular[3]}`
  const fixo = n.match(/^55(\d{2})(\d{4})(\d{4})$/)
  if (fixo) return `(${fixo[1]}) ${fixo[2]}-${fixo[3]}`
  return `+${n}`
}

const whatsappDisponivel = Boolean(whatsappNumero)

/**
 * Objeto de configuração com todos os contatos da empresa
 */
const contatos = {
  // Número do WhatsApp (com código do país, sem +). Vazio se não configurado.
  whatsapp: whatsappNumero,

  // true quando o WhatsApp foi configurado no .env
  whatsappDisponivel,

  // Número formatado para mostrar na tela (ou vazio)
  whatsappExibicao: whatsappDisponivel ? formatarNumero(whatsappNumero) : '',

  // Nome do canal principal em uso: os textos do site usam isso nos botões
  canal: whatsappDisponivel ? 'WhatsApp' : 'Instagram',

  /**
   * Gera a URL do canal principal de contato.
   * Com WhatsApp configurado: link wa.me com mensagem pré-preenchida.
   * Sem WhatsApp: abre a conversa do Instagram da Seeds.
   * @param {string} mensagem - Texto da mensagem a ser enviada
   * @returns {string} URL do canal
   */
  whatsappUrl: (mensagem = '') => {
    if (!whatsappDisponivel) return instagramDmUrl
    const mensagemCodificada = encodeURIComponent(mensagem)
    return `https://wa.me/${whatsappNumero}${mensagem ? `?text=${mensagemCodificada}` : ''}`
  },

  // E-mail institucional (vazio = não mostrar)
  email: emailContato,

  // Perfil do Instagram (com @)
  instagram: `@${instagramUsuario}`,

  // URL direta para o perfil do Instagram
  instagramUrl,
}

export default contatos
