import type { Post } from './helpers/posts';
import { postsLoader } from './helpers/posts.loader';

declare const data: Post[];
export { data };

export default postsLoader;
