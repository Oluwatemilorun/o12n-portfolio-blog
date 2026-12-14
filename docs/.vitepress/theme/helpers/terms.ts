import { withBase } from 'vitepress'

/**
 * Path of the page that lists posts by tag or label.
 */
export const TERMS_PAGE = '/tags-and-labels'

/**
 * Whether a term is a tag or a label.
 *
 * It is also the term's query parameter on the tags page.
 */
export type TermKind = 'tag' | 'label'

/**
 * A tag or label picked on the tags page.
 */
export interface SelectedTerm {
  kind: TermKind
  name: string
}

/**
 * Link to the tags page with one tag or label picked.
 */
export function termUrl(kind: TermKind, name: string) {
  return withBase(`${TERMS_PAGE}?${kind}=${encodeURIComponent(name)}`)
}

/**
 * Reads the picked tag or label from a URL's query string.
 *
 * Returns `null` when the URL has neither `tag` nor `label`. When it has both, the tag
 * wins.
 */
export function readSelectedTerm(search: string): SelectedTerm | null {
  const query = new URLSearchParams(search)

  for (const kind of ['tag', 'label'] as const) {
    const name = query.get(kind)
    if (name) {
      return { kind, name }
    }
  }

  return null
}
