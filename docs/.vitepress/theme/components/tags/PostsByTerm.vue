<template>
  <div class="posts-by-term" @click="onLinkClick">
    <Suspense>
      <Tags
        :terms="tags"
        class="tag-cloud"
        @click="(name: string) => select({ kind: 'tag', name })"
      />
    </Suspense>

    <section class="term-group">
      <h2 class="term-group-title">Labels</h2>
      <ul v-if="labels.length" class="term-list">
        <li v-for="label in labels" :key="label.name">
          <a
            :href="termUrl('label', label.name)"
            class="term"
            :class="{ active: isSelected('label', label.name) }"
            :aria-current="isSelected('label', label.name) ? 'page' : undefined"
          >
            {{ label.name }}
            <span class="term-count">{{ label.count }}</span>
          </a>
        </li>
      </ul>
      <p v-else class="term-empty">No labels yet.</p>
    </section>

    <section v-if="selected" class="results">
      <div class="results-header">
        <h2 class="results-title">{{ resultsTitle }}</h2>
        <a :href="withBase(TERMS_PAGE)" class="results-clear">Clear</a>
      </div>
      <PostList :posts="filteredPosts" />
    </section>
    <p v-else class="results-hint">
      Pick a tag in the cloud or a label to see its posts.
    </p>
  </div>
</template>

<script lang="ts" setup>
import { withBase } from 'vitepress'
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

import { data as archivedPosts } from '../../archives.data.js'
import { countTerms } from '../../helpers/posts'
import {
  readSelectedTerm,
  type SelectedTerm,
  type TermKind,
  TERMS_PAGE,
  termUrl,
} from '../../helpers/terms'
import { data as publishedPosts } from '../../posts.data.js'

/**
 * Published and archived posts together, newest first.
 */
const allPosts = [...publishedPosts, ...archivedPosts].sort(
  (a, b) => b.date.time - a.date.time,
)

/**
 * Tags shown in the tag cloud.
 */
const tags = countTerms(allPosts, 'tags')

/**
 * Labels shown as chips.
 *
 * Tags are picked from the tag cloud instead.
 */
const labels = countTerms(allPosts, 'labels')

/**
 * The tag or label picked in the URL, such as `?tag=Vue` or `?label=Tutorials`.
 */
const selected = ref<SelectedTerm | null>(null)

/**
 * Posts with the picked tag or label.
 *
 * Empty when nothing is picked.
 */
const filteredPosts = computed(() => {
  const term = selected.value
  if (!term) {
    return []
  }

  const field = term.kind === 'tag' ? 'tags' : 'labels'
  return allPosts.filter((post) => post[field].includes(term.name))
})

const resultsTitle = computed(() => {
  const term = selected.value
  if (!term) {
    return ''
  }

  const count = filteredPosts.value.length
  const noun = count === 1 ? 'post' : 'posts'
  const verb = term.kind === 'tag' ? 'tagged' : 'labelled'
  return `${count} ${noun} ${verb} “${term.name}”`
})

function isSelected(kind: TermKind, name: string) {
  return selected.value?.kind === kind && selected.value.name === name
}

/**
 * Picks a term and puts it in the URL.
 *
 * The URL lets the page be shared and makes the back button work.
 */
function select(term: SelectedTerm | null) {
  selected.value = term
  const url = term ? termUrl(term.kind, term.name) : withBase(TERMS_PAGE)

  if (url !== location.pathname + location.search) {
    history.pushState({}, '', url)
  }
}

/**
 * Handles clicks on links to this page.
 *
 * These include the term chips and the tags in the post list.
 * The VitePress router doesn't reload a page when only its query string changes, so this
 * reads the new term itself. It cancels the click, and the router then leaves the link
 * alone. Clicks with a modifier key still open the link the usual way, for example in a
 * new tab.
 */
function onLinkClick(event: MouseEvent) {
  if (
    event.button !== 0 ||
    event.ctrlKey ||
    event.metaKey ||
    event.shiftKey ||
    event.altKey
  ) {
    return
  }

  const link = (event.target as Element).closest('a')
  if (!link) {
    return
  }

  const url = new URL(link.href)
  if (url.origin !== location.origin || url.pathname !== withBase(TERMS_PAGE)) {
    return
  }

  event.preventDefault()
  select(readSelectedTerm(url.search))
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

/**
 * Reads the term again when the back or forward button changes the URL.
 */
function onPopState() {
  selected.value = readSelectedTerm(location.search)
}

onMounted(() => {
  selected.value = readSelectedTerm(location.search)
  window.addEventListener('popstate', onPopState)
})

onBeforeUnmount(() => {
  window.removeEventListener('popstate', onPopState)
})
</script>

<style scoped>
.tag-cloud {
  height: 220px;
}
.term-group {
  margin-top: 24px;
  padding: 16px 20px 20px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
}
.term-group-title,
.results-title {
  margin: 0;
  padding: 0;
  border: none;
  font-size: 16px;
  font-weight: 600;
  letter-spacing: normal;
  line-height: 24px;
}
.term-list {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  list-style: none;
  margin: 12px 0 0;
  padding: 0;
}
.term-list li {
  margin: 0;
}
.term {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 14px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 16px;
  font-size: 14px;
  font-weight: 400;
  color: var(--vp-c-text-1);
  text-decoration: none;
  transition:
    color 0.25s,
    border-color 0.25s;
}
.term:hover,
.term.active {
  color: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-1);
}
.term-count {
  font-size: 12px;
  color: var(--vp-c-text-2);
}
.term.active .term-count {
  color: var(--vp-c-brand-1);
}
.term-empty {
  margin: 12px 0 0;
  color: var(--vp-c-text-2);
}
.results {
  margin-top: 40px;
}
.results-header {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 16px;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--vp-c-divider);
}
.results-hint {
  margin-top: 40px;
  color: var(--vp-c-text-2);
}
.results-clear {
  font-size: 14px;
  white-space: nowrap;
}
</style>
