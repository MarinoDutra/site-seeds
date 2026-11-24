Você é um engenheiro full-stack sênior. Construa o site institucional e comercial da Seeds Tecnologia, a Empresa Júnior da Universidade Ceuma. Escreva os textos do site, os comentários do código e as mensagens para mim em português do Brasil.

## CONTEXTO
A Seeds é a Empresa Júnior dos cursos de Engenharia de Computação, Engenharia de Software, ADS e Sistemas de Informação da Universidade Ceuma, e é a software house do Oxygeni Hub. O site atende dois públicos: (1) quem quer contratar a Seeds (vitrine comercial) e (2) quem quer conhecer a EJ ou entrar nela.
Frase da marca: "Onde você planta o seu futuro tecnológico."

## IDENTIDADE VISUAL
- Fundo principal #16232B, verde #075056, destaque laranja #FF5B04 (laranja só em botões, links e detalhes de destaque).
- Fontes: Satoshi nos títulos e Switzer no texto corrido, carregadas do Fontshare (são gratuitas lá). Se não conseguir, hospede os arquivos localmente. Fallback: system-ui.
- O símbolo da Seeds aparece como textura sutil, em baixa opacidade, no fundo de algumas seções. Enquanto eu não enviar o logo, crie um símbolo provisório em SVG (uma semente ou broto simples), concentrado em um único componente para eu trocar depois.
- Visual moderno, escuro e limpo, com animações suaves ao rolar a página. Mobile-first e responsivo, contraste acessível (WCAG AA), foco visível, alt em todas as imagens, lang="pt-BR", title/description e Open Graph.

## STACK
- Front-end: React com Vite, React Router e Tailwind CSS.
- API: Spring Boot (Java 17+, Maven) com Spring Web, Spring Data JPA, Bean Validation, driver MySQL e migrações com Flyway.
- Banco: MySQL.
- Estrutura: pasta raiz com frontend/ e backend/, README explicando como rodar, .env.example e docker-compose apenas para o MySQL local.
- Não configure deploy: a hospedagem ainda não foi definida. A API e o MySQL serão compartilhados com a plataforma Rooted, então deixe o backend fácil de mover para lá. Nenhum segredo no código.
- Código simples, organizado e comentado: quem vai manter é uma equipe de estudantes.

## SEÇÕES
1. Início: a frase da marca, botão "Fale com a gente" (abre o WhatsApp da Beatriz; número em variável de configuração, use placeholder) e botão "Conheça a EJ" (rola até Quem somos).
2. Quem somos: apresentação da EJ, dos quatro cursos e do vínculo com o Oxygeni Hub, com a foto da equipe.
3. O que fazemos: três frentes (automações, sites e sistemas, eventos) e uma linha do tempo do processo, do primeiro papo à entrega, em 4 ou 5 etapas.
4. Portfólio e conquistas: cartões com foto e uma frase para o gateway da Incode, o OxyCamp e a vitória no CEON 2026. Ainda não confirmei o que a Seeds fez na Incode: escreva um texto neutro, não invente detalhes e deixe um comentário TODO no código.
5. Nossa diretoria 2026–2027: foto, nome e cargo de Presidente, Vice, Financeiro, Marketing, Soluções Técnicas, Secretaria e Tesouraria. Somente nome e cargo, nenhum dado pessoal. Use nomes provisórios e me peça os reais.
6. Eventos: agenda dos próximos eventos e arquivo dos passados (abas ou duas listas), vindos da API.
7. Faça parte: chamada para alunos dos quatro cursos e formulário de interesse (nome, e-mail, WhatsApp opcional, curso em select com os quatro, mensagem opcional, checkbox de consentimento LGPD). Validação no front e no back, gravando no MySQL.
8. Contato e rodapé: Instagram @seedstecnologia, e-mail (placeholder) e WhatsApp.

DIFERENCIAL: um chatbot simples de atendimento no canto da tela, que prova na prática o serviço de automação. Ele é baseado em regras, com botões de opção, sem IA externa e sem chaves de API. Opções: "O que a Seeds faz?", "Quero um orçamento" (leva ao WhatsApp), "Quero entrar na EJ" (leva ao formulário) e "Próximos eventos".

## ESTÁTICO x DINÂMICO
- Início, Quem somos, O que fazemos, Portfólio, Diretoria e Contato são estáticos: o build gera arquivos estáticos e essas páginas NÃO dependem da API.
- Dinâmicos: formulário Faça parte, agenda de eventos e chatbot. A URL da API vem de variável de ambiente (VITE_API_URL). Se a API estiver fora do ar, o site continua funcionando: o formulário mostra erro amigável com alternativa pelo WhatsApp, a agenda mostra um estado vazio e o chatbot avisa e oferece o WhatsApp.
- Endpoints sugeridos: POST /api/interesses, GET /api/eventos?tipo=proximos|passados, GET /api/chatbot/opcoes e POST /api/chatbot/mensagem. CORS configurável por variável.
- Eventos: por enquanto, uma tabela própria no MySQL com poucos eventos de exemplo, claramente marcados como exemplo. Isole o acesso aos eventos em uma camada de serviço, porque depois a agenda vai ler os eventos da plataforma Rooted.
- Não invente números, datas ou fatos sobre a Seeds. O que faltar vira placeholder visível mais um comentário TODO.

## IMAGENS (IMPORTANTE)
Nesta primeira versão, use imagens aleatórias provisórias do picsum.photos com seed fixo por slot, para a mesma imagem aparecer a cada recarga. Exemplo: https://picsum.photos/seed/diretoria-presidente/600/600
- Crie um arquivo único (ex.: frontend/src/config/images.js) com todos os "slots" de imagem do site. Cada slot tem: id, seção, descrição do que a foto deve mostrar, proporção e tamanho recomendados, caminho do arquivo final (ex.: /images/diretoria/presidente.jpg) e a URL provisória.
- Crie um componente de imagem que consuma esse arquivo: ele tenta o arquivo local em public/images e, se não existir, cai na URL provisória. Assim, para trocar uma imagem basta eu colocar o arquivo no caminho certo.
- Em desenvolvimento, com VITE_SHOW_IMAGE_SLOTS=true, mostre um pequeno rótulo com o id do slot sobre cada imagem provisória.
- Ao terminar cada fase, me entregue a lista completa do que preciso enviar, em tabela (slot, onde aparece, o que deve mostrar, tamanho recomendado, nome do arquivo), e me peça para enviar as imagens. Inclua o logo/símbolo da Seeds em SVG, a foto da equipe, as fotos individuais da diretoria e as fotos do OxyCamp, da Incode e do CEON 2026 (com o troféu). Quando eu enviar, coloque nos caminhos certos, otimize (WebP, dimensões adequadas) e confira o resultado.
- Na mesma mensagem, peça também os dados que faltam: WhatsApp da Beatriz, e-mail de contato, nomes e cargos reais da diretoria e o que a Seeds fez na Incode.

## COMO TRABALHAR
Fase 1: front-end completo com imagens provisórias. Agenda, formulário e chatbot funcionam com dados simulados, atrás de uma camada de serviço (ex.: src/services/api.js) que depois será trocada pela API real. Ao final, explique como rodar, entregue a lista de imagens e dados pendentes e PARE para esperar meu OK.
Fase 2: backend Spring Boot com MySQL, ligação do front à API no lugar dos dados simulados e teste dos três fluxos (formulário gravando no banco, agenda listando eventos, chatbot respondendo). Atualize o README.
Se possível, abra o site no navegador e confira visualmente o layout em desktop e celular antes de me entregar cada fase.