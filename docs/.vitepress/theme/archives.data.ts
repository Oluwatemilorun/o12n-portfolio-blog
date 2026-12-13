import type { Post } from './helpers/posts';
import { archivesLoader } from './helpers/posts.archive';

declare const data: Post[];
export { data };

export default archivesLoader;
