---
name: post
description: Write, rewrite, review or publish a post for this blog. Use when the user asks to draft a new post, rewrite or edit a draft in docs/drafts/, review a post, add images or diagrams to a post, or move a draft to docs/posts/. Runs the /blog skill's research, writing and review agents and scripts with this blog's rules, and covers the folder layout, frontmatter, WebP images, captions, side-by-side blocks and Mermaid diagrams.
---

# Post

Write and maintain posts for this VitePress blog. This skill uses the `/blog` skill's references, agents and scripts for research, writing and review, and adds this blog's own rules on top.

## Which rules win

1. The "Writing blog posts" section of `CLAUDE.md` and this skill.
2. The "AVOID AI language" section of `.claude/references/language.md`. The rest of that file is for issues and specifications, so do not apply it to posts.
3. The `/blog` skill and its references.

When `/blog` asks for something these rules do not allow, follow these rules. `/blog` is built for SEO articles, and this blog is a personal blog. So leave out:

- the Key Takeaways box, FAQ sections and JSON-LD schema (`docs/.vitepress/config/og.ts` already writes the social preview tags)
- the delivery contract: the `D/S.md` draft folder, HTML and PDF rendering, the 1200x630 hero check and the review nonce. Write straight to the post's `index.md`
- stock images and paid AI images, unless the author asks for them
- the readability targets that clash with plain writing: the Flesch range, the share of transition words, and bold "**X** is" definitions
- information-gain markers (`<!-- [PERSONAL EXPERIENCE] -->` and the like)

## Paths

The `/blog` agents need absolute paths to its references. Resolve them from `$HOME` each time, because the paths differ on each machine:

- `blog_reference_root`: `$HOME/.claude/skills/blog/references`
- `blog_template_root`: `$HOME/.claude/skills/blog/templates`
- `BLOG_SCRIPT_DIR`: `$HOME/.claude/scripts`

If `$HOME/.claude/skills/blog` does not exist, tell the author that `/blog` is not installed and continue with the steps below without its agents and scripts.

## Steps

1. **Find or create the draft.** New posts go in `docs/drafts/<slug>/index.md`, with images in `docs/drafts/<slug>/assets/`. Use a lowercase, hyphenated slug, because the slug is the URL.
2. **Read what the author gave you.** Read the draft and look at every image in `assets/`, so you can write alt text and place each image next to the text it belongs to. Ask for anything only the author knows, such as the names of people in a photo.
3. **Plan the post.** For a new post with only a topic, run `/blog outline <topic>` or `/blog brief <topic>` and agree on the outline with the author. For a rewrite, read the post's current state with the analyzer (step 7) and list the changes you plan to make. Wait for the author to approve a big change in structure.
4. **Research the facts.** Send the `blog-researcher` agent the facts the post needs: product details, company pages, numbers. Ask it for the official page for each one. Only state what a page says, and link it. Mark anything only the author can tell, such as the story of a trip, with `<!-- TODO: ... -->` instead of inventing it.
5. **Write.** Read these `/blog` references before writing:
   - `content-rules.md` for structure and paragraph pacing
   - `eeat-signals.md` for showing first-hand experience: what the author did, saw and decided, and why
   - `ai-slop-detection.md` and `editorial-heuristics.md` for prose problems to avoid

   Write the post yourself, or send the `blog-writer` agent the outline, the research, the author's own paragraphs, the reference roots and the rules from "Which rules win". The agent cannot write files, so it returns the text and you save it. Keep the author's own paragraphs and voice where they asked you to.
6. **Add images and diagrams.** Convert images to WebP and use the features in "Markdown features" below.
7. **Review.** Run the checks, fix what they find, and run them again until nothing important is left:
   - `python3 "$BLOG_SCRIPT_DIR/analyze_blog.py" <file> -f markdown` scores the post and lists issues.
   - `python3 "$BLOG_SCRIPT_DIR/cognitive_load.py" <file> --format markdown` shows which sections are hardest to read.
   - The `blog-reviewer` agent: send it the file path, the reference roots and the rules from "Which rules win". It scores the post and lists issues by severity (P0 to P3). Fix every P0 and P1.
   - The `blog-seo` agent: checks the title, description, excerpt and heading order.

   Treat the scores as advice, not a target. Ignore issues about the things this skill leaves out, such as schema, FAQ sections or the Flesch range.
8. **Fill in the frontmatter** described in `CLAUDE.md`. Use `image: ./assets/hero.webp` and `imageAlt` when the post has a hero image.
9. **Tell the author what to check.** List every fact or detail you assumed, every TODO you left, and the review issues you chose not to fix, with the reason.

Before publishing, run `/blog factcheck <file>` to check every claim against its linked page. To publish, move the folder from `docs/drafts/<slug>/` to `docs/posts/<slug>/` and update the `date`. Commit the post's content separately from any theme or config change, as `CLAUDE.md` describes. After publishing, `/blog repurpose <file>` drafts posts for LinkedIn, X and other sites.

## Images

Convert images to WebP in the post's `assets/` folder:

```sh
cwebp -quiet -q 80 <input> -o <name>.webp
```

Add `-resize 1600 0` for photos wider than 1600 pixels. Use short, lowercase, hyphenated file names. Delete the originals once the post uses the WebP files, and delete any image the post no longer uses.

## Headings

- Use title case for H1 and H2, and sentence case for H3 and deeper headings.
  - Title case: capitalize every word except articles, short conjunctions and short prepositions (`a`, `an`, `the`, `and`, `but`, `or`, `for`, `of`, `in`, `on`, `to`, `at`, `by`, `with`), unless the word comes first or last. Example: `## Sharing One Starlink Connection with the Community`.
  - Sentence case: capitalize only the first word and proper names. Example: `### How a page finds its discussion`.
  - Keep the spelling of names and products as they are: `Wi-Fi`, `PoE`, `TP-Link`, `iPhone`.
- Headings say what the section is about. Do not start them with labels such as "The problem:" or "The solution:".

## Markdown features

The site config in `docs/.vitepress/config/` adds these on top of standard markdown.

### Captions

Put the caption in quotes as the image title. An image with a title on its own line renders as a figure with the caption below it.

```md
![Three men standing in front of a mud-brick house](./assets/friends.webp "L-R Isaac, Matthew and Feranmi")
```

Alt text describes the image for people who cannot see it. The caption gives context that every reader should see, such as names or what the photo shows. When people are in a photo, ask the author for their names and the order they stand in.

### Image and text side by side

Wrap an image on its own line and some text in a `side-by-side` block. Whichever comes first goes on the left. On small screens the two stack.

```md
::: side-by-side
![An Okra inverter mounted on a mud wall](./assets/okra-inverter.webp "An Okra inverter in one of the homes")

Each household's inverter only switches on after the household pays.
:::
```

Use it for a photo of a device next to the paragraph that explains it. Keep the text short, about one paragraph, so it does not run far below the image.

### Diagrams

Mermaid diagrams render from fenced `mermaid` code blocks. Use `flowchart TB` (top to bottom), because a left-to-right chart shrinks its text to fit the column width. Put line breaks in long node labels with `<br/>`.

````md
```mermaid
flowchart TB
    dish["Starlink dish"] --> router["Starlink router"]
    router -- Ethernet --> beacon["Okra beacon<br/>(solar payments)"]
```
````

### Maths

`markdown-it-mathjax3` turns LaTeX into SVG when the page is built, so readers do not need to load a script. Put inline maths between single dollar signs, and a block equation between double dollar signs on their own lines:

```md
If $n$ people share a connection of $B$ Mbps, each person gets about $B / n$ Mbps at busy times.

$$
\text{speed per user} = \frac{\text{Starlink download speed}}{\text{users online at the same time}}
$$
```

Use it when a formula explains the point better than a sentence, such as a calculation the reader can repeat with their own numbers. Explain each symbol in the text around it. Write a dollar sign for money as `\$`, so MathJax does not read it as the start of a formula.

### Other features

- Footnotes: `text[^1]` and `[^1]: The note.`
- VitePress containers: `::: tip`, `::: warning`, `::: details`.

## Checking the post

Drafts are left out of `npm run build`, so a build does not check them. Run `npm run dev` and open the draft to check that diagrams, captions and side-by-side blocks render, then stop the dev server.
