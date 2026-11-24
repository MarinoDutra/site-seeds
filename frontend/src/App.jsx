/**
 * App.jsx — Componente raiz e Roteador da Seeds Tecnologia.
 *
 * Configura as rotas:
 *  - "/" : Página Inicial (Single-Page Institucional Completa)
 *  - "/faca-parte" : Página dedicada exclusiva para o Formulário de Inscrição
 *  - "/inscricao" : Redirecionamento amigável para /faca-parte
 */
import React, { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// Componentes da Home
import Preloader from './components/Preloader';
import Header from './components/Header';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';
import MemberModal from './components/MemberModal';
import Hero from './sections/Hero';
import AboutUs from './sections/AboutUs';
import WhatWeDo from './sections/WhatWeDo';
import Portfolio from './sections/Portfolio';
import Board from './sections/Board';
import Events from './sections/Events';
import JoinUs from './sections/JoinUs';
import Contact from './sections/Contact';

// Página dedicada do Formulário
import InscricaoPage from './pages/InscricaoPage';

/**
 * Componente da Página Inicial Completa
 */
function HomePage() {
  const [membroModal, setMembroModal] = useState(null);

  return (
    <div className="min-h-screen bg-seeds-dark text-white font-fontSwitzer selection:bg-seeds-orange selection:text-white">
      {/* Preloader com fragmentos de logo e animação GSAP */}
      <Preloader />

      {/* Barra de status superior + Header minimalista */}
      <Header />

      {/* Conteúdo principal intercalando slides Dark & Light */}
      <main>
        {/* Seção 1: Início / Hero (slide-dark) */}
        <Hero />

        {/* Seção 2: Quem Somos (slide-light) */}
        <AboutUs />

        {/* Seção 3: O Que Fazemos (slide-dark) */}
        <WhatWeDo />

        {/* Seção 4: Portfólio & Conquistas (slide-dark) */}
        <Portfolio />

        {/* Seção 5: Diretoria 2026–2027 (slide-light com modal fullscreen) */}
        <Board onSelectMembro={setMembroModal} />

        {/* Seção 6: Eventos (slide-dark) */}
        <Events />

        {/* Seção 7: Faça Parte — Processo Seletivo com botão para a página dedicada */}
        <JoinUs />

        {/* Seção 8: Contato Corporativo (slide-light) */}
        <Contact />
      </main>

      {/* Rodapé com Marquee em loop e 3 colunas institucionais */}
      <Footer />

      {/* Chatbot flutuante discreto com regras locais */}
      <Chatbot />

      {/* Modal Fullscreen de perfil de membro */}
      <MemberModal
        membro={membroModal}
        onClose={() => setMembroModal(null)}
      />
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      {/* Página Inicial */}
      <Route path="/" element={<HomePage />} />

      {/* Página Dedicada do Formulário de Inscrição */}
      <Route path="/faca-parte" element={<InscricaoPage />} />

      {/* Rota alternativa de conveniência */}
      <Route path="/inscricao" element={<Navigate to="/faca-parte" replace />} />

      {/* Fallback para qualquer rota não mapeada */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
