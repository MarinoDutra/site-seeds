/** @type {import('tailwindcss').Config} */

// Configuração do Tailwind CSS para o projeto Seeds Tecnologia
// Define as cores da identidade visual, fontes personalizadas e animações
export default {
  // Arquivos que o Tailwind deve escanear para gerar as classes utilitárias
  content: ['./index.html', './src/**/*.{js,jsx}'],

  theme: {
    extend: {
      // Cores da identidade visual da Seeds Tecnologia
      colors: {
        'seeds-dark': '#16232B',       // Fundo principal escuro
        'seeds-green': '#075056',      // Verde institucional
        'seeds-orange': '#FF5B04',     // Laranja de destaque (botões, links, detalhes)
        'seeds-dark-light': '#1e3040', // Variante mais clara do fundo escuro
      },

      // Fontes personalizadas carregadas via Fontshare CDN
      fontFamily: {
        fontSatoshi: ['Satoshi', 'system-ui'],  // Para títulos e destaques
        fontSwitzer: ['Switzer', 'system-ui'],  // Para texto corrido e parágrafos
      },

      // Keyframes para animações de scroll reveal
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideRight: {
          '0%': { opacity: '0', transform: 'translateX(-30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
      },

      // Animações reutilizáveis para efeitos de entrada na tela
      animation: {
        fadeIn: 'fadeIn 0.6s ease-out forwards',
        slideUp: 'slideUp 0.6s ease-out forwards',
        slideRight: 'slideRight 0.6s ease-out forwards',
      },
    },
  },

  plugins: [],
}
