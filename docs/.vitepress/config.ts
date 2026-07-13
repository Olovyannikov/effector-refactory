import { defineConfig } from 'vitepress';
import { transformerTwoslash } from '@shikijs/vitepress-twoslash';
import { fileURLToPath } from 'node:url';

// Resolve `import … from 'effector-refactory'` in `ts twoslash` snippets against
// the local source, so type-checked examples match the published build.
const src = fileURLToPath(new URL('../../src', import.meta.url));
const twoslashPaths = {
  'effector-refactory': [`${src}/index.ts`],
};

const enSidebar = {
  '/guide/': [
    {
      text: 'Guide',
      items: [
        { text: 'Introduction', link: '/guide/introduction' },
        { text: 'Getting started', link: '/guide/getting-started' },
        { text: 'SSR & scopes', link: '/guide/ssr' },
      ],
    },
  ],
  '/api/': [
    {
      text: 'Factories',
      items: [
        { text: 'createDisclosure', link: '/api/disclosure' },
        { text: 'createCounter', link: '/api/counter' },
        { text: 'createRefStore', link: '/api/ref-store' },
        { text: 'createPagination', link: '/api/pagination' },
        { text: 'createStepper', link: '/api/stepper' },
        { text: 'createHistory', link: '/api/history' },
      ],
    },
  ],
};

const ruSidebar = {
  '/ru/guide/': [
    {
      text: 'Руководство',
      items: [
        { text: 'Введение', link: '/ru/guide/introduction' },
        { text: 'Быстрый старт', link: '/ru/guide/getting-started' },
        { text: 'SSR и скоупы', link: '/ru/guide/ssr' },
      ],
    },
  ],
  '/ru/api/': [
    {
      text: 'Фабрики',
      items: [
        { text: 'createDisclosure', link: '/ru/api/disclosure' },
        { text: 'createCounter', link: '/ru/api/counter' },
        { text: 'createRefStore', link: '/ru/api/ref-store' },
        { text: 'createPagination', link: '/ru/api/pagination' },
        { text: 'createStepper', link: '/ru/api/stepper' },
        { text: 'createHistory', link: '/ru/api/history' },
      ],
    },
  ],
};

// Overridable for per-PR previews (gh-pages subfolder). head <link> hrefs need
// this prefix manually — VitePress only prepends base to theme/asset refs.
const base = process.env.DOCS_BASE || '/effector-refactory/';

export default defineConfig({
  title: 'effector-refactory',
  description: 'Reusable Effector factories — headless state patterns',
  base,
  head: [['link', { rel: 'icon', type: 'image/svg+xml', href: `${base}favicon.svg` }]],
  lastUpdated: true,
  cleanUrls: true,
  markdown: {
    // Only fenced blocks tagged ```ts twoslash``` are type-checked; the rest stay plain.
    codeTransformers: [
      transformerTwoslash({
        twoslashOptions: {
          compilerOptions: { paths: twoslashPaths },
        },
      }),
    ],
  },
  themeConfig: {
    logo: '/logo.svg',
    socialLinks: [{ icon: 'github', link: 'https://github.com/Olovyannikov/effector-refactory' }],
    search: { provider: 'local' },
  },
  locales: {
    root: {
      label: 'English',
      lang: 'en',
      themeConfig: {
        nav: [
          { text: 'Guide', link: '/guide/introduction' },
          { text: 'API', link: '/api/disclosure' },
          {
            text: 'Roadmap',
            link: 'https://github.com/Olovyannikov/effector-refactory/blob/master/ROADMAP.md',
          },
        ],
        sidebar: enSidebar,
        editLink: {
          pattern: 'https://github.com/Olovyannikov/effector-refactory/edit/master/docs/:path',
        },
        footer: { message: 'MIT Licensed', copyright: '© 2026 Ilya Olovyannikov' },
      },
    },
    ru: {
      label: 'Русский',
      lang: 'ru',
      link: '/ru/',
      themeConfig: {
        nav: [
          { text: 'Руководство', link: '/ru/guide/introduction' },
          { text: 'API', link: '/ru/api/disclosure' },
          {
            text: 'Roadmap',
            link: 'https://github.com/Olovyannikov/effector-refactory/blob/master/ROADMAP.md',
          },
        ],
        sidebar: ruSidebar,
        editLink: {
          pattern: 'https://github.com/Olovyannikov/effector-refactory/edit/master/docs/:path',
          text: 'Редактировать эту страницу на GitHub',
        },
        docFooter: { prev: 'Назад', next: 'Далее' },
        outline: { label: 'На этой странице' },
        lastUpdatedText: 'Обновлено',
        returnToTopLabel: 'Наверх',
        sidebarMenuLabel: 'Меню',
        darkModeSwitchLabel: 'Тема',
        langMenuLabel: 'Сменить язык',
        footer: { message: 'Под лицензией MIT', copyright: '© 2026 Илья Оловянников' },
      },
    },
  },
});
