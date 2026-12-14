import type MarkdownIt from 'markdown-it'
import type StateCore from 'markdown-it/lib/rules_core/state_core.mjs'
import type Token from 'markdown-it/lib/token.mjs'
import container from 'markdown-it-container'

import { loneImage } from './image-figures'

const NAME = 'side-by-side'

/**
 * Whether a token opens a paragraph that holds nothing but one image.
 *
 * `image-figures` runs first, so a captioned image is already a figure,
 * with caption tokens next to the image.
 */
function isImageParagraph(tokens: Token[], idx: number) {
  const paragraph = tokens[idx]

  if (paragraph.type !== 'paragraph_open') {
    return false
  }

  if (paragraph.tag === 'figure') {
    return true
  }

  return loneImage(tokens[idx + 1]) !== undefined
}

/**
 * Index of the token that closes the block opened at `open`.
 */
function findClose(tokens: Token[], open: number) {
  const { level } = tokens[open]

  for (let i = open + 1; i < tokens.length; i++) {
    const isClose = tokens[i].type === `container_${NAME}_close`
    if (isClose && tokens[i].level === level) {
      return i
    }
  }

  return -1
}

/**
 * Index of the first image paragraph directly inside the block, or -1.
 */
function findImage(tokens: Token[], open: number, close: number) {
  const childLevel = tokens[open].level + 1

  for (let i = open + 1; i < close; i++) {
    if (tokens[i].level !== childLevel) {
      continue
    }

    if (isImageParagraph(tokens, i)) {
      return i
    }
  }

  return -1
}

/**
 * A token that renders raw HTML.
 */
function htmlBlock(state: StateCore, content: string) {
  const token = new state.Token('html_block', '', 0)
  token.content = content

  return token
}

/**
 * Lays out text and an image in two columns.
 *
 * Write the text and an image on its own line inside a `::: side-by-side` block.
 * Whichever comes first is placed on the left.
 * The text is wrapped in a `.side-by-side-text` column,
 * and the block gets an `image-left` class when the image comes first.
 * Blocks without an image on its own line are left as they are.
 */
export default function sideBySide(md: MarkdownIt) {
  md.use(container, NAME)

  md.core.ruler.push(NAME, (state) => {
    const { tokens } = state

    for (let open = 0; open < tokens.length; open++) {
      if (tokens[open].type !== `container_${NAME}_open`) {
        continue
      }

      const close = findClose(tokens, open)
      const image = findImage(tokens, open, close)
      if (image === -1) {
        continue
      }

      const imageTokens = tokens.slice(image, image + 3)
      const textTokens = [
        htmlBlock(state, `<div class="${NAME}-text">\n`),
        ...tokens.slice(open + 1, image),
        ...tokens.slice(image + 3, close),
        htmlBlock(state, '</div>\n'),
      ]

      const columns = [textTokens, imageTokens]
      const imageFirst = image === open + 1
      if (imageFirst) {
        tokens[open].attrJoin('class', 'image-left')
        columns.reverse()
      }

      tokens.splice(open + 1, close - open - 1, ...columns.flat())
    }
  })
}
