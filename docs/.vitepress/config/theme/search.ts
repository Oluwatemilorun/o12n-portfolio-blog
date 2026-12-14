import type { DefaultTheme } from 'vitepress'

export const localSearchOptions: DefaultTheme.LocalSearchOptions = {
  locales: {
    root: {
      translations: {
        button: {
          buttonText: 'Search knowledge base',
          buttonAriaLabel: 'Search',
        },
      },
    },
  },
}
