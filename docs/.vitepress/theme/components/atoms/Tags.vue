<template>
  <div id="wordcloud-container"></div>
</template>

<script lang="ts" setup>
import { computed, onMounted, onBeforeUnmount } from "vue";

import { data as publishedPosts } from "../../posts.data.js";
import { countTerms, type Post } from "../../helpers/posts";

const { WordCloud } = await import("@antv/g2plot");

/** The posts whose tags fill the cloud. Defaults to the published posts. */
const { posts = publishedPosts } = defineProps<{ posts?: Post[] }>();

const tags = computed(() =>
  countTerms(posts, "tags").map(({ name, count }) => ({ name, value: count }))
);

const emit = defineEmits(["click"]);

let wordCloud;
onMounted(() => {
  wordCloud = new WordCloud("wordcloud-container", {
    data: tags.value,
    wordField: "name",
    weightField: "value",
    colorField: "name",
    spiral: "rectangular",
    renderer: "svg",
    wordStyle: {
      fontFamily: "Verdana",
      fontSize: [14, 35],
      rotation: 0,
    },
  });

  wordCloud.on("element:click", (args) => {
    const data = args.data.data.datum
    
    emit("click", data.name)
  });

  wordCloud.render();
});

onBeforeUnmount(() => {
  wordCloud.destroy();
});
</script>
