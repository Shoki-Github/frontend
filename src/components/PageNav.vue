<script setup>
import { computed } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { publishedCaseStudies } from '../data/caseStudies'
import { insights } from '../data/insights'
import { sectors } from '../data/siteContent'
import { serviceLines } from '../data/serviceLines'
import { toolkitGuides } from '../data/toolkitGuides'

// Back / Next bar shown above the footer on every page, so visitors can move
// through the site without returning to the home page.
// - Detail pages step through their own collection (services, sectors,
//   case studies, insights, toolkit guides), with "All …" as the way back up.
// - Main pages step through the menu order.
const route = useRoute()
const router = useRouter()

const mainPages = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About' },
  { path: '/services', label: 'Services' },
  { path: '/dira-2050', label: 'Dira 2050' },
  { path: '/ai-opportunities', label: 'AI for MEL' },
  ...(publishedCaseStudies.length >= 2 ? [{ path: '/case-studies', label: 'Case Studies' }] : []),
  { path: '/courses-and-tools', label: 'Courses & Tools' },
  { path: '/insights', label: 'Insights' },
  { path: '/toolkit', label: 'MEL Toolkit' },
  { path: '/contact', label: 'Contact' },
]

const collections = {
  'service-detail': { items: serviceLines, to: (s) => `/services/${s.slug}`, parent: { path: '/services', label: 'All services' } },
  sector: { items: sectors, to: (s) => `/sectors/${s.slug}`, parent: { path: '/about', label: 'All sectors' } },
  'case-study-detail': { items: publishedCaseStudies, to: (s) => `/case-studies/${s.slug}`, parent: { path: '/case-studies', label: 'All case studies' } },
  'insight-detail': { items: insights, to: (s) => `/insights/${s.slug}`, parent: { path: '/insights', label: 'All insights' } },
  'toolkit-guide': { items: toolkitGuides, to: (s) => `/toolkit/${s.slug}`, parent: { path: '/toolkit', label: 'All guides' } },
}

const hidden = ['admin', 'admin-content', 'login', 'register', 'not-found']

const nav = computed(() => {
  if (hidden.includes(route.name)) return null
  const collection = collections[route.name]
  if (collection) {
    const i = collection.items.findIndex((s) => s.slug === route.params.slug)
    if (i < 0) return null
    const item = (j) => collection.items[j] && { to: collection.to(collection.items[j]), label: collection.items[j].title }
    return { prev: item(i - 1), next: item(i + 1), up: collection.parent }
  }
  const i = mainPages.findIndex((p) => p.path === route.path)
  if (i < 0) return { prev: null, next: null, up: { path: '/', label: 'Home' } } // e.g. Capability, Privacy
  const page = (j) => mainPages[j] && { to: mainPages[j].path, label: mainPages[j].label }
  return { prev: page(i - 1), next: page(i + 1), up: null }
})

// "Back" returns to the page the visitor came from when they arrived within the site.
// (route.fullPath is read so this updates on every navigation.)
const canGoBack = computed(() => Boolean(route.fullPath && typeof window !== 'undefined' && window.history.state?.back))
function goBack() {
  router.back()
}
</script>

<template>
  <nav v-if="nav" class="border-t border-[#e5dfcd] bg-paper px-5 py-6 print:hidden lg:px-8" aria-label="Page navigation">
    <div class="mx-auto flex max-w-7xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div class="flex flex-wrap items-center gap-3">
        <button v-if="canGoBack" type="button" class="pager-btn" @click="goBack">
          <span aria-hidden="true">←</span> Back
        </button>
        <RouterLink v-if="nav.up" class="pager-btn" :to="nav.up.path">{{ nav.up.label }}</RouterLink>
      </div>
      <div class="flex flex-1 flex-wrap justify-end gap-3">
        <RouterLink v-if="nav.prev" class="pager-link" :to="nav.prev.to">
          <span class="pager-hint"><span aria-hidden="true">←</span> Previous</span>
          <span class="pager-title">{{ nav.prev.label }}</span>
        </RouterLink>
        <RouterLink v-if="nav.next" class="pager-link items-end text-right" :to="nav.next.to">
          <span class="pager-hint">Next <span aria-hidden="true">→</span></span>
          <span class="pager-title">{{ nav.next.label }}</span>
        </RouterLink>
      </div>
    </div>
  </nav>
</template>

<style scoped>
.pager-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  min-height: 2.75rem;
  padding: 0 1rem;
  border: 1px solid #e5dfcd;
  border-radius: 0.375rem;
  background: #fff;
  color: #1b2a4a;
  font-size: 0.875rem;
  font-weight: 700;
  transition: border-color 0.15s, color 0.15s;
}
.pager-btn:hover {
  border-color: #0f7c7a;
  color: #0f7c7a;
}
.pager-link {
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-height: 2.75rem;
  max-width: 20rem;
  padding: 0.5rem 1rem;
  border: 1px solid #e5dfcd;
  border-radius: 0.375rem;
  background: #fff;
  transition: border-color 0.15s;
}
.pager-link:hover {
  border-color: #0f7c7a;
}
.pager-hint {
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: #0f7c7a;
}
.pager-title {
  font-size: 0.9375rem;
  font-weight: 700;
  line-height: 1.3;
  color: #1b2a4a;
}
@media (max-width: 639px) {
  .pager-link {
    flex: 1 1 100%;
    max-width: none;
  }
}
</style>
