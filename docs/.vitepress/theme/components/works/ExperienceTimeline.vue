<template>
  <ol class="timeline">
    <li
      v-for="job in jobs"
      :key="`${job.company} ${job.start}`"
      class="job"
      :class="{ current: !job.end }"
    >
      <div class="meta">
        <span class="period">{{ job.start }} – {{ job.end ?? 'Present' }}</span>
        <StatusBadge v-if="job.remote" type="tip">Remote</StatusBadge>
        <StatusBadge v-if="job.partTime">Part-time</StatusBadge>
      </div>
      <h3 class="company">
        <a v-if="job.url" :href="job.url" target="_blank" rel="noreferrer">{{
          job.company
        }}</a>
        <template v-else>{{ job.company }}</template>
      </h3>
      <div class="role">
        {{ job.role }}<span class="location"> · {{ job.location }}</span>
      </div>
      <p class="summary">{{ job.summary }}</p>
      <ul v-if="job.highlights?.length" class="highlights">
        <li v-for="highlight in job.highlights" :key="highlight">{{ highlight }}</li>
      </ul>
      <TagList v-if="job.stack?.length" :tags="job.stack" />
    </li>
  </ol>
  <Suspense v-if="stack.length">
    <Tags
      :terms="stack"
      class="stack-cloud"
      @click="(name: string) => router.go(termUrl('tag', name))"
    />
  </Suspense>
</template>

<script lang="ts" setup>
import { useRouter } from 'vitepress'

import { countTerms } from '../../helpers/posts'
import { termUrl } from '../../helpers/terms'

/**
 * One job on the timeline.
 *
 * `start` and `end` are shown as written, such as `Jan 2022`. A job without `end` is the
 * current one. With `url`, the company name links to that site in a new tab.
 * `remote: true` adds a Remote badge, and `partTime: true` adds a Part-time badge.
 * `stack` lists the technologies and tools used, shown as tags that link to the Tags &
 * Labels page.
 */
interface Job {
  company: string
  url?: string
  role: string
  location: string
  remote?: boolean
  partTime?: boolean
  start: string
  end?: string
  summary: string
  highlights?: string[]
  stack?: string[]
}

/**
 * Jobs in the order to show them, newest first.
 */
const { jobs } = defineProps<{ jobs: Job[] }>()

/**
 * Every job's stack in one word cloud, sized by how many jobs used each technology.
 */
const stack = countTerms(jobs, 'stack')

const router = useRouter()
</script>

<style scoped>
.stack-cloud {
  max-width: 768px;
  height: 220px;
  margin-top: 48px;
}
.timeline {
  position: relative;
  max-width: 768px;
  margin: 0;
  padding: 0 0 0 32px;
  list-style: none;
}
/* The line that joins the dots */
.timeline::before {
  content: '';
  position: absolute;
  top: 8px;
  bottom: 8px;
  left: 6px;
  width: 2px;
  background-color: var(--vp-c-divider);
}
.job {
  position: relative;
  padding-bottom: 40px;
}
.job:last-child {
  padding-bottom: 0;
}
.job::before {
  content: '';
  position: absolute;
  top: 4px;
  left: -32px;
  width: 14px;
  height: 14px;
  border: 2px solid var(--vp-c-brand-1);
  box-sizing: border-box;
  border-radius: 50%;
  background-color: var(--vp-c-bg);
}
.job.current::before {
  background-color: var(--vp-c-brand-1);
}
.meta {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 22px;
}
.period {
  color: var(--vp-c-text-2);
  font-family: var(--vp-font-family-mono);
  font-size: 13px;
  line-height: 22px;
}
.company {
  margin: 4px 0 0;
  color: var(--vp-c-text-1);
  font-size: 18px;
  font-weight: 600;
  line-height: 1.4;
}
.company a {
  color: inherit;
  text-decoration: none;
  transition: color 0.25s;
}
.company a:hover {
  color: var(--vp-c-brand-1);
}
.role {
  color: var(--vp-c-text-1);
  font-size: 15px;
  font-weight: 500;
  line-height: 24px;
}
.location {
  color: var(--vp-c-text-2);
  font-weight: 400;
}
.summary,
.highlights {
  margin: 12px 0 0;
  color: var(--vp-c-text-2);
  font-size: 15px;
  line-height: 1.6;
}
.highlights {
  padding-left: 18px;
  list-style: disc;
}
.highlights li + li {
  margin-top: 6px;
}
</style>
