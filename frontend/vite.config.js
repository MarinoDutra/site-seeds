// Configuração do Vite para o projeto Seeds Tecnologia
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  // Plugin do React para suporte a JSX e Fast Refresh
  plugins: [react()],
})
