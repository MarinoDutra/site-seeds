# Como contribuir

Este guia mostra o caminho completo, do clone até a sua mudança entrar na `main`.

## 1. Prepare o ambiente (uma vez só)

1. Instale o [Git](https://git-scm.com/downloads) e o [Node.js](https://nodejs.org/) na versão LTS.
2. Configure seu nome e e-mail no Git, usando o mesmo e-mail da sua conta do GitHub:

   ```bash
   git config --global user.name "Seu Nome"
   git config --global user.email "voce@exemplo.com"
   ```

3. Clone o repositório:

   ```bash
   git clone https://github.com/MarinoDutra/site-seeds.git
   cd site-seeds
   ```

> **Windows:** não clone dentro de uma pasta sincronizada pelo OneDrive (como `Documentos`), porque a pasta `node_modules` trava a sincronização. Prefira algo como `C:\dev\site-seeds`.

## 2. Escolha uma tarefa

- Pegue uma issue aberta, comente que vai fazer e se coloque em **Assignees**.
- Vai fazer algo que não tem issue? Abra uma antes, para o time saber.

## 3. Crie uma branch

Sempre a partir da `main` atualizada:

```bash
git switch main
git pull
git switch -c feat/nome-curto-da-tarefa
```

O nome segue o formato `tipo/descricao-curta`, em minúsculas e com hífens:

| Tipo       | Quando usar                                         |
| ---------- | --------------------------------------------------- |
| `feat`     | nova funcionalidade ou página                       |
| `fix`      | correção de erro                                    |
| `docs`     | só documentação                                     |
| `style`    | formatação do código, sem mudar o comportamento     |
| `refactor` | reorganização do código, sem mudar o comportamento  |
| `test`     | testes                                              |
| `chore`    | configuração, dependências e outras tarefas de base |

Não trabalhe direto na `main`: ela é protegida e recusa push direto.

## 4. Faça commits pequenos

Use o padrão [Conventional Commits](https://www.conventionalcommits.org/pt-br/), com o verbo no presente:

```bash
git status
git add .
git commit -m "feat: adiciona página de eventos"
```

Outros exemplos: `fix: corrige link do botão do WhatsApp`, `docs: explica como rodar o projeto`.

## 5. Abra o Pull Request

```bash
git push -u origin feat/nome-curto-da-tarefa
```

No GitHub, clique em **Compare & pull request**:

- Use um título no mesmo padrão dos commits. Ele vira a mensagem do commit na `main`.
- Preencha o template e escreva `Closes #12` (com o número da issue) para fechar a issue automaticamente.
- Se mudou algo visual, coloque prints.

Para entrar na `main`, o PR precisa de:

- CI verde (check **verificar**);
- 1 aprovação de alguém do time;
- todas as conversas da revisão resolvidas.

Com tudo aprovado, clique em **Squash and merge**. A branch é apagada sozinha. Depois, atualize sua `main`:

```bash
git switch main
git pull
```

## Sua branch ficou desatualizada?

Se a `main` recebeu mudanças enquanto você trabalhava, clique em **Update branch** no PR ou rode:

```bash
git switch main
git pull
git switch feat/nome-curto-da-tarefa
git merge main
```

Se der conflito, o VS Code mostra os trechos em conflito. Escolha o que fica, salve e finalize com `git add .` e `git commit`.

## Revisando o PR de alguém

- Leia a descrição e, se puder, rode a branch na sua máquina (`git fetch` e depois `git switch nome-da-branch`).
- Comente sobre o código, nunca sobre a pessoa, e explique o porquê de cada sugestão.
- Aprove quando estiver bom o suficiente, não só quando estiver perfeito.

## Não tem acesso de escrita?

Faça um fork, crie a branch no seu fork e abra o Pull Request para a `main` de `MarinoDutra/site-seeds`. O resto é igual.

## Combinados

- **Nada de segredos:** senhas, tokens e URLs privadas ficam em `.env.local`, que o Git ignora.
- **Nada de dados pessoais:** telefone pessoal, CPF, endereço e dados de atas não entram no repositório.
- **Imagens leves:** otimize antes de subir (WebP ou JPG, de preferência até 300 KB).
- **Dúvidas são bem-vindas:** pergunte na issue ou no PR.

Leia também o [código de conduta](CODE_OF_CONDUCT.md).
