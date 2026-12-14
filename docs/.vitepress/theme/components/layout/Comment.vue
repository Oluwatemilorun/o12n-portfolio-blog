<template>
  <div class="comment-wrapper" :data-theme="isDark ? 'dark' : 'light'">
    <Gitalk :options="options" />
  </div>
</template>

<script lang="ts" setup>
import type { GitalkOptions } from '@aifire/gitalk'
import { Gitalk } from '@aifire/gitalk-vue'
import { useData } from 'vitepress'
import { computed } from 'vue'

import '@aifire/gitalk/style.css'

import { gitalk, site } from '../../../config/constant'

const { page, frontmatter, isDark } = useData()

const options = computed<GitalkOptions>(() => {
  const discussionBody = `Comments and discussions for [${frontmatter.value.title || page.value.title}](${site}/${page.value.relativePath.replace(/(index)?\.md$/, '')}) post.`

  return {
    ...gitalk,
    // A post's thread is found by `number` if pinned in frontmatter (`commentNumber`),
    // otherwise by a discussion whose title equals the post title or this id.
    number: frontmatter.value.commentNumber,
    id: page.value.relativePath.replace(/\.md$/, ''),
    title: frontmatter.value.title || page.value.title,
    body: discussionBody,
    language: 'en',
    createIssueManually: false,
    mode: 'inline',
    maxHeight: null,
  }
})
</script>

<style scoped>
.comment-wrapper {
  margin-top: 48px;
}
</style>
