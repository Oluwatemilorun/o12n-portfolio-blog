import type { PageData } from 'vitepress';

import { projects } from './projects';

/**
 * Folders whose pages are posts.
 */
const POST_FOLDERS = ['posts', 'drafts', 'archives'];

/**
 * Whether a page is a post that people read.
 *
 * A post is any page inside one of `POST_FOLDERS`, either `<slug>/index.md` or a single `<slug>.md` file.
 * Each folder's own `index.md`, such as the archives listing page, is not a post.
 */
function isPostPage(relativePath: string) {
  const [folder, ...rest] = relativePath.split('/');
  return POST_FOLDERS.includes(folder) && rest.join('/') !== 'index.md';
}

/**
 * Shows the article metadata and the last updated footer only on posts.
 *
 * Every other page gets `showArticleMetadata: false`, so the theme hides the metadata in the aside
 * and under the title, and loses its last updated time, so the doc footer hides that line.
 * A post can still hide its metadata with `showArticleMetadata: false` in its frontmatter.
 */
function limitMetadataToPosts(pageData: PageData) {
  if (isPostPage(pageData.relativePath)) return;

  pageData.frontmatter.showArticleMetadata = false;
  pageData.lastUpdated = undefined;
}

/**
 * Gives a page the project cards when its frontmatter sets `projects: true`.
 *
 * The default theme shows `features` from the frontmatter as cards on pages with `layout: home`.
 */
function addProjects(pageData: PageData) {
  if (pageData.frontmatter.projects) pageData.frontmatter.features = projects;
}

/**
 * Changes each page's data before VitePress renders it.
 *
 * Use it from VitePress's `transformPageData` hook, which runs after VitePress reads the time from git.
 */
export function transformPageData(pageData: PageData) {
  limitMetadataToPosts(pageData);
  addProjects(pageData);
}
