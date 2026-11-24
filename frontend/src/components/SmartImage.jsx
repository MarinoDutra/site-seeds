/**
 * SmartImage — Componente inteligente de imagem da Seeds.
 *
 * Tenta carregar a imagem local (caminhoFinal) e, se não existir,
 * usa a URL provisória do picsum.photos. Em desenvolvimento,
 * mostra um rótulo com o ID do slot sobre a imagem.
 */
import React, { useState } from 'react';
import imageSlots, { getImageBySlot } from '../config/images';

/** Verifica se estamos em modo de mostrar rótulos de slot */
const SHOW_SLOTS = import.meta.env.VITE_SHOW_IMAGE_SLOTS === 'true';

/**
 * Componente de imagem inteligente com fallback.
 * @param {string} slotId - ID do slot de imagem (definido em config/images.js)
 * @param {string} className - Classes CSS extras para a imagem
 * @param {string} containerClassName - Classes CSS extras para o container
 */
export default function SmartImage({ slotId, className = '', containerClassName = '' }) {
  const slot = getImageBySlot(slotId);

  // Estado para controlar se devemos usar a URL provisória
  // (hooks sempre ficam antes de qualquer "return" condicional)
  const [useFallback, setUseFallback] = useState(false);

  // Se o slot não for encontrado, mostra um placeholder genérico
  if (!slot) {
    return (
      <div className={`relative overflow-hidden bg-seeds-dark-light ${containerClassName}`}>
        <div className="flex items-center justify-center h-full min-h-[200px] text-gray-500">
          <span>Imagem não configurada: {slotId}</span>
        </div>
      </div>
    );
  }

  // Tenta o caminho local primeiro, se falhar usa o provisório
  const imageSrc = useFallback ? slot.urlProvisoria : slot.caminhoFinal;

  return (
    <div className={`relative overflow-hidden ${containerClassName}`}>
      <img
        src={imageSrc}
        alt={slot.descricao}
        className={className}
        loading="lazy"
        decoding="async"
        onError={() => {
          // Se a imagem local falhou, troca para a provisória
          if (!useFallback) {
            setUseFallback(true);
          }
        }}
      />

      {/* Rótulo de desenvolvimento: mostra o ID do slot sobre a imagem */}
      {SHOW_SLOTS && (
        <span
          className="absolute top-2 left-2 bg-black/70 text-white text-xs px-2 py-1 rounded font-mono z-10"
          title={`Slot: ${slot.id} — ${slot.descricao}`}
        >
          📷 {slot.id}
        </span>
      )}
    </div>
  );
}


/**
 * SlotImg — igual ao SmartImage, mas devolve só a tag <img> (sem div em volta).
 * Serve para lugares onde o CSS depende da <img> estar direto dentro do card
 * (ex.: fotos da diretoria).
 *
 * Ordem de tentativa: 1) arquivo local (caminhoFinal)
 *                     2) imagem provisória (picsum)
 *                     3) quadrado cinza com o texto "SEEDS"
 */
export function SlotImg({ slotId, alt = '', className = '', ...resto }) {
  const slot = getImageBySlot(slotId);
  const [etapa, setEtapa] = useState(0); // 0 = local, 1 = provisória, 2 = cinza

  const SVG_FALLBACK =
    'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400"><rect width="400" height="400" fill="%23e4e6ea"/><text x="50%" y="54%" font-family="sans-serif" font-weight="700" font-size="48" fill="%23222" text-anchor="middle" dominant-baseline="middle">SEEDS</text></svg>';

  let src = SVG_FALLBACK;
  if (slot && etapa === 0) src = slot.caminhoFinal;
  else if (slot && etapa === 1) src = slot.urlProvisoria;

  return (
    <img
      src={src}
      alt={alt || (slot ? slot.descricao : '')}
      className={className}
      loading="lazy"
      decoding="async"
      onError={() => setEtapa((e) => Math.min(e + 1, 2))}
      {...resto}
    />
  );
}
