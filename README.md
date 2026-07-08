# Lily's Planners — Documentação

Site estático (VitePress) com as páginas explicativas de cada seção do app.
Publicado via **GitHub Pages**.

## Rodar localmente

```bash
npm install        # primeira vez
npm run docs:dev   # preview em http://localhost:5173
```

Outros comandos:

```bash
npm run docs:build     # gera o site em docs/.vitepress/dist
npm run docs:preview   # serve o build localmente
```

## Estrutura

```
docs/
  .vitepress/config.mts   # navegação, sidebar, busca, base do Pages
  index.md                # página inicial
  secoes/                 # uma página por seção do planner
  public/img/             # imagens/screenshots (referenciadas como /img/arquivo.png)
.github/workflows/deploy.yml  # publica no Pages a cada push na branch main
```

## Publicar no GitHub Pages (passo a passo)

1. Crie um repositório vazio no GitHub (ex.: `lilys-planners-docs`).
2. Conecte e envie este projeto:
   ```bash
   git remote add origin https://github.com/<SUA_CONTA>/lilys-planners-docs.git
   git branch -M main
   git push -u origin main
   ```
3. No GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. Aguarde o workflow "Deploy docs to GitHub Pages" concluir. O site ficará em
   `https://<SUA_CONTA>.github.io/lilys-planners-docs/`.

### ⚠️ Ajuste do `base`

O `base` em `docs/.vitepress/config.mts` **precisa bater com o nome do repositório**:

- Repositório `lilys-planners-docs` → `base: '/lilys-planners-docs/'` (padrão atual).
- Repositório `<conta>.github.io` (site de usuário) → `base: '/'`.
- Domínio próprio → `base: '/'` e adicione um arquivo `docs/public/CNAME` com o domínio.

## Adicionar imagens

Coloque os arquivos em `docs/public/img/` e referencie no Markdown como
`![Descrição](/img/arquivo.png)`. Cada página já tem blocos "📷 Captura sugerida"
indicando qual screenshot inserir.

## Mudar de conta no futuro

Como é só um repositório git com Markdown + imagens, migrar é simples:

- **Transferir:** GitHub → Settings → *Transfer ownership*; ou
- **Novo remote:** crie o repo na conta nova e `git remote set-url origin <nova-url>` + `git push`.

Depois, reabilite **Settings → Pages → Source: GitHub Actions** na conta nova (e reaponte o
DNS, se usar domínio próprio). Lembre de reajustar o `base` se o nome do repositório mudar.
