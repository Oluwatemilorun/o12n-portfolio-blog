import type { DefaultTheme } from 'vitepress'

/**
 * A project card, in the shape the default theme's home features expect.
 *
 * With `link`, the whole card is a link. The theme opens links to other sites in a new
 * tab.
 */
interface Project {
  title: string
  icon: DefaultTheme.FeatureIcon
  details: string
  link?: string
}

/**
 * The project cards in the Works section.
 *
 * The home page and the Works page both show them. `addProjects` copies them into the
 * frontmatter of every page that sets `projects: true`.
 */
export const projects: Project[] = [
  {
    title: 'TRU <span class="feature-stack">Backend, Mobile</span>',
    icon: { src: '/img/projects/tru.png', wrap: true, width: '36px' },
    details:
      'A social step counter app pairs with an ankle-based step tracker to helps users track their daily steps and achieve their fitness goals.',
    link: 'https://countontru.com',
  },
  {
    title: 'FAAN GoCashless <span class="feature-stack">Backend</span>',
    icon: { src: '/img/projects/faan-paystack.png', wrap: true, width: '36px' },
    details:
      'A web app to enable a cashless toll-fee collection system and payment of services at all the FAAN-managed airports in Nigeria.',
    link: 'https://faan.paystackintegrations.com/',
  },
  {
    title: 'NIPOST Postmoni <span class="feature-stack">Backend</span>',
    icon: { src: '/img/projects/postmoni.svg', wrap: true, width: '36px' },
    details:
      'A service that allows users in Nigeria send and receive money globally using the Universal Postal Union Interconnection Platform (UPU-IP) infrastructure.',
    link: 'https://usepostmoni.org/',
  },
  {
    title: 'Teeblends <span class="feature-stack">Backend, Web</span>',
    icon: { src: '/img/projects/teeblends.png', wrap: true, width: '40px' },
    details:
      'The online store for Teeblends Cosmetics, allowing users to browse and purchase products online.',
    link: 'https://teeblendscosmetics.com/',
  },
  {
    title: 'VGCPORA <span class="feature-stack">Mobile</span>',
    icon: { src: '/img/projects/vgcpora.png', wrap: true },
    details:
      'Mobile App for the residents of Victoria Garden City (VGC) to manage visitor check-ins, enhance security and simplify bills payments.',
  },
  {
    title: 'EARWAC <span class="feature-stack">Backend, DevOps</span>',
    icon: { src: '/img/projects/earwac.svg', wrap: true, width: '36px' },
    details:
      'A GIS web app to show and enhance adaptation and resilience against coastal multi-hazards along the West African coast—Senegal to Cameroon.',
    link: 'https://earwac.com/',
  },
  {
    title: 'Rates NG <span class="feature-stack">Backend, DevOps</span>',
    icon: { src: '/img/projects/rates.png', wrap: true, width: '36px' },
    details:
      'An investment platform that enables users easily compare and invest in a selected fixed income assets at any time.',
  },
  {
    title: 'All Trained Up <span class="feature-stack">Web, Mobile</span>',
    icon: { src: '/img/projects/alltrainedup.png', wrap: true, width: '36px' },
    details:
      'A training management platform that enables employers and employees handle all of their training needs conveniently.',
  },
]
