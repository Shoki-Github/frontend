// Courses & Tools: everything CLM offers to learn from or use, in one catalogue.
// Live training is available now (from learnProducts.js). Online courses and
// digital products are PLANNED: titles, prices and launch dates must be
// confirmed by the director before each one is marked 'available'.
//
// status: 'available' → "Book / enquire" goes to the contact form
//         'coming-soon' → "Join the waitlist" opens an email
//         'free' → "Open" links to the resource where it is hosted (Claude or
//                  ChatGPT). Each must be shared publicly at its source and
//                  checked for client names before it is listed here.
//                  To charge later, change status and add a sign-up step.
// price:  leave null to show "Price on request".
import { publishedLearnProducts } from './learnProducts'

export const catalogueCategories = [
  { id: 'free-resource', label: 'Free resources', description: 'Interactive tools and question banks you can open and use now, at no cost.' },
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

const freeResources = [
  {
    slug: 'dira-2050-skills-compass',
    category: 'free-resource',
    title: 'Dira 2050 Skills Compass',
    summary: 'Set your role, rate your MEL skills, see your gaps, then pick a project that closes them.',
    audience: 'MEL officers, planners and managers working on Dira 2050',
    details: ['Interactive self-assessment'],
    outcomes: ['Skill ratings by role', 'Your priority gaps', 'A practice project to close them'],
    price: 'Free',
    status: 'free',
    url: 'https://claude.ai/artifact/RxSGCBDv6mw8D3dm2oHX1K',
  },
  {
    slug: 'nine-mel-questions-dira-2050',
    category: 'free-resource',
    title: 'Nine MEL Questions for Dira 2050',
    summary: 'A strategic question bank to monitor progress, evaluate results and generate learning on the road to 2050.',
    audience: 'Leaders, planners and evaluators',
    details: ['Question bank', 'Monitoring · Evaluation · Learning'],
    outcomes: ['Three monitoring questions', 'Three evaluation questions', 'Three learning questions'],
    price: 'Free',
    status: 'free',
    url: 'https://claude.ai/artifact/7eMvBmUvuSNqqWpsz7ihGU',
  },
  {
    slug: 'socratic-questions-dira-2050',
    category: 'free-resource',
    title: '25 Socratic Questions for Dira 2050 MEL Practice',
    summary: 'Provocative reflection questions grounded in realist evaluation, contribution analysis, process tracing and QCA.',
    audience: 'Evaluators, MEL teams and reviewers',
    details: ['Reflection cards', 'For workshops and team reviews'],
    outcomes: ['Test your theory of change', 'Probe contribution claims', 'Sharpen evaluation questions'],
    price: 'Free',
    status: 'free',
    url: 'https://claude.ai/artifact/UYP8SrpTk1yD7fxJEFPDRC',
  },
  {
    slug: 'dira-2050-ai-dividend',
    category: 'free-resource',
    title: 'Dira 2050 AI Dividend',
    summary: 'Scenario model: can AI help Tanzania reach a US$1 trillion economy by 2050, and what must be measured on the way?',
    audience: 'Policy makers, private sector leaders and MEL specialists',
    details: ['Interactive scenario model', 'Sourced statistics'],
    outcomes: ['Growth scenarios with and without AI', 'An M&E plan for AI adoption', 'Private-sector MEL opportunities'],
    price: 'Free',
    status: 'free',
    url: 'https://claude.ai/artifact/PtS6H55QvH9wMfEgE5xULP',
  },
  {
    slug: 'hidden-mel-market-dira-2050',
    category: 'free-resource',
    title: 'The Hidden MEL Market: 20 Openings under Dira 2050',
    summary: 'Slide deck mapping new demand for MEL across government, business, development partners and frontier areas such as carbon and satellite monitoring.',
    audience: 'MEL professionals, consultants and evaluation units',
    details: ['14-slide deck', 'Public sources'],
    outcomes: ['Four markets and who pays', 'Six business models', 'A 90-day plan to start'],
    price: 'Free',
    status: 'free',
    url: 'https://claude.ai/artifact/6xSJ1nrVyyhubBXPPXSL73',
  },
  {
    slug: 'mining-sustainability-dira-2050',
    category: 'free-resource',
    title: 'Mining Sustainability Gaps, Dira 2050 and Hidden MEL Opportunities',
    summary: 'Which global mining sustainability problems remain unsolved, how far Dira 2050 addresses them, and what should be monitored.',
    audience: 'Mining sector, regulators, investors and evaluators',
    details: ['Sourced briefing', 'Three parts'],
    outcomes: ['Priority unresolved issues', 'What Dira 2050 covers and misses', 'Indicators for mining MEL'],
    price: 'Free',
    status: 'free',
    url: 'https://claude.ai/artifact/NiaBDuiBWwMuojXnW6J9wc',
  },
  {
    slug: 'freight-logistics-mel-2026',
    category: 'free-resource',
    title: 'Tanzania Freight & Logistics 2026: Changes, Solutions and MEL Metrics',
    summary: 'What changed at the port, borders and corridors in 2025–26, which solutions have evidence behind them, and the indicators logistics firms should track.',
    audience: 'Logistics firms, cargo owners, regulators and evaluators',
    details: ['Sourced briefing', 'Indicator set included'],
    outcomes: ['13 changes that matter', 'Evidence ratings for 9 solutions', '11 core indicators and 7 tests'],
    price: 'Free',
    status: 'free',
    url: 'https://claude.ai/artifact/KdjHt1ZiGQiQ2PJBGVqP1u',
    awaitingShare: true, // list once shared publicly on claude.ai
  },
  {
    slug: 'build-ai-prototypes-mel',
    category: 'free-resource',
    title: 'Build AI Prototypes Without Code: A Learning Path for MEL',
    summary: 'A six-week, self-guided path from idea to a working AI indicator tracker using KoboToolbox, Airtable, Make, Claude and a no-code dashboard.',
    audience: 'MEL officers and analysts with no coding background',
    details: ['Self-guided learning path', 'About 5 hours a week'],
    outcomes: ['Six hands-on modules', 'A tool kit with free options', 'A capstone indicator tracker'],
    price: 'Free',
    status: 'free',
    url: 'https://claude.ai/artifact/QpSAU6EHG8sWiZSWBcbQ8B',
    awaitingShare: true, // list once shared publicly on claude.ai
  },
]

export const catalogueItems = [...freeResources.filter((r) => !r.awaitingShare), ...liveTraining, ...onlineCourses, ...digitalProducts]
