import type { ContentData } from 'vitepress'

export interface Post {
  title: string
  description: string | undefined
  url: string
  date: {
    time: number
    string: string
  }
  year: number
  /**
   * Short teaser for the post list, from the `excerpt` frontmatter field.
   */
  excerpt: string | undefined
  tags: string[]
  labels: string[]
}

/**
 * Turns the pages from a content loader into a post list, newest first.
 *
 * Skips the folder's own index page (`indexUrl`) and any page without a title or date,
 * and warns during the build about posts without an `excerpt`.
 */
export function toPosts(data: ContentData[], indexUrl: string): Post[] {
  return data
    .filter(
      ({ url, frontmatter }) => url !== indexUrl && frontmatter.title && frontmatter.date,
    )
    .map(({ url, frontmatter }) => {
      if (!frontmatter.excerpt) {
        console.warn(
          `[posts] ${url} has no \`excerpt\` in its frontmatter. The post list falls back to its description.`,
        )
      }

      const date = formatDate(frontmatter.date)

      return {
        title: frontmatter.title,
        description: frontmatter.description,
        tags: frontmatter.tags || [],
        labels: frontmatter.labels || [],
        url,
        excerpt: frontmatter.excerpt,
        date,
        year: new Date(date.time).getUTCFullYear(),
      }
    })
    .sort((a, b) => b.date.time - a.date.time)
}

/**
 * Groups posts by year, in the order the posts are given.
 *
 * The posts must be sorted by date, as the posts loader returns them, so each new year
 * starts a new group.
 */
export function groupPostsByYear(posts: Post[]) {
  return posts.reduce<{ year: number; posts: Post[] }[]>((groups, post) => {
    const last = groups[groups.length - 1]

    if (last?.year === post.year) {
      last.posts.push(post)
    } else {
      groups.push({ year: post.year, posts: [post] })
    }

    return groups
  }, [])
}

/**
 * Whether a post is archived.
 *
 * Archived posts live in `docs/archives/` and are left out of the home page post list.
 */
export function isArchived(post: Post) {
  return post.url.startsWith('/archives/')
}

/**
 * Folders whose pages are posts.
 */
const POST_FOLDERS = ['posts', 'drafts', 'archives']

/**
 * Whether a page is a post that people read.
 *
 * A post is any page inside one of `POST_FOLDERS`, either `<slug>/index.md` or a single
 * `<slug>.md` file. Each folder's own `index.md`, such as the archives listing page, is
 * not a post.
 */
export function isPostPage(relativePath: string) {
  const [folder, ...rest] = relativePath.split('/')
  return POST_FOLDERS.includes(folder) && rest.join('/') !== 'index.md'
}

/**
 * A tag or label, with the number of items that have it.
 */
export interface Term {
  name: string
  count: number
}

/**
 * Counts how many items have each term in one of their list fields.
 *
 * For example, `countTerms(posts, 'tags')` counts the posts with each tag, and
 * `countTerms(jobs, 'stack')` counts the jobs that used each technology. Items without
 * the field are skipped. The most used come first. Terms used by the same number of items
 * are sorted by name.
 */
export function countTerms<F extends string>(
  items: Partial<Record<F, string[]>>[],
  field: F,
): Term[] {
  const counts = new Map<string, number>()

  for (const item of items) {
    for (const name of item[field] ?? []) {
      counts.set(name, (counts.get(name) ?? 0) + 1)
    }
  }

  return [...counts]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name))
}

/**
 * Parses a frontmatter date into a sortable timestamp and a display string.
 *
 * The time is set to midday UTC, so the date shows the same day in every time zone.
 */
function formatDate(raw: string): Post['date'] {
  const date = new Date(raw)
  date.setUTCHours(12)
  return {
    time: +date,
    string: date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }),
  }
}
