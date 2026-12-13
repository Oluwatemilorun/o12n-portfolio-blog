import { createContentLoader } from 'vitepress';

export interface Post {
  title: string
  description: string | undefined
  url: string
  date: {
    time: number
    string: string
  }
  year: number
  /** Short teaser for the post list, from the `excerpt` frontmatter field. */
  excerpt: string | undefined
  tags: string[]
  labels: string[]
}

declare const data: Post[];
export { data };

export default createContentLoader('./posts/**/*.md', {
  transform(data): Post[] {
    return data
      // Only real posts: skip the posts index page and any page without a title or date.
      .filter(({ url, frontmatter }) => url !== '/posts/' && frontmatter.title && frontmatter.date)
      .map(({ url, frontmatter }) => {
        if (!frontmatter.excerpt) {
          console.warn(`[posts] ${url} has no \`excerpt\` in its frontmatter. The post list falls back to its description.`);
        }

        const date = formatDate(frontmatter.date);

        return {
          title: frontmatter.title,
          description: frontmatter.description,
          tags: frontmatter.tags || [],
          labels: frontmatter.labels || [],
          url,
          excerpt: frontmatter.excerpt,
          date,
          year: new Date(date.time).getUTCFullYear(),
        };
      })
      .sort((a, b) => b.date.time - a.date.time)
  },
});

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
      day: 'numeric'
    })
  }
}
