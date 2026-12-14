<template>
  <div class="aside-wrapper">
    <div class="content">
      <template v-if="groups.length">
        <div class="outline-title">Go to Year</div>
        <ul class="outline-list">
          <li v-for="{ year, posts } in groups" :key="year">
            <a
              :href="`#year-${year}`"
              :title="`${year}: ${posts.length} ${posts.length === 1 ? 'post' : 'posts'}`"
              class="outline-link"
            >
              {{ year }} <span class="outline-count">({{ posts.length }})</span>
            </a>
          </li>
        </ul>
      </template>
      <div class="outline-title">My Tags</div>
      <Suspense>
        <Tags style="height: 80%" @click="handleTagClick" />
      </Suspense>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { useRouter } from 'vitepress'

import { groupPostsByYear } from '../../helpers/posts'
import { termUrl } from '../../helpers/terms'
import { data as publishedPosts } from '../../posts.data.js'

/**
 * Years that have posts, newest first.
 *
 * Each year links to its heading in PostList.
 */
const groups = groupPostsByYear(publishedPosts)

const router = useRouter()

/**
 * Opens the Tags & Labels page with the clicked tag picked.
 */
const handleTagClick = (tag: string) => {
  router.go(termUrl('tag', tag))
}
</script>

<style scoped>
.aside-wrapper {
  display: flex;
  flex-direction: column;
  flex-grow: 1;
}
.content {
  position: relative;
  border-left: 1px solid var(--vp-c-divider);
  padding-left: 16px;
  font-size: 13px;
  font-weight: 500;
}
.outline-title {
  line-height: 32px;
  font-size: 14px;
  font-weight: 600;
}
.outline-link {
  display: block;
  line-height: 32px;
  font-size: 14px;
  font-weight: 400;
  color: var(--vp-c-text-2);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: color 0.5s;
  text-decoration: none;
}
.outline-count {
  color: var(--vp-c-text-3);
}
.outline-link:hover,
.outline-link.active {
  color: var(--vp-c-text-1);
  transition: color 0.25s;
}
.outline-list {
  list-style: none;
  margin: 10px 0;
  padding: 0;
}
</style>
