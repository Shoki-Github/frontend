<script setup>
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import PageBanner from '../components/PageBanner.vue'
import NotFoundPage from './NotFoundPage.vue'
import { publishedCaseStudies } from '../data/caseStudies'
import { homeContent, sectors } from '../data/siteContent'
import { serviceLines } from '../data/serviceLines'

// Story of impact: challenge → approach → impact (metric tiles) → what the
// client could act on → services used → related stories → contact.
const route = useRoute()
const study = computed(() => publishedCaseStudies.find((item) => item.slug === route.params.slug))
const service = computed(() => serviceLines.find((item) => item.slug === study.value?.serviceSlug) || null)
const offer = computed(() => homeContent.signatureOffers.find((item) => item.id === study.value?.offerId) || null)
const sector = computed(() => sectors.find((item) => item.slug === study.value?.sectorSlug) || null)
const otherStudies = computed(() => publishedCaseStudies.filter((item) => item.slug !== study.value?.slug))
</script>

<template>
  <div v-if="study">
    <PageBanner :title="study.title" breadcrumb="Case Studies" :subtitle="study.summary" large />

    <article class="bg-white px-5 py-14 md:py-16 lg:px-8">
      <div class="mx-auto max-w-4xl">
        <ul class="flex flex-wrap gap-2 text-xs font-bold uppercase tracking-wide" aria-label="About this assignment">
          <li class="rounded-full bg-[#e6f3f1] px-3 py-1 text-brand">{{ study.clientType }}</li>
          <li class="rounded-full bg-paper px-3 py-1 text-navy">{{ study.sector }}</li>
          <li class="rounded-full bg-paper px-3 py-1 text-navy">{{ study.region }}</li>
          <li class="rounded-full bg-paper px-3 py-1 text-navy">{{ study.year }}</li>
        </ul>

        <h2 class="mt-9 text-2xl font-bold text-navy">The challenge</h2>
        <p class="mt-3 text-base leading-7 text-muted md:text-lg md:leading-8">{{ study.challenge }}</p>

        <h2 class="mt-10 text-2xl font-bold text-navy">Our approach</h2>
        <ol class="mt-4 space-y-3">
          <li v-for="(item, index) in study.activities" :key="item" class="flex gap-4 text-base leading-7 text-muted">
            <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-bold text-white" aria-hidden="true">{{ index + 1 }}</span>
            <span>{{ item }}</span>
          </li>
        </ol>

        <h2 class="mt-10 text-2xl font-bold text-navy">The impact</h2>
        <div class="mt-4 grid gap-4 sm:grid-cols-2">
          <div v-for="metric in study.metrics" :key="metric.label" class="rounded-xl border border-[#e5dfcd] border-l-4 border-l-[#c9a227] bg-paper p-5">
            <p class="text-3xl font-bold text-navy">{{ metric.value }}</p>
            <p class="mt-1 text-sm leading-6 text-muted">{{ metric.label }}</p>
          </div>
        </div>
        <p class="mt-5 text-base leading-7 text-muted">{{ study.result }}</p>

        <template v-if="study.actions?.length">
          <h2 class="mt-10 text-2xl font-bold text-navy">What the client could act on</h2>
          <ul class="mt-4 list-disc space-y-2 pl-6 text-base leading-7 text-muted">
            <li v-for="item in study.actions" :key="item">{{ item }}</li>
          </ul>
        </template>

        <div class="tap-links mt-10 flex flex-wrap items-center gap-x-6 gap-y-1 border-t border-[#e5dfcd] pt-6 text-sm font-bold">
          <span class="text-navy">Services used:</span>
          <RouterLink v-if="service" class="text-brand hover:text-brand-dark" :to="{ name: 'service-detail', params: { slug: service.slug } }">{{ service.title }} →</RouterLink>
          <RouterLink v-if="offer" class="text-brand hover:text-brand-dark" :to="{ path: '/', hash: `#${offer.id}` }">{{ offer.title }} →</RouterLink>
          <RouterLink v-if="sector" class="text-brand hover:text-brand-dark" :to="{ name: 'sector', params: { slug: sector.slug } }">{{ sector.title }} sector →</RouterLink>
        </div>
        <p class="mt-4 text-sm leading-6 text-muted">The client is not named, to protect confidentiality. Figures are taken from the final report.</p>
      </div>
    </article>

    <section class="bg-navy px-5 py-12 text-white lg:px-8">
      <div class="mx-auto flex max-w-4xl flex-col items-start justify-between gap-5 md:flex-row md:items-center">
        <div>
          <h2 class="text-2xl font-bold">Planning something similar?</h2>
          <p class="mt-2 text-base leading-7 text-slate-200">Tell us about your programme and when your report is due.</p>
        </div>
        <RouterLink class="inline-flex min-h-12 items-center justify-center rounded-md bg-brand px-6 py-3 text-sm font-bold text-white transition hover:bg-brand-dark" :to="{ path: '/contact', query: { topic: study.title } }">Let’s talk</RouterLink>
      </div>
    </section>

    <section v-if="otherStudies.length" class="bg-paper px-5 py-12 lg:px-8">
      <div class="mx-auto max-w-4xl">
        <h2 class="text-xl font-bold text-navy">More stories of impact</h2>
        <div class="mt-4 grid gap-4 md:grid-cols-2">
          <RouterLink v-for="other in otherStudies" :key="other.slug" class="rounded-xl border border-[#e5dfcd] bg-white p-5 transition hover:border-brand" :to="{ name: 'case-study-detail', params: { slug: other.slug } }">
            <p class="text-xs font-bold uppercase tracking-wide text-brand">{{ other.clientType }} · {{ other.year }}</p>
            <h3 class="mt-2 text-lg font-bold leading-snug text-navy">{{ other.title }}</h3>
          </RouterLink>
        </div>
      </div>
    </section>
  </div>
  <NotFoundPage v-else />
</template>
