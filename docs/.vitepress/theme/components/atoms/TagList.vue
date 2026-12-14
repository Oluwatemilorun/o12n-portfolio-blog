<template>
  <ul class="tag-list">
    <li v-for="tag in tags" :key="tag" class="tag">
      <a :href="termUrl('tag', tag)" :title="`Posts tagged ${tag}`">{{ tag }}</a>
    </li>
  </ul>
</template>

<script lang="ts" setup>
import { termUrl } from "../../helpers/terms";

/**
 * Tag chips that link to the tag's posts on the Tags & Labels page.
 */
const { tags } = defineProps<{ tags: string[] }>();
</script>

<style scoped>
.tag-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  list-style: none;
  margin: 12px 0 0;
  padding: 0;
}
.tag {
  margin-top: 0;
  padding: 2px 10px;
  border-radius: 12px;
  font-size: 12px;
  color: var(--vp-c-text-2);
  background-color: var(--vp-c-default-soft);
}
.tag a {
  font-weight: 400;
  color: inherit;
  text-decoration: none;
  transition: color 0.25s;
}
.tag a:hover {
  color: var(--vp-c-brand-1);
}
</style>
