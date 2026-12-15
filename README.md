# site-seeds

Site da Seeds Tecnologia, software house de tecnologia da Universidade Ceuma.

[![CI](https://github.com/MarinoDutra/site-seeds/actions/workflows/ci.yml/badge.svg)](https://github.com/MarinoDutra/site-seeds/actions/workflows/ci.yml)

## Tecnologia

- **Front-end:** React, publicado como site estático
- **Partes dinâmicas:** API em Spring Boot com MySQL, a mesma da plataforma Rooted

## Como começar

```bash
git clone https://github.com/MarinoDutra/site-seeds.git
cd site-seeds
```

O passo a passo para contribuir (branches, commits e Pull Requests) está no [guia de contribuição](CONTRIBUTING.md).

## Regras do repositório

- A `main` é protegida: as mudanças entram só por Pull Request, com 1 aprovação e o CI passando.
- O merge é feito por squash, e a branch é apagada depois do merge.
- O CI roda lint, testes e build sozinho assim que existir um `package.json` na raiz do repositório.

## Licença

Este repositório ainda não tem licença de código aberto: o código fica público para consulta, mas sem permissão de reuso.
