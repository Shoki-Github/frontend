// Courses & Tools: everything CLM offers to learn from or use, in one catalogue.
// Live training is available now (from learnProducts.js). Online courses and
// digital products are PLANNED: titles, prices and launch dates must be
// confirmed by the director before each one is marked 'available'.
//
// status: 'available' → "Book / enquire" goes to the contact form
//         'coming-soon' → "Join the waitlist" opens an email
// price:  leave null to show "Price on request".
import { publishedLearnProducts } from './learnProducts'

export const catalogueCategories = [
  { id: 'live-training', label: 'Live training', description: 'Instructor-led courses, in person or online, for teams and open groups.' },
  { id: 'online-course', label: 'Online courses', description: 'Self-paced courses you can take anywhere, with certificates of completion.' },
  { id: 'digital-product', label: 'Digital tools', description: 'Ready-to-use tools, templates and platforms for MEL and reporting.' },
]

const liveTraining = publishedLearnProducts.map((course) => ({
  slug: course.slug,
  category: 'live-training',
  title: course.title,
  summary: course.description,
  audience: course.audience,
  details: [course.format, course.duration, course.language],
  outcomes: course.outcomes,
  price: null,
  status: 'available',
}))

const onlineCourses = [
  {
    slug: 'online-mel-essentials',
    category: 'online-course',
    title: 'MEL Essentials (self-paced)',
    summary: 'Theory of change, results frameworks, SMART indicators and routine monitoring, at your own pace.',
    audience: 'Programme and project staff new to MEL',
    details: ['Self-paced online', 'About 8 hours', 'English and Kiswahili'],
    outcomes: ['Build a results framework', 'Write indicator reference sheets', 'Plan routine monitoring'],
    price: null,
    status: 'coming-soon',
  },
  {
    slug: 'online-dira-2050-results',
    category: 'online-course',
    title: 'Aligning Your Results with Dira 2050',
    summary: 'Link your institution’s objectives and indicators to Dira 2050 and FYDP IV, and report contribution credibly.',
    audience: 'Planning, M&E and policy officers in public institutions and businesses',
    details: ['Self-paced online', 'About 4 hours', 'English and Kiswahili'],
    outcomes: ['Map objectives to Dira 2050 priorities', 'Choose contribution indicators', 'Build a contribution register'],
    price: null,
    status: 'coming-soon',
  },
  {
    slug: 'online-ai-for-mel',
    category: 'online-course',
    title: 'AI for MEL: Practical and Responsible Use',
    summary: 'Use AI for evidence reviews, qualitative coding and reporting, with quality checks and data protection built in.',
    audience: 'MEL staff, evaluators and researchers',
    details: ['Self-paced online', 'About 3 hours', 'English'],
    outcomes: ['Speed up evidence reviews', 'Code qualitative data with checks', 'Manage ethical and data risks'],
    price: null,
    status: 'coming-soon',
  },
  {
    slug: 'online-kobotoolbox-data-quality',
    category: 'online-course',
    title: 'Digital Data Collection and Data Quality with KoboToolbox',
    summary: 'Design forms, run field collection and check data quality before it reaches your dashboard.',
    audience: 'M&E officers, data clerks and field supervisors',
    details: ['Self-paced online', 'About 5 hours', 'English and Kiswahili'],
    outcomes: ['Build XLSForms with validation', 'Manage field submissions', 'Run five core data quality checks'],
    price: null,
    status: 'coming-soon',
  },
]

const digitalProducts = [
  {
    slug: 'evidence-to-action-platform',
    category: 'digital-product',
    title: 'Evidence-to-Action Platform',
    summary: 'Track evaluation recommendations, management decisions and follow-up actions until they are done.',
    audience: 'Institutions and programmes that commission evaluations',
    details: ['Web platform', 'Subscription'],
    outcomes: ['One register of recommendations', 'Owners and deadlines for each action', 'Progress reports for leadership'],
    price: null,
    status: 'coming-soon',
  },
  {
    slug: 'mel-dashboard-starter',
    category: 'digital-product',
    title: 'MEL Dashboard Starter Kit',
    summary: 'A ready-made Power BI dashboard and KoboToolbox form set for quarterly indicator and budget tracking.',
    audience: 'Programmes and public institutions setting up performance reporting',
    details: ['Power BI + KoboToolbox templates', 'Setup guide included'],
    outcomes: ['Targets vs. actuals by unit', 'Budget use alongside results', 'Traffic-light status for leadership'],
    price: null,
    status: 'coming-soon',
  },
  {
    slug: 'indicator-toolkit',
    category: 'digital-product',
    title: 'Indicator & Results Framework Template Pack',
    summary: 'Editable templates for results frameworks, indicator reference sheets and MEL plans, with worked examples.',
    audience: 'MEL officers, programme designers and proposal writers',
    details: ['Word and Excel templates', 'Instant download'],
    outcomes: ['Results framework template', 'Indicator reference sheets', 'MEL plan and tracking table'],
    price: null,
    status: 'coming-soon',
  },
  {
    slug: 'community-feedback-tool',
    category: 'digital-product',
    title: 'Community Feedback Tool',
    summary: 'Collect, review and respond to feedback from programme participants by SMS, WhatsApp or web.',
    audience: 'NGOs and programmes with accountability commitments',
    details: ['Web and mobile', 'Subscription'],
    outcomes: ['Feedback logged in one place', 'Response tracking', 'Monthly feedback summary'],
    price: null,
    status: 'coming-soon',
  },
]

export const catalogueItems = [...liveTraining, ...onlineCourses, ...digitalProducts]
