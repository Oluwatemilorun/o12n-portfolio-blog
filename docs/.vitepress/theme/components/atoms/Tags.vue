<template>
  <div id="wordcloud-container"></div>
</template>

<script lang="ts" setup>
import { computed, onMounted, onBeforeUnmount } from "vue";

import { data as publishedPosts } from "../../posts.data.js";
import { countTerms, type Term } from "../../helpers/posts";

const { WordCloud } = await import("@antv/g2plot");

/**
 * The words in the cloud, sized by their count.
 *
 * Defaults to the tags of the published posts.
 */
const { terms = countTerms(publishedPosts, "tags") } = defineProps<{ terms?: Term[] }>();

const tags = computed(() => terms.map(({ name, count }) => ({ name, value: count })));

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
