import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import path from 'node:path';

// A translated page can link to a topic that is not translated yet (and the
// other way round). Docusaurus cannot resolve those file links across the two
// folders, so turn them into the page URL: "../13-cqrs/README.md" -> "/cqrs/".
// Docusaurus adds the base URL and the current language to it.
function linkToDocUrl({sourceFilePath, url}: {sourceFilePath: string; url: string}) {
  const [filePart, hash = ''] = url.split('#');
  const contentDir = sourceFilePath.match(
    /^(topics|i18n\/[^/]+\/docusaurus-plugin-content-docs\/current)\//,
  );
  if (!contentDir || !filePart.endsWith('.md')) {
    throw new Error(`Broken link "${url}" in ${sourceFilePath}`);
  }
  const fromDir = path.posix.dirname(sourceFilePath.slice(contentDir[0].length));
  const target = path.posix.normalize(path.posix.join(fromDir, filePart));
  if (target.startsWith('..')) {
    throw new Error(`Link "${url}" in ${sourceFilePath} points outside the docs`);
  }
  const segments = target
    .replace(/(^|\/)README\.md$/, '')
    .split('/')
    .filter(Boolean)
    .map((segment) => segment.replace(/^\d+-/, ''));
  const route = segments.length ? `/${segments.join('/')}/` : '/';
  return hash ? `${route}#${hash}` : route;
}

const config: Config = {
  title: 'IT Topics Information',
  tagline: 'Study notes on software architecture and backend patterns',
  favicon: 'img/favicon.svg',

  url: 'https://malagutte.github.io',
  baseUrl: '/it-topics-information/',
  organizationName: 'malagutte',
  projectName: 'it-topics-information',
  trailingSlash: true,

  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'pt-BR'],
    localeConfigs: {
      en: {label: 'English'},
      'pt-BR': {label: 'Português (Brasil)'},
    },
  },

  markdown: {
    // Plain .md files are parsed as CommonMark, so `<` and `{` in the notes never break the build.
    format: 'detect',
    mermaid: true,
    hooks: {onBrokenMarkdownLinks: linkToDocUrl},
  },
  themes: [
    '@docusaurus/theme-mermaid',
    [
      '@easyops-cn/docusaurus-search-local',
      {
        hashed: true,
        language: ['en', 'pt'],
        docsRouteBasePath: '/',
        indexBlog: false,
        indexPages: false,
      },
    ],
  ],

  presets: [
    [
      'classic',
      {
        docs: {
          path: 'topics',
          routeBasePath: '/',
          sidebarPath: './sidebars.ts',
          editUrl: 'https://github.com/malagutte/it-topics-information/edit/main/',
          editLocalizedFiles: true,
        },
        blog: false,
        theme: {customCss: './src/css/custom.css'},
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    colorMode: {respectPrefersColorScheme: true},
    navbar: {
      title: 'IT Topics',
      logo: {alt: 'IT Topics', src: 'img/favicon.svg'},
      items: [
        {type: 'docSidebar', sidebarId: 'topics', position: 'left', label: 'Topics'},
        {type: 'localeDropdown', position: 'right'},
        {
          href: 'https://github.com/malagutte/it-topics-information',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      copyright: `IT Topics Information. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['java', 'bash'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
