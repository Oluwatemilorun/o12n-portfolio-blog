import type { DefaultTheme } from 'vitepress'

export const nav: DefaultTheme.Config['nav'] = [
  {
    text: 'Works',
    link: '/works',
  },
  {
    text: 'Knowledge Base',
    items: [
      { text: 'Posts', link: '/posts', activeMatch: '/posts/' },
      {
        text: 'Tags & Labels',
        link: '/tags-and-labels',
        activeMatch: '/tags-and-labels',
      },
      { text: 'Archives', link: '/archives/', activeMatch: '/archives/' },
    ],
    activeMatch: '/posts/',
  },
  {
    text: 'Contact',
    link: '/contact',
  },
]
