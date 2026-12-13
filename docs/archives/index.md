---
title: Archives
showComment: false
---

<script setup>
import { data as posts } from '../.vitepress/theme/archives.data.ts'
</script>

# Archives

Posts moved out of the main list on the home page.

<PostList :posts="posts" />
