import type MarkdownIt from 'markdown-it';

/**
 * Turns an image with a title into a figure with a caption.
 *
 * `![alt](./image.webp "Caption")` on its own line renders as
 * `<figure><img alt="alt"><figcaption>Caption</figcaption></figure>`
 * instead of `<p><img title="Caption"></p>`, because a figure inside a paragraph is invalid HTML.
 * Images without a title, or with other text on the same line, are left alone.
 */
export default function imageFigures(md: MarkdownIt) {
  md.core.ruler.push('image_figures', (state) => {
    const { tokens } = state;

    for (let i = 1; i < tokens.length - 1; i++) {
      const image = tokens[i].children?.length === 1 ? tokens[i].children![0] : undefined;
      const caption = image?.type === 'image' ? image.attrGet('title') : null;
      if (!caption || tokens[i - 1].type !== 'paragraph_open' || tokens[i + 1].type !== 'paragraph_close') continue;

      image!.attrs = image!.attrs!.filter(([name]) => name !== 'title');

      const text = new state.Token('text', '', 0);
      text.content = caption;
      tokens[i].children!.push(
        new state.Token('figcaption_open', 'figcaption', 1),
        text,
        new state.Token('figcaption_close', 'figcaption', -1),
      );

      // Paragraphs in tight lists are hidden, so show the figure tags explicitly.
      for (const wrapper of [tokens[i - 1], tokens[i + 1]]) {
        wrapper.tag = 'figure';
        wrapper.hidden = false;
      }
    }
  });
}
