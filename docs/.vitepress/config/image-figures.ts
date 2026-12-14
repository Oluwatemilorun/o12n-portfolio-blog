import type MarkdownIt from 'markdown-it'
import type Token from 'markdown-it/lib/token.mjs'

/**
 * The image in an inline token that holds nothing else.
 */
export function loneImage(inline: Token): Token | undefined {
  const children = inline.children ?? []
  if (children.length !== 1) {
    return undefined
  }
  if (children[0].type !== 'image') {
    return undefined
  }
  return children[0]
}

/**
 * Turns an image with a title into a figure with a caption.
 *
 * `![alt](./image.webp "Caption")` on its own line renders as
 * `<figure><img alt="alt"><figcaption>Caption</figcaption></figure>`
 * instead of `<p><img title="Caption"></p>`,
 * because a figure inside a paragraph is invalid HTML.
 * Images without a title, or with other text on the same line, are left alone.
 */
export default function imageFigures(md: MarkdownIt) {
  md.core.ruler.push('image_figures', (state) => {
    const { tokens } = state

    for (let i = 1; i < tokens.length - 1; i++) {
      const [paragraphOpen, inline, paragraphClose] = tokens.slice(i - 1, i + 2)
      if (paragraphOpen.type !== 'paragraph_open') {
        continue
      }
      if (paragraphClose.type !== 'paragraph_close') {
        continue
      }

      const image = loneImage(inline)
      const caption = image?.attrGet('title')
      if (!image || !caption) {
        continue
      }

      image.attrs = (image.attrs ?? []).filter(([name]) => name !== 'title')

      const text = new state.Token('text', '', 0)
      text.content = caption
      inline.children?.push(
        new state.Token('figcaption_open', 'figcaption', 1),
        text,
        new state.Token('figcaption_close', 'figcaption', -1),
      )

      // Paragraphs in tight lists are hidden, so show the figure tags explicitly.
      for (const wrapper of [paragraphOpen, paragraphClose]) {
        wrapper.tag = 'figure'
        wrapper.hidden = false
      }
    }
  })
}
