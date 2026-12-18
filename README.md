# 🌱 Seeds Tecnologia — Site Institucional e Comercial

Site institucional e comercial da **Seeds Tecnologia**, a Empresa Júnior dos cursos de tecnologia da Universidade Ceuma e software house do Oxygeni Hub.

[![CI](https://github.com/MarinoDutra/site-seeds/actions/workflows/ci.yml/badge.svg)](https://github.com/MarinoDutra/site-seeds/actions/workflows/ci.yml)

## 📁 Estrutura do Projeto

```
site-seeds/
├── frontend/          # React + Vite + Tailwind CSS
├── backend/           # Spring Boot + Java 17+ + Maven (Fase 2)
├── docker-compose.yml # MySQL local para desenvolvimento
├── .env.example       # Variáveis de ambiente de referência
└── README.md          # Este arquivo
```

## 🚀 Como rodar (Front-end)

### Pré-requisitos

- Node.js 18+ (recomendado: LTS)
- npm ou pnpm

### Passos

```bash
# 1. Instale as dependências
cd frontend
npm install

# 2. Copie o arquivo de variáveis de ambiente
cp .env.example .env

# 3. (Opcional) Edite o .env com os valores reais
#    - VITE_API_URL: URL do backend (deixe vazio para dados simulados)
#    - VITE_WHATSAPP_NUMBER: WhatsApp comercial (5598912345678, só dígitos). Vazio = botões usam o Instagram
#    - VITE_CONTACT_EMAIL: e-mail oficial (vazio = não aparece no site)
#    - VITE_SHOW_IMAGE_SLOTS: true para ver rótulos nas imagens provisórias

# 4. Rode o servidor de desenvolvimento
npm run dev
```

O site estará disponível em `http://localhost:5173`.

### Build para produção

```bash
cd frontend
npm run build
```

Os arquivos estáticos serão gerados na pasta `frontend/dist/`.

## 🗄️ Como rodar (Back-end) — Fase 2

_Será documentado na Fase 2 do projeto._

### MySQL local com Docker

```bash
# Sobe o MySQL local na porta 3306
docker compose up -d
```

## 📋 Seções do site

| Seção | Tipo | Descrição |
|-------|------|-----------|
| Início | Estático | Hero com frase da marca e CTAs |
| Quem somos | Estático | Apresentação da EJ e dos cursos |
| O que fazemos | Estático | Frentes de trabalho e processo |
| Portfólio | Estático | Projetos e conquistas |
| Diretoria | Estático | Membros da gestão 2026–2027 |
| Eventos | Dinâmico | Agenda de próximos e passados |
| Faça parte | Dinâmico | Formulário de interesse |
| Contato | Estático | Canais de comunicação |
| Chatbot | Dinâmico | Assistente baseado em regras |

## ✅ Pendências antes de divulgar o site

- Preencher `VITE_WHATSAPP_NUMBER` e `VITE_CONTACT_EMAIL` no `frontend/.env` e rodar o build de novo.
- Trocar os nomes provisórios da diretoria em `src/sections/Board.jsx`.
- Preencher data e local dos eventos reais em `src/services/api.js` (e apagar o evento de exemplo).
- Confirmar o que a Seeds fez na Incode (`src/sections/Portfolio.jsx`).
- Trocar o endereço da imagem de prévia (`og:image` no `index.html`) pelo endereço completo do domínio.
- Colocar o CNPJ e os perfis oficiais de LinkedIn/GitHub no rodapé (ver TODOs em `Footer.jsx`).

## 🖼️ Imagens

As imagens provisórias são carregadas do [picsum.photos](https://picsum.photos) com seeds fixos. Para trocar por imagens reais, coloque os arquivos nos caminhos listados em `frontend/src/config/images.js`.

Em desenvolvimento, defina `VITE_SHOW_IMAGE_SLOTS=true` para ver rótulos com o ID de cada slot sobre as imagens provisórias.

## 🛠️ Stack

- **Front-end**: React 19, Vite, React Router 7, Tailwind CSS 3
- **Back-end**: Spring Boot, Java 17+, Maven, Spring Data JPA, Flyway
- **Banco de dados**: MySQL 8
- **Fontes**: Satoshi (títulos) e Switzer (corpo), via Fontshare

## 🤝 Como contribuir

O passo a passo para contribuir (branches, commits e Pull Requests) está no [guia de contribuição](CONTRIBUTING.md).

## Regras do repositório

- A `main` é protegida: as mudanças entram só por Pull Request, com 1 aprovação e o CI passando.
- O merge é feito por squash, e a branch é apagada depois do merge.
- O CI roda lint, testes e build dentro da pasta `frontend/`, onde ficam o `package.json` e o `package-lock.json` (lint e testes só rodam se o script existir).

## Licença

Este repositório ainda não tem licença de código aberto: o código fica público para consulta, mas sem permissão de reuso.

## 👥 Mantido por

Seeds Tecnologia — Empresa Júnior, Universidade Ceuma
