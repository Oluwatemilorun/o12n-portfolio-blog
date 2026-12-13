<template>
  <div class="home-content">
    <HomeSectionHeader
      :title="title"
      :subtitle="subtitle"
      class="escape-padding home-content-header"
    />
  
    <div class="content">
      <div class="content-container">
        <PostList :posts="posts" />
      </div>
      <div class="aside">
        <div class="aside-container">
          <div class="aside-content">
            <HomeAside />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { data as posts } from "../../posts.data.js";

/**
 * The text of the sticky section header above the post list.
 *
 * The home page uses the defaults. Other pages, such as the posts page, pass their own.
 */
const { title = "Knowledge Base", subtitle = "Learn. Document. Share." } = defineProps<{
  title?: string;
  subtitle?: string;
}>();
</script>

<style scoped>
.home-content {
  margin-top: 64px;
  height: auto;
}
.home-content-header {
  position: sticky;
  top: 0;
  background-color: var(--vp-c-bg);
  z-index: 1;
}
@media (min-width: 960px) {
  .home-content-header {
    top: var(--vp-nav-height);
  }
}
.escape-padding {
  margin: 0 -24px;
}
@media (min-width: 640px) {
  .escape-padding {
    margin: 0 -48px;
  }
}
@media (min-width: 960px) {
  .escape-padding {
    margin: 0 -64px;
  }
}
.content {
  position: relative;
  width: 100%;
}
@media (min-width: 960px) {
  .content-container {
    padding: 0 0 128px;
  }
}
@media (min-width: 1280px) {
  .content-container {
    margin: 0;
    min-width: 640px;
  }
}
.content-container {
  margin: 0 auto;
  min-height: 200px;
  width: 100%;
}
.aside {
  position: relative;
  display: none;
  flex-grow: 1;
  padding-left: 32px;
  width: 100%;
  max-width: 256px;
  height: calc(100vh - var(--vp-nav-height) - 100px);
}
@media (min-width: 1280px) {
  .content {
    display: flex;
    justify-content: center;
  }
  .aside {
    display: block;
  }
}
.aside-container {
  position: sticky;
  top: calc(var(--vp-nav-height) * 2);
  padding-top: 48px;
  width: 224px;
  /* height: 100%; */
  overflow-x: hidden;
  overflow-y: auto;
  scrollbar-width: none;
}
.aside-container::-webkit-scrollbar {
  display: none;
}
.aside-content {
  display: flex;
  flex-direction: column;
  padding-bottom: 32px;
}
</style>
