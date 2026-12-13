/**
 * Data loader for the archived posts in `docs/archives/`.
 *
 * VitePress only runs a data loader from a file whose name ends in `.data.ts`, so this file only
 * re-exports the loader from `helpers/posts.archive.ts`. Import `data` from here to get the posts.
 */
import type { Post } from './helpers/posts';
import { archivesLoader } from './helpers/posts.archive';

declare const data: Post[];
export { data };

export default archivesLoader;
