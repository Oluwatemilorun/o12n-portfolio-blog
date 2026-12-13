import { defineConfig } from 'vitepress'
import { withMermaid } from 'vitepress-plugin-mermaid';

import { metaData } from './constant'
import { head } from './head'
import { markdown } from './markdown'
import { customElements } from './custom-elements'
import { themeConfig } from './theme'
import { ogHead, copyOgImages } from './og'
import { transformPageData } from './page-data'

const isBuild = process.argv.includes('build')

export default withMermaid(
  defineConfig({
    lang: metaData.lang,
    title: metaData.title,
    titleTemplate: `:title | ${metaData.title}`,
    description: metaData.description,

    // We exclude posts in drafts from being built on production
    srcExclude: isBuild ? ['drafts/**'] : [],

    cleanUrls: true, // remove the trailing .html from URLs.
    lastUpdated: true, // show last updated date and time.
    
    head, // <head> tag in the page HTML.
    transformHead: ogHead, // per-page og:/twitter: tags, image from frontmatter `image`
    transformPageData, // article metadata and last updated footer only on posts
    buildEnd: copyOgImages, // copy each page's frontmatter `image` to /og/ for those tags
    markdown, // markdown parser options
    themeConfig, // theme configuration options

    vue: {
      template: {
        compilerOptions: {
          isCustomElement: (tag) => customElements.includes(tag),
        },
      },
    },
  }),
)
