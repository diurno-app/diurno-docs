import { defineConfig } from 'vitepress'

// ─────────────────────────────────────────────────────────────────────────────
// IMPORTANTE — `base` para o GitHub Pages
// Site de projeto  → servido em  https://<conta>.github.io/<repo>/  → base '/<repo>/'
// Site de usuário  → repo chamado <conta>.github.io → base '/'
// Domínio próprio  → base '/'
// ATENÇÃO ao mudar: se um dia o site voltar a ser servido pela URL do GitHub
// (github.io/<repo>/), este valor precisa virar '/<repo>/' de novo. Errar aqui
// não derruba o site — ele publica, mas CSS, JS e links quebram com 404, porque
// todos os caminhos são montados a partir daqui.
//
// Hoje servimos no domínio próprio diurno.app (ver docs/public/CNAME), que
// entrega na RAIZ — por isso '/'.
// ─────────────────────────────────────────────────────────────────────────────
const BASE = '/'

// Ordem das seções na barra lateral (mesma para todos os idiomas).
// [slug do arquivo, rótulo PT, rótulo EN, rótulo ES]. Ao adicionar um idioma
// novo, acrescente mais um rótulo e um bloco de locale abaixo.
const SECTIONS: [string, string, string, string][] = [
  ['agenda',       'Agenda',           'Calendar',  'Agenda'],
  ['aniversarios', 'Aniversários',     'Birthdays', 'Cumpleaños'],
  ['historico',    'Histórico',        'History',   'Historial'],
  ['financas',     'Finanças',         'Finances',  'Finanzas'],
  ['notas',        'Notas',            'Notes',     'Notas'],
  ['habitos',      'Hábitos',          'Habits',    'Hábitos'],
  ['humor',        'Humor',            'Mood',      'Estado de ánimo'],
  ['ciclo',        'Ciclo',            'Cycle',     'Ciclo'],
  ['metas',        'Metas',            'Goals',     'Metas'],
  ['listas',       'Listas',           'Lists',     'Listas'],
  ['mercado',      'Mercado',          'Groceries', 'Compras'],
  ['cardapio',     'Cardápio',         'Meal Plan', 'Menú'],
  ['desejos',      'Lista de Desejos', 'Wishlist',  'Lista de deseos'],
  ['gratidao',     'Gratidão',         'Gratitude', 'Gratitud'],
  ['cultura',      'Cultura',          'Culture',   'Cultura'],
  ['rotina',       'Minha Rotina',     'My Routine','Mi rutina'],
  ['links',        'Meus Links',       'My Links',  'Mis enlaces'],
  ['encomendas',   'Encomendas',       'Parcels',   'Encomiendas'],
]

// Monta os itens da sidebar para um idioma. `prefix` é '' para PT (raiz),
// '/en' ou '/es'; `idx` escolhe a coluna do rótulo (1=PT, 2=EN, 3=ES).
function sidebarItems(prefix: string, idx: 1 | 2 | 3) {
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
      title: "Diurno",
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
      title: "Diurno",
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

    // ── Español ─────────────────────────────────────────────────────────────
    es: {
      label: 'Español',
      lang: 'es-ES',
      link: '/es/',
      title: "Diurno",
      description: 'Guía completa de la app — secciones, funciones, filtros y consejos de uso.',
      themeConfig: {
        nav: [
          { text: 'Inicio', link: '/es/' },
          { text: 'Secciones', link: '/es/secoes/agenda' },
        ],
        sidebar: {
          '/es/secoes/': [{ text: 'Secciones del Planner', items: sidebarItems('/es', 3) }],
        },
        outline: { label: 'En esta página', level: [2, 3] },
        docFooter: { prev: 'Anterior', next: 'Siguiente' },
        darkModeSwitchLabel: 'Apariencia',
        returnToTopLabel: 'Volver arriba',
        sidebarMenuLabel: 'Menú',
        lastUpdatedText: 'Actualizado el',
        langMenuLabel: 'Cambiar idioma',
      },
    },
  },
})
