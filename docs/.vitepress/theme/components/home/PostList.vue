<template>
  <div v-if="groups.length" class="post-groups">
    <section v-for="group in groups" :key="group.year" class="post-group">
      <h3 :id="`year-${group.year}`" class="post-year">
        {{ group.year }}
        <span class="post-year-count">
          {{ group.posts.length }}
          {{ group.posts.length === 1 ? "post" : "posts" }}
        </span>
      </h3>
      <ul class="post-list">
        <li v-for="post in group.posts" :key="post.url" class="post">
          <div class="post-meta">
            <time
              class="post-date"
              :datetime="new Date(post.date.time).toISOString()"
            >
              {{ post.date.string }}
            </time>
            <span v-if="isArchived(post)" class="post-badge">Archive</span>
          </div>
          <h4 class="post-title">
            <a :href="withBase(post.url)">{{ post.title }}</a>
          </h4>
          <p v-if="post.excerpt || post.description" class="post-description">
            {{ post.excerpt || post.description }}
          </p>
          <ul v-if="post.tags.length" class="post-tags">
            <li v-for="tag in post.tags" :key="tag" class="post-tag">
              <a :href="termUrl('tag', tag)" :title="`Posts tagged ${tag}`">{{ tag }}</a>
            </li>
          </ul>
        </li>
      </ul>
    </section>
  </div>
  <p v-else class="post-empty">No posts yet.</p>
</template>

<script lang="ts" setup>
import { computed } from "vue";
import { withBase } from "vitepress";

import { groupPostsByYear, isArchived, type Post } from "../../helpers/posts";
import { termUrl } from "../../helpers/terms";

const props = defineProps<{ posts: Post[] }>();

/** Posts grouped by year, newest year first. */
const groups = computed(() => groupPostsByYear(props.posts));
</script>

<style scoped>
.post-groups {
  padding-top: 16px;
}
.post-year {
  display: flex;
  align-items: baseline;
  gap: 12px;
  margin: 32px 0 0;
  font-size: 24px;
  font-weight: 700;
  scroll-margin-top: calc(var(--vp-nav-height) + 140px);
}
.post-year-count {
  font-size: 14px;
  font-weight: 500;
  color: var(--vp-c-text-2);
}
.post-list {
  list-style: none;
  margin: 0;
  padding: 0;
}
.post {
  padding: 24px 0;
  border-bottom: 1px solid var(--vp-c-divider);
}
.post:last-child {
  border-bottom: none;
}
.post-meta {
  display: flex;
  align-items: center;
  gap: 8px;
}
.post-badge {
  padding: 0 8px;
  border-radius: 10px;
  font-size: 12px;
  font-weight: 500;
  line-height: 20px;
  color: var(--vp-c-warning-1);
  background-color: var(--vp-c-warning-soft);
}
.post-date {
  font-size: 13px;
  color: var(--vp-c-text-2);
}
.post-title {
  margin: 4px 0 0;
  font-size: 20px;
  font-weight: 600;
  line-height: 1.4;
}
.post-title a {
  color: var(--vp-c-text-1);
  text-decoration: none;
  transition: color 0.25s;
}
.post-title a:hover {
  color: var(--vp-c-brand-1);
}
.post-description {
  margin: 8px 0 0;
  font-size: 15px;
  line-height: 1.6;
  color: var(--vp-c-text-2);
}
.post-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  list-style: none;
  margin: 12px 0 0;
  padding: 0;
}
.post-tag {
  margin-top: 0;
  padding: 2px 10px;
  border-radius: 12px;
  font-size: 12px;
  color: var(--vp-c-text-2);
  background-color: var(--vp-c-default-soft);
}
.post-tag a {
  font-weight: 400;
  color: inherit;
  text-decoration: none;
  transition: color 0.25s;
}
.post-tag a:hover {
  color: var(--vp-c-brand-1);
}
.post-empty {
  padding: 32px 0;
  color: var(--vp-c-text-2);
}
</style>
