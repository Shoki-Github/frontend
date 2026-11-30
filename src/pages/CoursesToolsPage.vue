<script setup>
import { computed, ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import PageBanner from '../components/PageBanner.vue'
import { brand } from '../data/siteContent'
import { catalogueCategories, catalogueItems } from '../data/marketplace'

// Courses & Tools catalogue: live training, online courses and digital tools.
// Filter chips sync with ?type= so other pages can link to one category.
const route = useRoute()
const validTypes = catalogueCategories.map((c) => c.id)
const typeFromQuery = () => (validTypes.includes(route.query.type) ? route.query.type : 'all')
const active = ref(typeFromQuery())
watch(() => route.query.type, () => { active.value = typeFromQuery() })
const visible = computed(() => (active.value === 'all' ? catalogueItems : catalogueItems.filter((i) => i.category === active.value)))
const categoryLabel = (id) => catalogueCategories.find((c) => c.id === id)?.label || ''
const countFor = (id) => catalogueItems.filter((i) => i.category === id).length

const waitlistHref = (item) => `mailto:${brand.email}?subject=${encodeURIComponent(`Waitlist: ${item.title}`)}&body=${encodeURIComponent(`Please add me to the waitlist for "${item.title}".\n\nName:\nOrganisation:\nPhone / WhatsApp:\n`)}`
</script>

<template>
  <div>
    <PageBanner
      title="Courses & Tools"
      breadcrumb="Courses & Tools"
      subtitle="Live training, self-paced online courses and ready-to-use digital tools for MEL, data and Dira 2050 reporting, in English and Kiswahili."
      large
    />

    <section class="bg-white px-5 py-12 md:py-14 lg:px-8">
      <div class="mx-auto max-w-7xl">
        <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <button
            v-for="category in catalogueCategories"
            :key="category.id"
            type="button"
            class="rounded-xl border p-5 text-left transition"
            :class="active === category.id ? 'border-brand bg-[#e6f3f1]' : 'border-[#e5dfcd] bg-paper hover:border-brand'"
            :aria-pressed="active === category.id"
            @click="active = active === category.id ? 'all' : category.id"
          >
            <p class="text-xs font-bold uppercase tracking-wide text-brand">{{ countFor(category.id) }} {{ countFor(category.id) === 1 ? 'item' : 'items' }}</p>
            <h2 class="mt-1 text-xl font-bold text-navy">{{ category.label }}</h2>
            <p class="mt-2 text-sm leading-6 text-muted">{{ category.description }}</p>
          </button>
        </div>

        <div class="mt-8 flex flex-wrap items-center gap-2" role="group" aria-label="Filter the catalogue">
          <button type="button" class="chip" :class="{ 'chip-active': active === 'all' }" :aria-pressed="active === 'all'" @click="active = 'all'">All ({{ catalogueItems.length }})</button>
          <button v-for="category in catalogueCategories" :key="category.id" type="button" class="chip" :class="{ 'chip-active': active === category.id }" :aria-pressed="active === category.id" @click="active = category.id">{{ category.label }}</button>
        </div>

        <div class="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3" aria-live="polite">
          <article v-for="item in visible" :key="item.slug" :id="item.slug" class="flex scroll-mt-24 flex-col rounded-xl border border-[#e5dfcd] bg-white p-6">
            <div class="flex items-center justify-between gap-3">
              <p class="text-xs font-bold uppercase tracking-wide text-brand">{{ categoryLabel(item.category) }}</p>
              <span
                class="rounded-full px-3 py-1 text-xs font-bold"
                :class="item.status === 'coming-soon' ? 'bg-[#fbf6e8] text-[#7a5d00]' : 'bg-[#e6f3f1] text-brand-dark'"
              >{{ { available: 'Available now', free: 'Free', 'coming-soon': 'Coming soon' }[item.status] }}</span>
            </div>
            <h3 class="mt-3 text-lg font-bold leading-snug text-navy">{{ item.title }}</h3>
            <p class="mt-2 text-base leading-7 text-muted">{{ item.summary }}</p>
            <p class="mt-3 text-sm leading-6 text-navy"><span class="font-bold">For:</span> {{ item.audience }}</p>
            <ul class="mt-3 space-y-1 text-sm leading-6 text-muted">
              <li v-for="outcome in item.outcomes.slice(0, 3)" :key="outcome" class="flex gap-2"><span class="text-brand" aria-hidden="true">✓</span>{{ outcome }}</li>
            </ul>
            <p class="mt-4 text-xs font-semibold uppercase tracking-wide text-muted">{{ item.details.filter(Boolean).join(' · ') }}</p>
            <div class="flex-1" aria-hidden="true"></div>
            <div class="mt-5 flex items-center justify-between gap-3 border-t border-[#e5dfcd] pt-4">
              <p class="text-sm font-bold text-navy">{{ item.price || 'Price on request' }}</p>
              <a
                v-if="item.status === 'free'"
                class="inline-flex min-h-11 items-center justify-center rounded-md bg-brand px-4 text-sm font-bold text-white transition hover:bg-brand-dark"
                :href="item.url"
                target="_blank"
                rel="noopener noreferrer"
              >Open <span class="ml-1" aria-hidden="true">↗</span><span class="sr-only"> (opens in a new tab)</span></a>
              <RouterLink
                v-else-if="item.status === 'available'"
                class="inline-flex min-h-11 items-center justify-center rounded-md bg-brand px-4 text-sm font-bold text-white transition hover:bg-brand-dark"
                :to="{ path: '/contact', query: { topic: item.title } }"
              >Book or enquire</RouterLink>
              <a
                v-else
                class="inline-flex min-h-11 items-center justify-center rounded-md border border-brand px-4 text-sm font-bold text-brand transition hover:bg-brand hover:text-white"
                :href="waitlistHref(item)"
              >Join the waitlist</a>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section class="bg-paper px-5 py-12 lg:px-8">
      <div class="mx-auto grid max-w-7xl gap-6 md:grid-cols-2">
        <div class="rounded-xl border-l-4 border-[#c9a227] bg-white p-6">
          <h2 class="text-xl font-bold text-navy">Training a whole team?</h2>
          <p class="mt-2 text-base leading-7 text-muted">Any course can run in-house for your organisation, built around your own data, indicators and reporting templates.</p>
          <RouterLink class="mt-4 inline-flex text-sm font-bold text-brand hover:text-brand-dark" :to="{ path: '/contact', query: { topic: 'In-house training' } }">Ask about in-house training →</RouterLink>
        </div>
        <div class="rounded-xl border-l-4 border-[#c9a227] bg-white p-6">
          <h2 class="text-xl font-bold text-navy">Want a tool built for your institution?</h2>
          <p class="mt-2 text-base leading-7 text-muted">Our Digital MEL in 90 Days offer adapts these tools to your programme, from data collection to a live dashboard.</p>
          <RouterLink class="mt-4 inline-flex text-sm font-bold text-brand hover:text-brand-dark" :to="{ path: '/', hash: '#digital-mel-90-days' }">See Digital MEL in 90 Days →</RouterLink>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.chip {
  border: 1px solid #e5dfcd;
  border-radius: 9999px;
  padding: 0.5rem 1rem;
  font-size: 0.875rem;
  font-weight: 600;
  color: #1b2a4a;
  min-height: 2.5rem;
  transition: border-color 0.15s, background-color 0.15s;
}
.chip:hover {
  border-color: #0f7c7a;
}
.chip-active {
  background: #0f7c7a;
  border-color: #0f7c7a;
  color: #fff;
}
</style>
