import { createPostsLoader } from './posts.loader';

/**
 * Loads the archived posts in `docs/archives/`, built the same way as the published posts.
 */
export const archivesLoader = createPostsLoader('archives');
