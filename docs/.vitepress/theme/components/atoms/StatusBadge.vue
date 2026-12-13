<template>
  <span class="status-badge" :class="type"><slot /></span>
</template>

<script lang="ts" setup>
/**
 * A small rounded label, such as "Archive" next to a post's date.
 *
 * `type` picks one of the theme's colours: `warning` (the default) or `tip`.
 */
const { type = "warning" } = defineProps<{ type?: "warning" | "tip" }>();
</script>

<style scoped>
.status-badge {
  padding: 0 8px;
  border-radius: 10px;
  font-size: 12px;
  font-weight: 500;
  line-height: 20px;
}
.warning {
  color: var(--vp-c-warning-1);
  background-color: var(--vp-c-warning-soft);
}
.tip {
  color: var(--vp-c-tip-1);
  background-color: var(--vp-c-tip-soft);
}
</style>
