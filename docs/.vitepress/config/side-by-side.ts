import type MarkdownIt from 'markdown-it';
import type Token from 'markdown-it/lib/token.mjs';
import container from 'markdown-it-container';

const NAME = 'side-by-side';

/** Whether a paragraph holds nothing but one image, or is a captioned figure made by `image-figures`. */
const isLoneImage = (tokens: Token[], idx: number) =>
  tokens[idx].type === 'paragraph_open' &&
  (tokens[idx].tag === 'figure' || (tokens[idx + 1].children?.length === 1 && tokens[idx + 1].children![0].type === 'image'));

/**
 * Lays out text and an image in two columns.
 *
 * Write the text and an image on its own line inside a `::: side-by-side` block.
 * Whichever comes first is placed on the left. The text is wrapped in a `.side-by-side-text` column,
 * and the block gets an `image-left` class when the image comes first.
 * Blocks without an image on its own line are left as they are.
 */
export default function sideBySide(md: MarkdownIt) {
  md.use(container, NAME);

  md.core.ruler.push(NAME, (state) => {
    const { tokens } = state;

    for (let open = 0; open < tokens.length; open++) {
      if (tokens[open].type !== `container_${NAME}_open`) continue;

      const { level } = tokens[open];
      const close = tokens.findIndex((t, i) => i > open && t.type === `container_${NAME}_close` && t.level === level);
      const image = tokens.findIndex((t, i) => i > open && i < close && t.level === level + 1 && isLoneImage(tokens, i));
      if (image === -1) continue;

      const textOpen = new state.Token('html_block', '', 0);
      textOpen.content = `<div class="${NAME}-text">\n`;
      const textClose = new state.Token('html_block', '', 0);
      textClose.content = '</div>\n';

      const imageTokens = tokens.slice(image, image + 3);
      const text = [textOpen, ...tokens.slice(open + 1, image), ...tokens.slice(image + 3, close), textClose];
      const imageFirst = image === open + 1;
      if (imageFirst) tokens[open].attrJoin('class', 'image-left');

      tokens.splice(open + 1, close - open - 1, ...(imageFirst ? [...imageTokens, ...text] : [...text, ...imageTokens]));
    }
  });
}
