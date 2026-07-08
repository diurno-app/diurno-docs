import { defineConfig } from 'vitepress'

// ─────────────────────────────────────────────────────────────────────────────
// IMPORTANTE — `base` para o GitHub Pages
// Site de projeto  → servido em  https://<conta>.github.io/<repo>/  → base '/<repo>/'
// Site de usuário  → repo chamado <conta>.github.io → base '/'
// Domínio próprio  → base '/'
// Ajuste a linha abaixo ao nome final do repositório.
// ─────────────────────────────────────────────────────────────────────────────
const BASE = '/lilys-planners-docs/'

// Ordem das seções na barra lateral (mesma para todos os idiomas).
// [slug do arquivo, rótulo PT, rótulo EN]. Ao adicionar um idioma novo,
// acrescente mais um rótulo e um bloco de locale abaixo.
const SECTIONS: [string, string, string][] = [
  ['agenda',       'Agenda',           'Calendar'],
  ['aniversarios', 'Aniversários',     'Birthdays'],
  ['historico',    'Histórico',        'History'],
  ['financas',     'Finanças',         'Finances'],
  ['notas',        'Notas',            'Notes'],
  ['habitos',      'Hábitos',          'Habits'],
  ['humor',        'Humor',            'Mood'],
  ['ciclo',        'Ciclo',            'Cycle'],
  ['metas',        'Metas',            'Goals'],
  ['listas',       'Listas',           'Lists'],
  ['mercado',      'Mercado',          'Groceries'],
  ['cardapio',     'Cardápio',         'Meal Plan'],
  ['desejos',      'Lista de Desejos', 'Wishlist'],
  ['gratidao',     'Gratidão',         'Gratitude'],
  ['cultura',      'Cultura',          'Culture'],
  ['rotina',       'Minha Rotina',     'My Routine'],
  ['links',        'Meus Links',       'My Links'],
]

// Monta os itens da sidebar para um idioma. `prefix` é '' para PT (raiz) ou
// '/en' para inglês; `idx` escolhe a coluna do rótulo (1 = PT, 2 = EN).
function sidebarItems(prefix: string, idx: 1 | 2) {
  return SECTIONS.map(s => ({ text: s[idx], link: `${prefix}/secoes/${s[0]}` }))
}

export default defineConfig({
  base: BASE,
  cleanUrls: true,
  lastUpdated: true,

  themeConfig: {
    search: {
      provider: 'local',
      options: {
        locales: {
          root: {
            translations: {
              button: { buttonText: 'Buscar', buttonAriaLabel: 'Buscar' },
              modal: {
                noResultsText: 'Nenhum resultado para',
                resetButtonTitle: 'Limpar busca',
                footer: { selectText: 'selecionar', navigateText: 'navegar', closeText: 'fechar' },
              },
            },
          },
        },
      },
    },
  },

  locales: {
    // ── Português (raiz) ──────────────────────────────────────────────────────
    root: {
      label: 'Português',
      lang: 'pt-BR',
      title: "Lily's Planners",
      description: 'Guia completo do app — seções, recursos, filtros e dicas de uso.',
      themeConfig: {
        nav: [
          { text: 'Início', link: '/' },
          { text: 'Seções', link: '/secoes/agenda' },
        ],
        sidebar: {
          '/secoes/': [{ text: 'Seções do Planner', items: sidebarItems('', 1) }],
        },
        outline: { label: 'Nesta página', level: [2, 3] },
        docFooter: { prev: 'Anterior', next: 'Próxima' },
        darkModeSwitchLabel: 'Aparência',
        lightModeSwitchTitle: 'Mudar para o tema claro',
        darkModeSwitchTitle: 'Mudar para o tema escuro',
        returnToTopLabel: 'Voltar ao topo',
        sidebarMenuLabel: 'Menu',
        lastUpdatedText: 'Atualizado em',
        langMenuLabel: 'Mudar idioma',
      },
    },

    // ── English ───────────────────────────────────────────────────────────────
    en: {
      label: 'English',
      lang: 'en-US',
      link: '/en/',
      title: "Lily's Planners",
      description: 'Complete app guide — sections, features, filters and usage tips.',
      themeConfig: {
        nav: [
          { text: 'Home', link: '/en/' },
          { text: 'Sections', link: '/en/secoes/agenda' },
        ],
        sidebar: {
          '/en/secoes/': [{ text: 'Planner Sections', items: sidebarItems('/en', 2) }],
        },
        outline: { label: 'On this page', level: [2, 3] },
        docFooter: { prev: 'Previous', next: 'Next' },
        darkModeSwitchLabel: 'Appearance',
        returnToTopLabel: 'Back to top',
        sidebarMenuLabel: 'Menu',
        lastUpdatedText: 'Last updated',
        langMenuLabel: 'Change language',
      },
    },
  },
})
