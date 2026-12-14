# Blog

A personal blog and portfolio built with VitePress. Site content is in `docs/`, and the theme and config are in `docs/.vitepress/`.

## Code

- Follow the coding rules in `.claude/references/coding.md`.
- Run `yarn format` and then `yarn lint` after changing code, and fix what the linter reports. Prettier formats code only, not markdown.
- Never give a component the same name as a page that uses it. Vue reads `tags-and-labels.md` as the component `TagsAndLabels`, so `<TagsAndLabels />` on that page renders the page inside itself until the browser throws "Maximum call stack size exceeded".
- Write docstrings as a short one-line summary, then a blank line, then the details. The summary is one sentence that fits on one line within the 90-character limit: put anything else in the details. Do not add `@param` or `@returns` tags, because TypeScript already shows the types.

  ```ts
  /**
   * Posts grouped by year, newest year first.
   *
   * The loader already sorts posts newest first, so each new year starts a new group.
   */
  ```

  A docstring with only a summary still spans three lines. Never write it on one line as `/** ... */`:

  ```ts
  /**
   * Short teaser for the post list.
   */
  ```

## Commits

- Never put all changes in one large commit. Split them into small commits, one for each change: for example, a new helper, the component that uses it, a post's content, and formatting-only changes each get their own commit.
- Order the commits so the site builds after each one.
- Use the conventional prefixes from the git history: `feat`, `fix`, `chore`, `docs`, `style`.
- Never add a `Co-Authored-By` trailer or any other Claude attribution to commit messages or pull request descriptions. `.claude/settings.json` also turns this attribution off.

## Writing blog posts

- Draft new posts in `docs/drafts/<slug>/index.md`. Drafts are only served in dev, and they never show comments. Move a finished post to `docs/posts/<slug>/index.md`.
- Keep a post's images in an `assets/` folder next to its `index.md`, and link them with relative paths (`./assets/name.webp`). Use WebP.
- To add a caption to an image, put it in quotes as the image title: `![alt text](./assets/name.webp "Caption")`. An image with a title on its own line renders as a figure, with the caption below it. Keep the alt text a description of the image, and use the caption for context that every reader should see.
- Every post needs this frontmatter:
  - `title`: shown on the page, in the post list and in social previews.
  - `description`: one sentence for search results and social previews, up to about 160 characters.
  - `excerpt`: a two- or three-sentence teaser in the author's voice, shown under the title in the home page post list. Write it for someone deciding whether to read the post: what the post covers and why it is worth reading. Do not repeat the description word for word. The build warns about any post without an `excerpt`.
  - `date`: in `YYYY/MM/DD HH:mm` format. The post list sorts and groups posts by this date.
  - `tags`: a short list.
  - `labels`: usually one broad group for the post, such as `Tutorials`. Tags and labels both link to the Tags & Labels page.
- Optional frontmatter: `image` and `imageAlt` for the social preview image, `showComment: false` to turn off comments, and `commentNumber` to pin a post to an existing GitHub Discussion.
- Follow the "AVOID AI language" section of `.claude/references/language.md`. The rest of that file is for issues and specifications.
- Use the `post` skill (`.claude/skills/post/`) to write, rewrite, review and publish posts. It runs the `/blog` skill's research, writing and review agents with this blog's rules. Where `/blog` and this file disagree, follow this file.
- Use title case for H1 and H2 headings, and sentence case for H3 and deeper headings.
- Write headings that say what the section is about. Do not start them with labels such as "The problem:" or "The solution:". Most posts follow the same problem-and-solution order, so these labels repeat across posts and tell the reader nothing; the reader should get that from the body. Write "No Internet, No Power", not "The Problem: The Power Needs Internet".
