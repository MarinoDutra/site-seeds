/**
 * rolarPara — Rola suavemente a página até uma seção específica.
 *
 * A rolagem da roda do mouse permanece 100% nativa e instantânea (sem delay).
 * Apenas os cliques de navegação (botões e links do menu) utilizam rolagem suave.
 *
 * @param {string|HTMLElement} alvo - id da seção (ex.: 'contato') ou o elemento HTML
 * @returns {boolean} true se encontrou e rolou até o elemento
 */
export function rolarPara(alvo) {
  const el = typeof alvo === 'string' ? document.getElementById(alvo) : alvo;
  if (!el) return false;

  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  return true;
}

export default rolarPara;
