<script setup>
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import PageBanner from '../components/PageBanner.vue'
import { diraAudiences, diraIntro, diraSkills, diraSources, diraSystem } from '../data/dira2050'

const levers = ref([
  { id: 'human', label: 'Human capabilities', description: 'Education, health, jobs and social inclusion', value: 50, weight: 0.22, color: '#0f7c7a' },
  { id: 'economy', label: 'Competitive economy', description: 'Industry, productive sectors and investment', value: 50, weight: 0.23, color: '#c9a227' },
  { id: 'infrastructure', label: 'Infrastructure', description: 'Transport, digital access and essential systems', value: 50, weight: 0.2, color: '#1b2a4a' },
  { id: 'environment', label: 'Climate resilience', description: 'Environmental integrity and adaptation', value: 50, weight: 0.15, color: '#4d8b31' },
  { id: 'governance', label: 'Delivery and governance', description: 'Institutions, data quality and accountable delivery', value: 50, weight: 0.2, color: '#8a5a44' },
])

const scenarios = [
  { id: 'balanced', label: 'Balanced', values: [58, 58, 58, 58, 58] },
  { id: 'growth', label: 'Growth-led', values: [48, 74, 66, 42, 55] },
  { id: 'resilience', label: 'Resilience-led', values: [62, 52, 55, 78, 60] },
]

const years = [2026, 2030, 2035, 2040, 2045, 2050]

const totalEffort = computed(() => levers.value.reduce((sum, lever) => sum + lever.value * lever.weight, 0))
const scenarioIndex = computed(() => 100 + totalEffort.value * 0.24)
const deliveryConfidence = computed(() => Math.round(38 + levers.value.find((lever) => lever.id === 'governance').value * 0.54))
const climateResilience = computed(() => Math.round(35 + levers.value.find((lever) => lever.id === 'environment').value * 0.58))

const baselinePoints = computed(() => years.map((year, index) => ({
  year,
  value: 100 + index * 3.1,
})))

const scenarioPoints = computed(() => years.map((year, index) => {
  const progress = index / (years.length - 1)
  const growth = 100 + (scenarioIndex.value - 100) * (0.14 + progress * 0.86)
  return { year, value: Math.round(growth * 10) / 10 }
}))

const chart = computed(() => {
  const width = 680
  const height = 320
  const left = 48
  const right = 18
  const top = 24
  const bottom = 42
  const plotWidth = width - left - right
  const plotHeight = height - top - bottom
  const allValues = [...baselinePoints.value.map((point) => point.value), ...scenarioPoints.value.map((point) => point.value)]
  const min = Math.floor(Math.min(...allValues) / 10) * 10
  const max = Math.ceil(Math.max(...allValues) / 10) * 10
  const x = (index) => left + (index / (years.length - 1)) * plotWidth
  const y = (value) => top + ((max - value) / (max - min)) * plotHeight
  const baselinePath = baselinePoints.value.map((point, index) => `${index ? 'L' : 'M'}${x(index)},${y(point.value)}`).join(' ')
  const scenarioPath = scenarioPoints.value.map((point, index) => `${index ? 'L' : 'M'}${x(index)},${y(point.value)}`).join(' ')
  return { width, height, left, right, top, bottom, plotWidth, plotHeight, min, max, x, y, baselinePath, scenarioPath }
})

const chartTicks = computed(() => [100, 110, 120, 130, 140, 150].filter((tick) => tick >= chart.value.min && tick <= chart.value.max))

const applyScenario = (scenario) => {
  levers.value.forEach((lever, index) => {
    lever.value = scenario.values[index]
  })
}

const reset = () => {
  levers.value.forEach((lever) => {
    lever.value = 50
  })
}
</script>

<template>
  <div>
    <PageBanner :title="diraIntro.title" breadcrumb="Dira 2050" :subtitle="diraIntro.promise" large />

    <section aria-labelledby="evidence-to-action-title" class="bg-white px-5 py-14 md:py-16 lg:px-8">
      <div class="mx-auto max-w-7xl">
        <div class="max-w-3xl">
          <p class="text-sm font-bold uppercase tracking-[0.12em] text-brand">Monitoring, evaluation and learning</p>
          <h2 id="evidence-to-action-title" class="mt-3 text-3xl font-bold tracking-tight text-navy md:text-4xl">Turn evidence into better decisions</h2>
          <p class="mt-4 text-base leading-7 text-muted md:text-lg">
            M&E is more than reporting. It helps teams understand progress, respond to delivery challenges and use what they learn to improve results.
          </p>
        </div>

        <ol class="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <li class="rounded-xl border border-[#e5dfcd] bg-paper p-5">
            <span class="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-base font-bold text-white" aria-hidden="true">1</span>
            <h3 class="mt-4 text-lg font-bold text-navy">Collect evidence</h3>
            <p class="mt-2 text-sm leading-6 text-muted">Gather relevant, reliable information from programmes and the people they serve.</p>
          </li>
          <li class="rounded-xl border border-[#e5dfcd] bg-paper p-5">
            <span class="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-base font-bold text-white" aria-hidden="true">2</span>
            <h3 class="mt-4 text-lg font-bold text-navy">Review results</h3>
            <p class="mt-2 text-sm leading-6 text-muted">Check evidence against indicators and targets, and understand what is changing.</p>
          </li>
          <li class="rounded-xl border border-[#e5dfcd] bg-paper p-5">
            <span class="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-base font-bold text-white" aria-hidden="true">3</span>
            <h3 class="mt-4 text-lg font-bold text-navy">Make decisions</h3>
            <p class="mt-2 text-sm leading-6 text-muted">Use findings to identify bottlenecks, set priorities and decide what to adjust.</p>
          </li>
          <li class="rounded-xl border border-[#e5dfcd] bg-paper p-5">
            <span class="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-base font-bold text-white" aria-hidden="true">4</span>
            <h3 class="mt-4 text-lg font-bold text-navy">Learn and adapt</h3>
            <p class="mt-2 text-sm leading-6 text-muted">Follow up on actions, share learning and improve the next planning cycle.</p>
          </li>
        </ol>

        <div id="national-context-video" class="mt-8 scroll-mt-24 grid items-center gap-6 rounded-2xl bg-navy p-5 text-white md:p-7 lg:grid-cols-[minmax(0,1.15fr)_minmax(280px,0.85fr)]">
          <figure>
            <video
              class="aspect-video w-full rounded-xl bg-black object-cover"
              src="/dira-2050-context.mp4"
              controls
              preload="metadata"
              playsinline
              aria-label="Short video showing examples of Tanzania's national development context"
            >
              Your browser does not support embedded video. <a class="underline" href="/dira-2050-context.mp4">Open the video</a>.
            </video>
            <figcaption class="mt-3 text-sm text-slate-200">A short visual of Tanzania’s wider development context.</figcaption>
          </figure>
          <div class="max-w-xl">
            <p class="text-sm font-bold uppercase tracking-[0.12em] text-[#c9d8d5]">National development context</p>
            <h3 class="mt-3 text-2xl font-bold md:text-3xl">Where M&E supports delivery</h3>
            <p class="mt-3 text-base leading-7 text-slate-200">
              The video provides context; it does not show M&E in practice. The evidence-to-action steps above show how monitoring, evaluation and learning can help organisations track progress and improve decisions.
            </p>
          </div>
        </div>
      </div>
    </section>

    <section id="scenario-simulator" class="scroll-mt-24 bg-[#eef5f3] px-5 py-14 md:py-16 lg:px-8">
      <div class="mx-auto max-w-7xl">
        <div class="max-w-3xl">
          <p class="text-sm font-bold uppercase tracking-[0.12em] text-brand">Interactive scenario explorer</p>
          <h2 class="mt-3 text-3xl font-bold tracking-tight text-navy md:text-4xl">Test a Dira 2050 delivery pathway</h2>
          <p class="mt-4 text-base leading-7 text-muted md:text-lg">
            Adjust the priority levers to explore how a different mix of investment and delivery effort could shape an illustrative national results index through 2050.
          </p>
        </div>

        <div class="mt-8 grid gap-6 lg:grid-cols-[minmax(280px,0.72fr)_minmax(0,1.28fr)]">
          <aside class="rounded-2xl border border-[#d9dfd5] bg-white p-5 shadow-[0_12px_40px_rgba(27,42,74,0.06)] md:p-6">
            <div class="flex items-center justify-between gap-4">
              <h3 class="text-lg font-bold text-navy">Scenario levers</h3>
              <button type="button" class="text-sm font-bold text-brand underline underline-offset-2" @click="reset">Reset</button>
            </div>

            <div class="mt-4 flex flex-wrap gap-2" aria-label="Preset scenarios">
              <button
                v-for="scenario in scenarios"
                :key="scenario.id"
                type="button"
                class="min-h-11 rounded-full border border-[#d9dfd5] px-4 text-sm font-bold text-navy transition hover:border-brand hover:bg-brand-soft"
                @click="applyScenario(scenario)"
              >
                {{ scenario.label }}
              </button>
            </div>

            <div class="mt-6 space-y-6">
              <div v-for="lever in levers" :key="lever.id">
                <div class="flex items-start justify-between gap-4">
                  <label :for="`lever-${lever.id}`" class="text-sm font-bold text-navy">{{ lever.label }}</label>
                  <output :for="`lever-${lever.id}`" class="text-sm font-bold" :style="{ color: lever.color }">{{ lever.value }}</output>
                </div>
                <p class="mt-1 text-xs leading-5 text-muted">{{ lever.description }}</p>
                <input
                  :id="`lever-${lever.id}`"
                  v-model.number="lever.value"
                  type="range"
                  min="0"
                  max="100"
                  step="1"
                  class="mt-3 h-2 w-full cursor-pointer accent-[#0f7c7a]"
                >
              </div>
            </div>
          </aside>

          <div class="rounded-2xl border border-[#d9dfd5] bg-white p-5 shadow-[0_12px_40px_rgba(27,42,74,0.06)] md:p-7">
            <div class="grid gap-3 sm:grid-cols-3">
              <article class="rounded-xl bg-paper p-4">
                <p class="text-xs font-bold uppercase tracking-[0.08em] text-muted">Illustrative results index</p>
                <p class="mt-2 text-3xl font-bold text-navy">{{ scenarioIndex.toFixed(0) }}</p>
                <p class="mt-1 text-xs text-muted">Index 2026 = 100</p>
              </article>
              <article class="rounded-xl bg-paper p-4">
                <p class="text-xs font-bold uppercase tracking-[0.08em] text-muted">Delivery confidence</p>
                <p class="mt-2 text-3xl font-bold text-navy">{{ deliveryConfidence }}%</p>
                <p class="mt-1 text-xs text-muted">Based on governance effort</p>
              </article>
              <article class="rounded-xl bg-paper p-4">
                <p class="text-xs font-bold uppercase tracking-[0.08em] text-muted">Climate resilience</p>
                <p class="mt-2 text-3xl font-bold text-navy">{{ climateResilience }}%</p>
                <p class="mt-1 text-xs text-muted">Based on resilience effort</p>
              </article>
            </div>

            <figure class="mt-7">
              <figcaption class="text-base font-bold text-navy">Illustrative national results pathway</figcaption>
              <svg
                :viewBox="`0 0 ${chart.width} ${chart.height}`"
                class="mt-4 h-auto w-full"
                role="img"
                :aria-label="`Illustrative results index reaches ${scenarioPoints[scenarioPoints.length - 1].value} by 2050, compared with a baseline of ${baselinePoints[baselinePoints.length - 1].value}`"
              >
                <g v-for="tick in chartTicks" :key="tick">
                  <line :x1="chart.left" :x2="chart.width - chart.right" :y1="chart.y(tick)" :y2="chart.y(tick)" stroke="#e5dfcd" stroke-width="1" />
                  <text :x="chart.left - 8" :y="chart.y(tick) + 4" text-anchor="end" class="fill-[#6b6658] text-[11px]">{{ tick }}</text>
                </g>
                <text v-for="(point, index) in scenarioPoints" :key="point.year" :x="chart.x(index)" :y="chart.height - 14" text-anchor="middle" class="fill-[#6b6658] text-[11px]">{{ point.year }}</text>
                <path :d="chart.baselinePath" fill="none" stroke="#9a9486" stroke-width="2" stroke-dasharray="6 6" />
                <path :d="chart.scenarioPath" fill="none" stroke="#0f7c7a" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
                <circle
                  v-for="(point, index) in scenarioPoints"
                  :key="`point-${point.year}`"
                  :cx="chart.x(index)"
                  :cy="chart.y(point.value)"
                  r="5"
                  fill="#0f7c7a"
                  stroke="#fff"
                  stroke-width="2"
                />
                <text :x="chart.width - chart.right" :y="chart.y(scenarioPoints[scenarioPoints.length - 1].value) - 10" text-anchor="end" class="fill-[#0f7c7a] text-[12px] font-bold">{{ scenarioPoints[scenarioPoints.length - 1].value }}</text>
              </svg>
              <div class="mt-2 flex flex-wrap gap-5 text-xs text-muted">
                <span class="flex items-center gap-2"><span class="h-0 w-5 border-t-4 border-brand"></span>Selected scenario</span>
                <span class="flex items-center gap-2"><span class="h-0 w-5 border-t-2 border-dashed border-[#9a9486]"></span>Illustrative baseline</span>
              </div>
            </figure>

            <p class="mt-5 rounded-lg border border-[#e5dfcd] bg-paper px-4 py-3 text-xs leading-5 text-muted">
              <strong class="text-navy">About this tool:</strong> This is an illustrative planning aid, not an official Dira 2050 model or forecast. It does not use calibrated national economic, demographic or climate data. Use it to structure scenarios and questions, then validate priorities with official FYDP IV indicators and evidence.
            </p>
          </div>
        </div>
      </div>
    </section>

    <section class="bg-white px-5 py-14 md:py-16 lg:px-8">
      <div class="mx-auto max-w-7xl">
        <p class="text-sm font-bold uppercase tracking-[0.12em] text-brand">What is changing</p>
        <h2 class="mt-3 text-3xl font-bold tracking-tight text-navy md:text-4xl">A new results system for national development</h2>
        <p class="mt-4 text-justify text-base leading-7 text-muted md:text-lg md:leading-8">{{ diraIntro.lead }}</p>
        <div class="mt-7 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <article v-for="item in diraSystem" :key="item.title" class="rounded-xl border border-[#e5dfcd] bg-paper p-5">
            <h3 class="text-lg font-bold leading-snug text-navy">{{ item.title }}</h3>
            <p class="mt-2 text-base leading-7 text-muted">{{ item.detail }}</p>
          </article>
        </div>
      </div>
    </section>

    <section id="skills" class="scroll-mt-24 bg-paper px-5 py-14 md:py-16 lg:px-8">
      <div class="mx-auto max-w-7xl">
        <div class="max-w-3xl">
          <p class="text-sm font-bold uppercase tracking-[0.12em] text-brand">Skills</p>
          <h2 class="mt-3 text-3xl font-bold tracking-tight text-navy md:text-4xl">The MEL skills Dira 2050 calls for</h2>
          <p class="mt-3 text-base leading-7 text-muted">Eight capabilities that go beyond routine reporting, and how CLM helps with each.</p>
        </div>
        <ol class="mt-8 grid gap-4 md:grid-cols-2">
          <li v-for="(skill, i) in diraSkills" :key="skill.title" class="flex gap-4 rounded-xl border border-[#e5dfcd] bg-white p-5 md:p-6">
            <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand text-base font-bold text-white">{{ i + 1 }}</span>
            <div>
              <h3 class="text-lg font-bold leading-snug text-navy">{{ skill.title }}</h3>
              <p class="mt-2 text-base leading-7 text-muted"><span class="font-semibold text-navy">What it takes: </span>{{ skill.need }}</p>
              <p class="mt-2 text-base leading-7 text-muted"><span class="font-semibold text-brand">How we help: </span>{{ skill.help }}</p>
            </div>
          </li>
        </ol>
      </div>
    </section>

    <section class="bg-white px-5 py-14 md:py-16 lg:px-8">
      <div class="mx-auto max-w-7xl">
        <h2 class="text-3xl font-bold tracking-tight text-navy md:text-4xl">Who needs these skills</h2>
        <div class="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <article v-for="audience in diraAudiences" :key="audience.title" class="border-l-4 border-[#c9a227] bg-paper p-5">
            <h3 class="text-lg font-bold leading-snug text-navy">{{ audience.title }}</h3>
            <p class="mt-2 text-base leading-7 text-muted">{{ audience.detail }}</p>
          </article>
        </div>
      </div>
    </section>

    <section class="bg-navy px-5 py-12 text-white md:py-14 lg:px-8">
      <div class="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div class="max-w-3xl">
          <h2 class="text-2xl font-bold md:text-3xl">Aligning your results with Dira 2050?</h2>
          <p class="mt-3 text-base leading-7 text-slate-200">Our two signature offers, Digital MEL in 90 Days and Evaluations That Get Used, are built for exactly this shift from activities to results.</p>
        </div>
        <div class="flex flex-wrap gap-3">
          <RouterLink class="inline-flex min-h-12 items-center justify-center rounded-md bg-brand px-6 py-3 text-sm font-bold text-white transition hover:bg-brand-dark" :to="{ path: '/contact', query: { topic: 'Dira 2050 Evidence-to-Action Intelligence' } }">Talk to us</RouterLink>
          <RouterLink class="inline-flex min-h-12 items-center justify-center rounded-md border border-white px-6 py-3 text-sm font-bold text-white transition hover:bg-white hover:text-navy" :to="{ path: '/', hash: '#signature-offers' }">See the offers</RouterLink>
          <RouterLink class="inline-flex min-h-12 items-center justify-center rounded-md border border-white px-6 py-3 text-sm font-bold text-white transition hover:bg-white hover:text-navy" :to="{ path: '/courses-and-tools', query: { type: 'free-resource' } }">Free Dira 2050 tools</RouterLink>
        </div>
      </div>
    </section>

    <section class="bg-paper px-5 py-10 lg:px-8">
      <div class="mx-auto max-w-7xl">
        <h2 class="text-base font-bold text-navy">Sources</h2>
        <ul class="mt-3 space-y-1.5 text-sm leading-6 text-muted">
          <li v-for="source in diraSources" :key="source.url">
            <a class="text-brand underline underline-offset-2 hover:text-brand-dark" :href="source.url" target="_blank" rel="noopener noreferrer">{{ source.label }}</a>
          </li>
        </ul>
      </div>
    </section>
  </div>
</template>
