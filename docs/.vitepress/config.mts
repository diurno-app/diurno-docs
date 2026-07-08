import { defineConfig } from 'vitepress'

// ─────────────────────────────────────────────────────────────────────────────
// IMPORTANTE — `base` para o GitHub Pages
// Site de projeto  → servido em  https://<conta>.github.io/<repo>/  → base '/<repo>/'
// Site de usuário  → repo chamado <conta>.github.io → base '/'
// Domínio próprio  → base '/'
// Ajuste a linha abaixo ao nome final do repositório.
// ─────────────────────────────────────────────────────────────────────────────
const BASE = '/lilys-planners-docs/'

export default defineConfig({
  base: BASE,
  lang: 'pt-BR',
  title: "Lily's Planners",
  description: 'Guia completo do app — seções, recursos, filtros e dicas de uso.',
  cleanUrls: true,
  lastUpdated: true,

  themeConfig: {
    nav: [
      { text: 'Início', link: '/' },
      { text: 'Seções', link: '/secoes/agenda' },
    ],

    sidebar: {
      '/secoes/': [
        {
          text: 'Seções do Planner',
          items: [
            { text: 'Agenda', link: '/secoes/agenda' },
            { text: 'Aniversários', link: '/secoes/aniversarios' },
            { text: 'Histórico', link: '/secoes/historico' },
            { text: 'Finanças', link: '/secoes/financas' },
            { text: 'Notas', link: '/secoes/notas' },
            { text: 'Hábitos', link: '/secoes/habitos' },
            { text: 'Humor', link: '/secoes/humor' },
            { text: 'Ciclo', link: '/secoes/ciclo' },
            { text: 'Metas', link: '/secoes/metas' },
            { text: 'Listas', link: '/secoes/listas' },
            { text: 'Mercado', link: '/secoes/mercado' },
            { text: 'Cardápio', link: '/secoes/cardapio' },
            { text: 'Lista de Desejos', link: '/secoes/desejos' },
            { text: 'Gratidão', link: '/secoes/gratidao' },
            { text: 'Cultura', link: '/secoes/cultura' },
            { text: 'Minha Rotina', link: '/secoes/rotina' },
            { text: 'Meus Links', link: '/secoes/links' },
          ],
        },
      ],
    },

    search: { provider: 'local' },
    outline: { label: 'Nesta página', level: [2, 3] },
    docFooter: { prev: 'Anterior', next: 'Próxima' },
    darkModeSwitchLabel: 'Aparência',
    returnToTopLabel: 'Voltar ao topo',
    sidebarMenuLabel: 'Menu',
  },
})
