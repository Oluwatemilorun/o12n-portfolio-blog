<template>
  <ClientOnly>
    <Layout>

      <!-- <template #home-hero-image>
        <div></div>
      </template> -->

      <template #home-hero-info-before>
        <div v-if="page.relativePath === 'index.md'" class="home-greeting">Hello there. I am,</div>
      </template>

      <!-- <template #home-hero-info-after>
        <div>Learn. Document. Share. </div>
      </template> -->

      <template #home-features-before>
        <WorksHeader v-if="frontmatter.features" />
      </template>

      <template #doc-after>
        <Comment v-if="showComment" :key="md5(page.relativePath)" />
      </template>
      <template #aside-top>
        <ArticleMetadata v-if="frontmatter?.showArticleMetadata ?? true" :article="frontmatter" />
      </template>
    </Layout>
  </ClientOnly>
</template>

<script lang="ts" setup>
  import DefaultTheme from 'vitepress/theme';
  import { computed } from 'vue';
  import { useData } from 'vitepress';
  import md5 from 'blueimp-md5';

  const { Layout } = DefaultTheme;
  const { page, frontmatter } = useData();

  /**
   * Shows the comment section on a page.
   *
   * Comments are on by default. A page turns them off with `showComment: false` in its frontmatter.
   * Drafts never show comments, whatever their frontmatter says.
   */
  const showComment = computed(
    () => !page.value.relativePath.startsWith('drafts/') && (frontmatter.value?.showComment ?? true)
  );
</script>

<style scoped></style>
