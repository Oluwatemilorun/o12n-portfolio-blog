<template>
  <div class="aside-wrapper">
    <div class="content">
      <div class="outline-title">Got to Year</div>
      <ul class="outline-list">
        <li>
          <a href="#" title="2024" class="outline-link">2024</a>
        </li>
      </ul>
      <div class="outline-title">My Tags</div>
      <Suspense>
        <Tags @click="handleTagClick" style="height: 80%;" />
      </Suspense>
    </div>
  </div>
</template>

<script lang="ts" setup>
const handleTagClick = (tag: string) => {
  console.log(tag);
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
