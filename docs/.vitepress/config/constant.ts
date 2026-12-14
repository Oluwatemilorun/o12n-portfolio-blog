export const site = 'https://temilorun.com'

export const metaData = {
  title: "Isaac O12n's Portfolio & Knowledge Base",
  description:
    'Personal portfolio and knowledge base of projects, experimentation and discoveries',
  lang: 'en-GB',
  locale: 'en_GB',
  site,
  image: `${site}/og_image_000.jpg`,
}

/**
 * Gitalk configuration for comments.
 *
 * Comments are stored as GitHub Discussions under the {@link gitalk.category} category.
 */
export const gitalk = {
  clientID: 'Iv23liRbgvC32SSOtrhU', // GitHub App client ID (public by design)
  proxy: 'https://gitalk-proxy.temilorun.workers.dev',
  owner: 'Oluwatemilorun',
  repo: 'o12n-portfolio-blog',
  admin: ['Oluwatemilorun'],
  category: 'Blog comments',
}
