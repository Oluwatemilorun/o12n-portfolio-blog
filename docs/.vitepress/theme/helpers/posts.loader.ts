import { createContentLoader } from 'vitepress';

import { toPosts } from './posts';

/**
 * Creates a build-time loader for the posts in a folder under `docs/`.
 *
 * Use it as the default export of a `*.data.ts` file: VitePress only runs data loaders from files with that name.
 */
export function createPostsLoader(folder: string) {
  return createContentLoader(`./${folder}/**/*.md`, {
    transform: (data) => toPosts(data, `/${folder}/`),
  });
}

/**
 * Loads the published posts in `docs/posts/`.
 */
export const postsLoader = createPostsLoader('posts');
