/**
 * Per-page Open Graph / Twitter card tags.
 *
 * A page sets its social preview image in frontmatter:
 *
 *   image: ./assets/hero.webp        # relative to the page's own folder
 *   imageAlt: Describe the image     # optional
 *
 * Relative images get hashed filenames when Vite bundles them, so no fixed URL can point at them.
 * {@link copyOgImages} copies each one to `/{@link OG_DIR}/<page-path>.<ext>` in the build output
 * instead, and {@link ogHead} points the tags there.
 * 
 * Absolute paths (`/img/x.png`, served from docs/public) and full URLs are used as-is. Pages without
 * `image` fall back to the site-wide image.
 */

import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import type { HeadConfig, SiteConfig, TransformContext } from "vitepress";

import { metaData } from "./constant";

const OG_DIR = "posts";

/**
 * Checks whether an image path is relative.
 *
 * Relative means relative to the page's own folder.
 * Full URLs, protocol-relative URLs (`//cdn...`) and root paths (`/img/...`) are not.
 */
const isRelative = (src: string) =>
  !/^(https?:)?\/\//.test(src) && !src.startsWith("/");

/**
 * Builds the output path for a page's OG image.
 *
 * The path is relative to the build folder.
 * The page's path, minus `index.md` or `.md`, becomes the file name, and the image keeps its extension.
 * The site root (`index.md`) becomes `index`.
 *
 * `posts/my-post/index.md` + `./assets/hero.webp` -> `<OG_DIR>/posts/my-post.webp`
 */
function ogImageFile(relativePath: string, image: string) {
  const page =
    relativePath.replace(/\/?index\.md$/, "").replace(/\.md$/, "") || "index";

  return `${OG_DIR}/${page}${path.extname(image)}`;
}

/**
 * Builds a page's canonical URL.
 *
 * The URL comes from the page's source path and is used for the `og:url` tag.
 * Folder pages end with a trailing slash. Single-file pages have no `.html`, to match `cleanUrls`.
 *
 * `posts/my-post/index.md` -> `https://site/posts/my-post/`
 * `posts/my-post.md`       -> `https://site/posts/my-post`
 */
function pageUrl(relativePath: string) {
  const postSlug = relativePath.replace(/index\.md$/, "").replace(/\.md$/, "");
  return `${metaData.site}/${postSlug}`;
}

/**
 * Resolves a page's OG image URL.
 *
 * Turns the frontmatter `image` into the absolute URL used in the OG and Twitter tags:
 *
 * - Missing or not a string: the site-wide default image.
 * - Full `http(s)` URL: used as-is.
 * - Root path (`/img/x.png`, served from docs/public): prefixed with the site URL.
 * - Relative path: the copy that `copyOgImages` writes at build time.
 */
function imageUrl(relativePath: string, image: unknown) {
  if (typeof image !== "string" || !image) {
    return metaData.image;
  }

  if (/^https?:\/\//.test(image)) {
    return image;
  }

  if (image.startsWith("/")) {
    return `${metaData.site}${image}`;
  }

  return `${metaData.site}/${ogImageFile(relativePath, image)}`;
}

/**
 * Builds a page's Open Graph and Twitter card tags.
 *
 * Use it from VitePress's `transformHead` hook.
 * Posts get `og:type` `article`, and every other page gets `website`.
 * Frontmatter `title` and `description` override the page defaults, except on the home page,
 * which always uses the site title. Alt-text tags are added only when the page sets `imageAlt`.
 */
export function ogHead({
  pageData,
  title,
  description,
}: TransformContext): HeadConfig[] {
  const fm = pageData.frontmatter;
  const isPost =
    /^posts\/.+/.test(pageData.relativePath) &&
    pageData.relativePath !== "posts/index.md";
  const isHome = pageData.relativePath === "index.md";
  const image = imageUrl(pageData.relativePath, fm.image);

  const tags: HeadConfig[] = [
    ["meta", { property: "og:type", content: isPost ? "article" : "website" }],
    // The home page's frontmatter title is its hero heading, so it uses the site title instead.
    [
      "meta",
      {
        property: "og:title",
        content: isHome ? metaData.title : fm.title || title,
      },
    ],
    [
      "meta",
      { property: "og:description", content: fm.description || description },
    ],
    ["meta", { property: "og:url", content: pageUrl(pageData.relativePath) }],
    ["meta", { property: "og:image", content: image }],
    ["meta", { name: "twitter:card", content: "summary_large_image" }],
    ["meta", { name: "twitter:image", content: image }],
  ];

  if (fm.imageAlt) {
    tags.push(["meta", { property: "og:image:alt", content: fm.imageAlt }]);
    tags.push(["meta", { name: "twitter:image:alt", content: fm.imageAlt }]);
  }

  return tags;
}

/**
 * Copies relative OG images into the build output.
 *
 * Each page's relative frontmatter `image` is copied to a fixed path with no hash,
 * so the URLs that `ogHead` writes point at real files. Use it from VitePress's `buildEnd` hook.
 *
 * Pages with no image, or with a URL or root path as the image, are skipped.
 * The build fails with the page name if an image file cannot be copied, so a missing image is caught early.
 */
export async function copyOgImages(siteConfig: SiteConfig) {
  for (const page of siteConfig.pages) {
    const src = path.join(siteConfig.srcDir, page);
    const { data } = matter(await fs.readFile(src, "utf8"));

    if (typeof data.image !== "string" || !isRelative(data.image)) {
      continue;
    }

    const from = path.resolve(path.dirname(src), data.image);
    const to = path.join(siteConfig.outDir, ogImageFile(page, data.image));

    try {
      await fs.mkdir(path.dirname(to), { recursive: true });
      await fs.copyFile(from, to);
    } catch (err) {
      throw new Error(
        `og image for ${page}: cannot copy "${data.image}" (${(err as Error).message})`,
      );
    }
  }
}
