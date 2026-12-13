import { createContentLoader } from 'vitepress';

import { toPosts, type Post } from './post-loader';

declare const data: Post[];
export { data };

export default createContentLoader('./archives/**/*.md', {
  transform: (data) => toPosts(data, '/archives/'),
});
