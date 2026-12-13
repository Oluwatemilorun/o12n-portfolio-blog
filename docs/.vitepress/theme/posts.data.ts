/**
 * Data loader for the published posts in `docs/posts/`.
 *
 * VitePress only runs a data loader from a file whose name ends in `.data.ts`, so this file only
 * re-exports the loader from `helpers/posts.loader.ts`. Import `data` from here to get the posts.
 */
import type { Post } from './helpers/posts';
import { postsLoader } from './helpers/posts.loader';

declare const data: Post[];
export { data };

export default postsLoader;
