import type { DefaultTheme } from 'vitepress'

import { nav } from './nav'
import { localSearchOptions } from './search'

export const themeConfig: DefaultTheme.Config = {
  nav, // Nav bar configuration
  // sidebar, // Side bar configuration

  logo: '/favicon.png',
  siteTitle: 'Isaac O12n',

  darkModeSwitchLabel: 'Theme',
  sidebarMenuLabel: 'Articles',

  outline: {
    level: 'deep',
    label: 'Outline',
  },

  search: {
    provider: 'local',
    options: localSearchOptions,
  },

  socialLinks: [
    { icon: 'github', link: 'https://github.com/Oluwatemilorun' },
    { icon: 'twitter', link: 'https://twitter.com/akiolisa' },
    { icon: 'linkedin', link: 'https://www.linkedin.com/in/akiolisa' },
  ],

  // Custom extension: Article metadata configuration
  // @ts-expect-error articleMetadataConfig is not part of VitePress's theme config type
  articleMetadataConfig: {
    author: 'Isaac Oluwatemilorun', // Global default author name for articles
    authorLink: '/works', // The default link to jump to when clicking the author's name
  },

  footer: {
    message:
      'Posts are licensed under <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.<br />The <a href="https://github.com/Oluwatemilorun/o12n-portfolio-blog">source code</a> is released under the <a href="https://github.com/Oluwatemilorun/o12n-portfolio-blog/blob/main/LICENSE-MIT">MIT License</a>.',
    copyright: `Copyright © ${new Date().getFullYear()} <a href="https://github.com/Oluwatemilorun">Isaac Oluwatemilorun</a>`,
  },
}
