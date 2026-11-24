/**
 * MemberModal — Fullscreen Member Modal (Estética Davide Cattaneo)
 * Fundo sólido no mesmo tom claro, corte reto na foto P&B, tipografia marcante.
 */
import React, { useEffect } from 'react';
import { SlotImg } from './SmartImage';

export default function MemberModal({ membro, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (membro) {
      document.body.classList.add('modal-open');
      window.addEventListener('keydown', handleKeyDown);

      // Animação de entrada GSAP se disponível
      if (window.gsap) {
        window.gsap.fromTo(
          '.modal-content-wrap',
          { y: 35, opacity: 0, scale: 0.97 },
          { y: 0, opacity: 1, scale: 1, duration: 0.45, ease: 'power4.out' }
        );
      }
    } else {
      document.body.classList.remove('modal-open');
    }

    return () => {
      document.body.classList.remove('modal-open');
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [membro, onClose]);

  if (!membro) return null;

  return (
    <div
      id="memberModal"
      className="fullscreen-member-modal is-active"
      role="dialog"
      aria-modal="true"
      aria-label={`Perfil de ${membro.nome}`}
    >
      <div className="modal-backdrop-layer" onClick={onClose} />

      <div className="modal-container">
        {/* Botão Fechar ("CLOSE" + "✕") */}
        <button
          className="modal-close-btn"
          id="modalCloseBtn"
          onClick={onClose}
          aria-label="Fechar Modal"
        >
          <span className="close-label">CLOSE</span>
          <span className="close-symbol">&times;</span>
        </button>

        {/* Conteúdo Centralizado */}
        <div className="modal-content-wrap">
          {/* Fotografia Grande P&B com corte reto */}
          <div className="modal-photo-stage">
            <SlotImg
              slotId={membro.slotId}
              alt={`Fotografia de ${membro.nome}`}
              id="modalImg"
              className="modal-large-avatar"
            />
          </div>

          {/* Nome Gigante Bold / Black */}
          <h2 id="modalName" className="modal-member-title">
            {membro.nome}
          </h2>

          {/* Metadados: Cargo | Localidade | Vínculo (só aparecem se preenchidos) */}
          <div className="modal-meta-row">
            <span id="modalRole" className="modal-role-text">
              {membro.cargo}
            </span>
            {membro.localidade && (
              <>
                <span className="modal-meta-sep">|</span>
                <span id="modalLoc" className="modal-loc-text">
                  {membro.localidade}
                </span>
              </>
            )}
            {membro.link && membro.linkUrl && (
              <>
                <span className="modal-meta-sep">|</span>
                <a
                  href={membro.linkUrl}
                  id="modalLink"
                  className="modal-link-anchor"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {membro.link}
                </a>
              </>
            )}
          </div>

          {/* Biografia Técnica */}
          <p id="modalBio" className="modal-bio-text">
            {membro.bio ||
              'Membro da Diretoria da Seeds Tecnologia, atuando no planejamento estratégico, excelência técnica e expansão da Empresa Júnior na Universidade Ceuma.'}
          </p>
        </div>
      </div>
    </div>
  );
}
