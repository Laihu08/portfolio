import ossLive from './oss-live.json'
import extraContributions from './contributions-extra.json'
// Single source of truth for all on-page content. Content is based on the résumé, verified public contributions, and user-provided career details.
// Components only read from this file.

export const PROFILE = {
  name: 'Rahul Selvaraj',
  role: 'AI Engineer · Enterprise & Agentic AI',
  roleSub: '10+ enterprise AI agents delivered · Taiwan APRC holder · Open to relocation',
  location: 'Taiwan',
  workAuthorization: 'Taiwan APRC holder',
  mobility: 'Open to international relocation',
  languages: 'Tamil, English and intermediate Mandarin',
  resume: '/Rahul_Selvaraj_Resume_2026_06.pdf',
  email: 'srahul.pk98@gmail.com',
  github: 'https://github.com/Laihu08',
  linkedin: 'https://www.linkedin.com/in/rahul-selvaraj',
  pitch: 'I build reliable production AI for industry and healthcare.',
  summary:
    'AI engineer with 5+ years of experience in production AI, enterprise agentic systems and intelligent medical technology. Delivered 10+ enterprise AI agents on GCP, managing two engineers and owning internal AI projects. Experienced in architecture, model evaluation, monitoring, guardrails and regulated-product engineering.',
}

export const NAV = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'open-source', label: 'Open Source' },
  { id: 'work', label: 'Projects' },
  { id: 'skills', label: 'Technology' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
] as const

export type SkillFamily =
  | 'AI & Agents'
  | 'Frameworks'
  | 'Programming'
  | 'Cloud & Delivery'
  | 'Tools'
  | 'Engineering Practice'

export interface Skill {
  symbol: string
  name: string
  family: SkillFamily
}

// 2-letter symbols, "periodic table" style — kept short and distinct per family.
export const SKILL_GROUPS: { family: SkillFamily; skills: Skill[] }[] = [
  {
    family: 'AI & Agents',
    skills: [
      { symbol: 'Lm', name: 'LLMs', family: 'AI & Agents' },
      { symbol: 'Vm', name: 'VLMs', family: 'AI & Agents' },
      { symbol: 'Rg', name: 'RAG', family: 'AI & Agents' },
      { symbol: 'Ag', name: 'Agentic AI', family: 'AI & Agents' },
      { symbol: 'Mo', name: 'Multi-Agent Orchestration', family: 'AI & Agents' },
      { symbol: 'Pe', name: 'Prompt Engineering', family: 'AI & Agents' },
      { symbol: 'Vd', name: 'Vector Databases', family: 'AI & Agents' },
      { symbol: 'Em', name: 'Model Evaluation & Monitoring', family: 'AI & Agents' },
    ],
  },
  {
    family: 'Frameworks',
    skills: [
      { symbol: 'Pt', name: 'PyTorch', family: 'Frameworks' },
      { symbol: 'Tf', name: 'TensorFlow', family: 'Frameworks' },
      { symbol: 'Ke', name: 'Keras', family: 'Frameworks' },
      { symbol: 'Hf', name: 'Hugging Face Transformers', family: 'Frameworks' },
      { symbol: 'Lc', name: 'LangChain', family: 'Frameworks' },
      { symbol: 'Cv', name: 'OpenCV', family: 'Frameworks' },
    ],
  },
  {
    family: 'Programming',
    skills: [
      { symbol: 'Py', name: 'Python', family: 'Programming' },
      { symbol: 'Cp', name: 'C++', family: 'Programming' },
    ],
  },
  {
    family: 'Cloud & Delivery',
    skills: [
      { symbol: 'Gc', name: 'Google Cloud Platform', family: 'Cloud & Delivery' },
      { symbol: 'Va', name: 'Vertex AI', family: 'Cloud & Delivery' },
      { symbol: 'Ci', name: 'CI/CD', family: 'Cloud & Delivery' },
      { symbol: 'Dk', name: 'Docker', family: 'Cloud & Delivery' },
      { symbol: 'Ra', name: 'REST APIs', family: 'Cloud & Delivery' },
      { symbol: 'Fa', name: 'FastAPI', family: 'Cloud & Delivery' },
    ],
  },
  {
    family: 'Tools',
    skills: [
      { symbol: 'Gi', name: 'Git', family: 'Tools' },
      { symbol: 'Gl', name: 'GitLab', family: 'Tools' },
      { symbol: 'Vc', name: 'VS Code', family: 'Tools' },
      { symbol: 'Jp', name: 'Jupyter', family: 'Tools' },
    ],
  },
  {
    family: 'Engineering Practice',
    skills: [
      { symbol: 'At', name: 'Automated Testing', family: 'Engineering Practice' },
      { symbol: 'Pd', name: 'Production Debugging', family: 'Engineering Practice' },
      { symbol: 'Dc', name: 'Documentation', family: 'Engineering Practice' },
    ],
  },

]

export interface ExperienceEntry {
  title: string
  company: string
  location: string
  start: string
  end: string
  bullets: string[]
  url?: string
  logo?: string
  education?: boolean
  bonus?: boolean // dateless extra stop, shown as "Bonus"
  stats?: { value: number; label: string; href: string }[] // clickable number tiles
  short?: string[] // compact bullets shown on mobile instead of `bullets`
  shortTitle?: string // compact title shown on mobile
  publication?: { title: string; url: string } // linked paper shown under the entry
}

export const EXPERIENCE: ExperienceEntry[] = [
  {
    title: 'AI Engineer II',
    company: 'BizLink',
    url: 'https://www.bizlinktech.com/',
    logo: '/logos/bizlink.svg',
    location: 'Taiwan',
    start: 'Aug 2025',
    end: 'Present',
    bullets: [
      'Delivered 10+ enterprise AI agents, from architecture and integration to production deployment on GCP.',
      'Own internal AI projects spanning business intelligence, reporting automation, sales forecasting and office assistance.',
      'Manage two engineers within a four-person R&D team, providing technical direction and coordinating delivery.',
      'Integrated LLMs, VLMs and multimodal agents into enterprise workflows using Vertex AI and REST APIs.',
      'Containerised AI workloads with Docker and Kubernetes; applied MLOps CI/CD, GPU scheduling and performance tuning.',
      'Defined reusable patterns for open-source agent frameworks, evaluation, monitoring and guardrails.',
    ],
    short: [
      '10+ enterprise AI agents delivered on GCP',
      'Own reporting, forecasting and office-assistant projects',
      'Manage two engineers in a four-person R&D team',
      'LLM, VLM and multimodal services via Vertex AI + APIs',
      'Docker, Kubernetes, MLOps CI/CD and GPU optimisation',
      'Reusable architecture, evaluation, monitoring and guardrails',
    ],
  },
  {
    title: 'Senior Software Engineer',
    company: 'Karma Medical Products',
    url: 'https://www.karmamedical.com/',
    logo: '/logos/karma.png',
    location: 'Taiwan',
    start: 'Oct 2021',
    end: 'Jul 2025',
    bullets: [
      'Built AI posture detection and pressure alerts for intelligent assistive technology using embedded sensor data.',
      'Developed cross-platform mobile apps integrated with custom medical hardware.',
      'Automated actuator and sensor testing, reducing manual QA time by 90% and improving remote testability by 75%.',
      'Co-invented two international patent applications and contributed to the 2025 Taiwan Excellence Award-winning product.',
      'Diagnosed software, hardware and system issues; collaborated with European teams on CE/FDA compliance-related engineering.',
    ],
    short: [
      'AI posture detection and pressure alerts',
      'Cross-platform apps integrated with medical hardware',
      'Test automation: QA time −90%, remote testability +75%',
      'Two patent applications and Taiwan Excellence 2025 contribution',
      'Hardware/software debugging and CE/FDA collaboration',
    ],
  },
  {
    title: 'Open Source Contributor',
    company: 'GitHub',
    url: 'https://github.com/Laihu08',
    location: 'Remote',
    start: '',
    end: '',
    bonus: true,
    bullets: [
      // filled from CONTRIBUTIONS below (kept current by the OSS routine)
    ],
  },
]

export interface StoryStep {
  heading: string
  text: string
}

export interface ContributionEntry {
  repo: string
  status?: 'open' | 'merged' | 'closed' // live, from oss-live.json
  repoUrl: string
  stars: number
  logo?: string
  logoWordmark?: boolean
  banner: string
  bannerAlt: string
  pr: number
  label: string // small caption above the cover diagram
  diagramTitle: string
  flow: [string, string, string] // use \n for a line break
  footNote: string
  title: string
  summary: string
  cvLine?: string // résumé-style line for the Experience section
  skills: string[]
  story: {
    title: string
    lead: string
    steps: StoryStep[]
    links: { label: string; url: string }[]
  }
}

const GH = 'https://raw.githubusercontent.com'

// Hand-written stories. New ones are added to contributions-extra.json by the OSS team;
// stars and status are refreshed in oss-live.json (OSS/tools/portfolio/update.py).
const BASE_CONTRIBUTIONS: ContributionEntry[] = [
  {
    repo: 'OpenSandbox',
    repoUrl: 'https://github.com/opensandbox-group/OpenSandbox',
    stars: 16436,
    logo: `${GH}/opensandbox-group/OpenSandbox/main/docs/public/images/logo.svg`,
    banner: `${GH}/opensandbox-group/OpenSandbox/main/docs/public/images/architecture-overview.svg`,
    bannerAlt: "OpenSandbox's official architecture overview",
    pr: 2559,
    label: 'Find the right sandbox by its details',
    diagramTitle: 'Search sandboxes by team or environment',
    flow: ['Find a\nsandbox', 'Search\nby details', 'Matching\nsandboxes'],
    footNote: 'Search only what matches',
    title: 'Find sandboxes by team or environment',
    summary:
      'I updated OpenSandbox to search by details like team or environment first, so it can return matching sandboxes without loading unrelated ones.',
    cvLine:
      'Pushed sandbox search filters down to Kubernetes label selectors so non-matching sandboxes are never loaded; validated with 255 unit and integration tests',
    skills: ['Python', 'Kubernetes', 'Label selectors', 'Unit & integration testing'],
    story: {
      title: 'Find sandboxes using their details',
      lead: 'Previously, OpenSandbox loaded every sandbox before checking which ones matched the requested details.',
      steps: [
        {
          heading: 'The problem',
          text: 'When someone searched by details such as team or environment, the system first loaded every sandbox and only then looked for matches.',
        },
        {
          heading: 'My fix',
          text: 'I changed the search so it can narrow down the sandboxes using those details before loading the results. A second check remains to keep the behavior consistent when a detail cannot be used in the initial search.',
        },
        {
          heading: 'The outcome',
          text: 'The change was tested with 255 passing unit and integration tests. It avoids loading sandboxes that can already be excluded by the search details; no specific speed improvement was measured.',
        },
      ],
      links: [
        { label: 'Read PR #2559', url: 'https://github.com/opensandbox-group/OpenSandbox/pull/2559' },
        { label: 'Related issue #2502', url: 'https://github.com/opensandbox-group/OpenSandbox/issues/2502' },
      ],
    },
  },
  {
    repo: 'Headroom',
    repoUrl: 'https://github.com/headroomlabs-ai/headroom',
    stars: 78766,
    banner: `${GH}/headroomlabs-ai/headroom/main/.github/assets/hero.svg`,
    bannerAlt: 'Headroom’s official repository banner showing context compression and preserved content',
    pr: 4626,
    label: 'Protect the original instructions',
    diagramTitle: 'Keep valid instructions intact',
    flow: ['Read the\nmarkers', 'Recognize\nvalid content', 'Keep the\ninstruction'],
    footNote: 'Protect useful context',
    title: 'Stopped valid instructions being mistaken for broken ones',
    summary:
      'I fixed a bug that could discard valid text just because it began and ended with different pieces of compression syntax.',
    cvLine:
      'Fixed context-compression marker parsing that discarded valid LLM instructions, preserving prompt integrity in the compression pipeline',
    skills: ['Python', 'String handling', 'pytest', 'Ruff & mypy'],
    story: {
      title: 'Keep valid instructions from being discarded',
      lead: 'Headroom shortens AI instructions before sending them to a model. This fix prevents valid original text from being mistaken for compression instructions.',
      steps: [
        {
          heading: 'The problem',
          text: 'The system could mistake a real instruction for an internal marker if that instruction happened to start and end with different marker-like pieces of text.',
        },
        {
          heading: 'My fix',
          text: 'I narrowed the check so it rejects only a standalone marker, not real text that happens to contain marker-like pieces at its beginning and end.',
        },
      ],
      links: [
        { label: 'Read PR #4626', url: 'https://github.com/headroomlabs-ai/headroom/pull/4626' },
        { label: 'Headroom repository', url: 'https://github.com/headroomlabs-ai/headroom' },
      ],
    },
  },
  {
    repo: 'Ouroboros',
    repoUrl: 'https://github.com/Q00/ouroboros',
    stars: 6311,
    logo: `${GH}/Q00/ouroboros/main/docs/images/ouroboros.png`,
    banner: `${GH}/Q00/ouroboros/main/docs/images/social-preview.png`,
    bannerAlt: "Ouroboros's official social preview artwork",
    pr: 2818,
    label: 'Get AI answers in the expected format',
    diagramTitle: 'Help the model follow answer instructions',
    flow: ['Answer\ninstructions', 'Compatible\nrequest', 'Structured\nanswer'],
    footNote: 'Make the format clear to the model',
    title: 'Help AI return answers in the requested format',
    summary:
      'I fixed how Ouroboros prepares structured-answer requests, so AI providers can understand the requested JSON format instead of rejecting it.',
    cvLine:
      'Fixed structured-output requests sent through LiteLLM so providers accept JSON Schema response formats; added regression tests across providers',
    skills: ['Python', 'LiteLLM', 'JSON Schema', 'pytest'],
    story: {
      title: 'Help AI return answers in the expected format',
      lead: 'Some AI providers need JSON-format instructions wrapped in a specific way before they can return structured answers.',
      steps: [
        {
          heading: 'The problem',
          text: 'Ouroboros passed some JSON answer formats to LiteLLM without the name and schema fields that certain providers expect, causing structured-answer requests to fail.',
        },
        {
          heading: 'My fix',
          text: 'I added a small conversion that wraps a bare JSON schema in the expected format, while leaving already-wrapped formats and other response types unchanged.',
        },
        {
          heading: 'The outcome',
          text: 'Added tests for bare and already-wrapped schemas, preserving caller input and existing JSON-object behavior. The PR reports 1,680 provider tests passing, one skipped, and one environment-related failure also present on the main branch.',
        },
      ],
      links: [{ label: 'Read PR #2818', url: 'https://github.com/Q00/ouroboros/pull/2818' }],
    },
  },
  {
    repo: 'Paperclip',
    repoUrl: 'https://github.com/paperclipai/paperclip',
    stars: 110860,
    logo: `${GH}/paperclipai/paperclip/master/docs/images/logo-light.svg`,
    logoWordmark: true,
    banner: `${GH}/paperclipai/paperclip/master/doc/assets/banner.jpg`,
    bannerAlt: "Paperclip's official repository banner",
    pr: 18589,
    label: 'Connect more tools with the sign-in they support',
    diagramTitle: 'A service can connect without extra sign-in grants',
    flow: ['Choose a\nservice', 'Approve\nsign-in', 'Connect\nsuccessfully'],
    footNote: 'Refresh tokens are optional',
    title: 'Connect services that use simpler sign-in',
    summary:
      'I updated Paperclip to accept a valid sign-in when a service provides an authorization code but does not offer an optional refresh token.',
    cvLine:
      'Added OAuth authorization-code support for providers without refresh tokens, extending third-party service integration',
    skills: ['TypeScript', 'OAuth', 'Integration testing', 'Vitest'],
    story: {
      title: 'Connect services with simpler sign-in',
      lead: 'Some services provide the sign-in code an app needs, but do not provide an optional token for refreshing the connection later.',
      steps: [
        {
          heading: 'The problem',
          text: 'Paperclip rejected certain OAuth registrations when the service returned an authorization code but did not include a refresh-token grant.',
        },
        {
          heading: 'My fix',
          text: 'I updated registration validation to require the authorization-code grant while treating the refresh-token grant as optional. Existing response checks and safety boundaries remain in place.',
        },
        {
          heading: 'The outcome',
          text: 'The PR reports 504 passing tests across two integration test files, a successful TypeScript check, and passing module-boundary checks.',
        },
      ],
      links: [{ label: 'Read PR #18589', url: 'https://github.com/paperclipai/paperclip/pull/18589' }],
    },
  },
  {
    repo: 'Paperclip',
    repoUrl: 'https://github.com/paperclipai/paperclip',
    stars: 110860,
    logo: `${GH}/paperclipai/paperclip/master/docs/images/logo-light.svg`,
    logoWordmark: true,
    banner: `${GH}/paperclipai/paperclip/master/doc/assets/banner.jpg`,
    bannerAlt: "Paperclip's official repository banner",
    pr: 18580,
    label: 'Let trusted webhook requests reach the right routine',
    diagramTitle: 'Check the right signature on a webhook',
    flow: ['Webhook\narrives', 'Check secure\nsignature', 'Start the\nroutine'],
    footNote: 'Prefer the SHA-256 signature',
    title: 'Make trusted webhook triggers work reliably',
    summary:
      'I fixed a webhook issue where Paperclip could reject a valid request when the sender included both older and newer signature headers.',
    cvLine:
      'Made HMAC-SHA256 webhook verification accept mixed legacy and current signature headers, so trusted routine triggers fire reliably',
    skills: ['TypeScript', 'Webhooks', 'HMAC-SHA256', 'Vitest'],
    story: {
      title: 'Help valid webhook requests reach their routine',
      lead: 'A webhook can include more than one signature header. Paperclip needs to check the SHA-256 signature for this trigger type.',
      steps: [
        {
          heading: 'The problem',
          text: 'When a sender included both the older signature header and the SHA-256 header, Paperclip checked the older one first and could reject a valid webhook.',
        },
        {
          heading: 'My fix',
          text: 'I changed the webhook trigger to prefer the SHA-256 signature header, while keeping the existing fallback for senders that provide only the other header.',
        },
        {
          heading: 'The outcome',
          text: 'The PR reports 81 passing routine-service tests, 16 passing route tests, a successful TypeScript check, and passing module-boundary checks.',
        },
      ],
      links: [{ label: 'Read PR #18580', url: 'https://github.com/paperclipai/paperclip/pull/18580' }],
    },
  },
  {
    repo: 'NWT Reading',
    repoUrl: 'https://github.com/searchwork/nwt-reading',
    stars: 26,
    logo: `${GH}/searchwork/nwt-reading/main/assets/launcher/icon.png`,
    banner: `${GH}/searchwork/nwt-reading/main/assets/store_presence/feature_graphic.png`,
    bannerAlt: "NWT Reading's official app feature graphic",
    pr: 255,
    label: 'Keep the calendar readable on small screens',
    diagramTitle: 'A year label that fits different screens',
    flow: ['Large\nyear text', 'Fit the\nscreen', 'Readable\ncalendar'],
    footNote: 'Make room for larger text',
    title: 'Keep calendar text from overlapping on iPhone',
    summary:
      'I adjusted the plan card’s year text to fit the screen, helping prevent it from colliding with the days-left indicator when people use larger text.',
    cvLine:
      'Made a Flutter calendar card layout responsive to screen width and accessibility text sizes on iOS',
    skills: ['Flutter', 'Dart', 'Responsive UI', 'Accessibility'],
    story: {
      title: 'Keep calendar text from overlapping on iPhone',
      lead: 'The year on a plan card could collide with the days-left indicator when the screen was narrow or text was enlarged.',
      steps: [
        {
          heading: 'The problem',
          text: 'The plan card used a fixed-size year label. On iPhones, especially with larger system text, it could overlap nearby calendar information.',
        },
        {
          heading: 'My fix',
          text: 'I changed the year label to size itself based on the available screen width and use the app’s display text styling.',
        },
        {
          heading: 'The outcome',
          text: 'The PR reports checks on iPhone 16 Pro and other iOS screen sizes, including larger text settings, to confirm the card remains readable.',
        },
      ],
      links: [{ label: 'Read PR #255', url: 'https://github.com/searchwork/nwt-reading/pull/255' }],
    },
  },
]

type Live = { stars?: number; status?: 'open' | 'merged' | 'closed' }
const LIVE = (ossLive as { items: Record<string, Live> }).items

export const CONTRIBUTIONS: ContributionEntry[] = [
  ...BASE_CONTRIBUTIONS,
  ...(extraContributions as ContributionEntry[]),
]
  .map((c) => ({ ...c, ...LIVE[`${c.repoUrl}#${c.pr}`] }))
  .filter((c) => c.status !== 'closed')

// Keep every card of the same repo on one logo and banner: the first card listed for a
// repo sets them, so auto-added contributions can't pick a different variant.
{
  const look = new Map<string, Pick<ContributionEntry, 'logo' | 'logoWordmark' | 'banner' | 'bannerAlt'>>()
  for (const c of CONTRIBUTIONS) {
    const first = look.get(c.repoUrl)
    if (first) Object.assign(c, first)
    else look.set(c.repoUrl, { logo: c.logo, logoWordmark: c.logoWordmark, banner: c.banner, bannerAlt: c.bannerAlt })
  }
}

// Eight verified merged contributions highlight distinct senior engineering skills.
const FEATURED_PR_KEYS = [
  'https://github.com/opensandbox-group/OpenSandbox#2559',
  'https://github.com/headroomlabs-ai/headroom#4626',
  'https://github.com/Q00/ouroboros#2818',
  'https://github.com/invoke-ai/InvokeAI#10313',
  'https://github.com/openlit/openlit#1942',
  'https://github.com/HKUDS/DeepTutor#3376',
  'https://github.com/algorithmicsuperintelligence/openevolve#616',
  'https://github.com/OpenMontageInc/OpenMontage#979',
]
export const FEATURED_CONTRIBUTIONS = FEATURED_PR_KEYS.flatMap((key) => {
  const entry = CONTRIBUTIONS.find((c) => `${c.repoUrl}#${c.pr}` === key && c.status === 'merged')
  return entry ? [entry] : []
})

// Open Source Contributor stat tiles, generated from the contribution cards and live data,
// so every routine update (new PR, merge) also updates the Experience section.
function ossStats(): NonNullable<ExperienceEntry['stats']> {
  const merged = CONTRIBUTIONS.filter((c) => c.status === 'merged').length
  const github = (ossLive as { githubContributions: number }).githubContributions
  return [
    { value: CONTRIBUTIONS.length, label: 'Pull requests', href: '#open-source' },
    { value: merged, label: 'Merged', href: '#open-source' },
    { value: github, label: 'GitHub contributions', href: '#open-source' },
  ]
}
const OSS_ENTRY = EXPERIENCE.find((e) => e.title === 'Open Source Contributor')!
OSS_ENTRY.stats = ossStats()

export interface ProjectEntry {
  title: string
  kind: string // e.g. "Personal Project", "M.Sc. Thesis"
  mark: string // short category shown top-right on the cover
  label: string // small caption above the cover diagram
  diagramTitle: string
  flow: [string, string, string] // use \n for a line break
  footNote: string
  summary: string
  tags: string[]
  url?: string
  releaseUrl?: string
  demoUrl?: string
  browserDemoUrl?: string
  freeUrl?: string
  artwork?: { banner: string; logo: string; alt: string }
}

const ALL_PROJECTS: ProjectEntry[] = [
  {
    title: 'ProofPR',
    kind: 'ProofPR',
    artwork: {
      banner: '/project-art/proofpr-banner.webp',
      logo: '/project-art/proofpr-logo.webp',
      alt: 'ProofPR banner: a failed test becomes a passing test.',
    },
    mark: 'Open source',
    label: 'Give reviewers test evidence they can check',
    diagramTitle: 'One test: failing before, passing after',
    flow: ['Baseline\nJUnit report', 'Candidate\nJUnit report', 'Reviewable\nevidence'],
    footNote: 'Offline CLI · MIT',
    summary:
      'Compares paired JUnit reports and turns a functional regression into a concise Markdown or JSON summary. Validated on a public Headroom bug fix using the same test before and after.',
    tags: ['Python', 'JUnit XML', 'GitHub Actions', 'Agent Skills'],
    url: 'https://github.com/Laihu08/ProofPR',
    releaseUrl: 'https://github.com/Laihu08/ProofPR/releases/tag/v0.2.1',
    browserDemoUrl: 'https://laihu08-proofpr.static.hf.space/',
    demoUrl: 'https://github.com/Laihu08/ProofPR/blob/main/docs/headroom-pilot.md',
    freeUrl: 'https://www.agensi.io/skills/proofpr-junit-test-evidence-for-pull-requests',
  },
  {
    title: 'Retake',
    kind: 'Retake',
    artwork: {
      banner: '/project-art/retake-banner.webp',
      logo: '/project-art/retake-logo.webp',
      alt: 'Retake banner: a recovery path branches from a checkpoint without changing the original timeline.',
    },
    mark: 'Open source',
    label: 'Recover useful work when an agent goes off track',
    diagramTitle: 'Pick a checkpoint without overwriting your branch',
    flow: ['Inspect\nsession', 'Compare\ncheckpoints', 'Recover\nin a worktree'],
    footNote: 'Local Git workflow · MIT',
    summary:
      'Inspects Claude Code and Codex sessions and recovers an opt-in checkpoint into a separate Git worktree. The original checkout stays intact, and recorded commands are never replayed.',
    tags: ['Python', 'Git worktrees', 'SQLite', 'Optional Ollama'],
    url: 'https://github.com/Laihu08/retake',
    releaseUrl: 'https://github.com/Laihu08/retake/releases/tag/v0.2.1',
    demoUrl: 'https://github.com/Laihu08/retake/tree/main/examples/capsulate',
    freeUrl: 'https://www.agensi.io/skills/retake-recover-ai-coding-work-in-git',
  },
  {
    title: 'Enterprise Multi-Agent AI Delivery',
    kind: 'BizLink · Case Study',
    mark: 'Enterprise AI',
    label: 'Automate complex internal business workflows',
    diagramTitle: 'Enterprise requests to reliable agent outputs',
    flow: ['Business\nworkflow', 'Agent orchestration\n+ tools', 'Evaluated\noutput'],
    footNote: 'Conceptual architecture · GCP',
    summary: 'Problem: internal teams need reliable reporting, forecasting and assistance. My role: own AI delivery, integrate models and enterprise APIs, and guide engineering implementation. Result: delivered 10+ enterprise AI agents with production evaluation, monitoring and guardrails. Architecture is intentionally high-level.',
    tags: ['Multi-agent systems', 'Vertex AI', 'GCP', 'MLOps', 'Technical leadership'],
  },
  {
    title: 'Intelligent Seating and Sensor-Driven Care',
    kind: 'Karma Medical · Case Study',
    mark: 'Medical AI',
    label: 'Connect embedded sensors to intelligent feedback',
    diagramTitle: 'Pressure measurements to meaningful posture alerts',
    flow: ['Embedded\nsensors', 'Posture & pressure\nlogic', 'Mobile feedback\n+ remote QA'],
    footNote: 'Conceptual architecture · Medical devices',
    summary: 'Problem: provide useful posture and pressure feedback while making hardware testing repeatable. My role: develop sensor-driven AI, mobile integration and actuator/sensor test automation. Result: 90% less manual QA time and 75% improved remote testability.',
    tags: ['Machine learning', 'Embedded sensors', 'BLE', 'Flutter', 'Test automation'],
  },
  {
    title: 'LLM Multi-Agent Planning System',
    kind: 'Personal / Research Project',
    mark: 'AI System',
    label: 'Plan complex tasks with a team of AI agents',
    diagramTitle: 'Turn a complex request into a grounded plan',
    flow: ['Task', 'Orchestrator', 'AI agents\n+ knowledge'],
    footNote: 'GPT · Claude · LLaMA · RAG',
    summary:
      'An agentic orchestration platform that uses multiple language models and retrieval to make long-context planning more grounded. Dockerized for reproducible deployment.',
    tags: ['OpenAI GPT', 'Claude', 'LLaMA 2', 'Mistral', 'RAG', 'Vector databases', 'Docker'],
  },
  {
    title: 'Self-Supervised Depth Completion for 3D Object Detection',
    kind: 'M.Sc. Thesis',
    mark: 'Computer Vision',
    label: 'Help vehicles understand the road in 3D',
    diagramTitle: 'Fill in missing depth to see the scene more clearly',
    flow: ['LiDAR\n+ RGB', 'Complete\ndepth', '3D object\ndetection'],
    footNote: 'Self-supervised learning',
    summary:
      'A self-supervised framework that combines sparse LiDAR with RGB images to create dense depth maps for autonomous driving. Evaluated on the KITTI benchmark.',
    tags: ['Python', 'Self-supervised learning', 'LiDAR', 'RGB', 'KITTI'],
    url: 'https://github.com/Laihu08/DepthCompletion-3DObjectDetection',
  },
  {
    title: 'LLM RAG Chatbot',
    kind: 'Personal Project',
    mark: 'RAG Chatbot',
    label: 'Ask questions about your own documents',
    diagramTitle: 'Find relevant knowledge before answering',
    flow: ['Question', 'Search\nknowledge', 'Grounded\nanswer'],
    footNote: 'Local or cloud models',
    summary:
      'A chatbot that answers questions from a knowledge base using retrieval-augmented generation and ChromaDB. Run it locally with Mistral 7B through Ollama, or use OpenAI GPT.',
    tags: ['Python', 'RAG', 'ChromaDB', 'Ollama', 'Mistral 7B', 'OpenAI', 'Streamlit'],
    url: 'https://github.com/Laihu08/llm-rag-chatbot',
  },
  {
    title: 'Hybrid AI Chatbot (CAG + RAG)',
    kind: 'Personal Project',
    mark: 'CAG + RAG',
    label: 'Balance quick answers with up-to-date information',
    diagramTitle: 'Use a cache first, then retrieve fresh knowledge',
    flow: ['Question', 'Check\nthe cache', 'Fresh\nanswer'],
    footNote: 'Speed and freshness',
    summary:
      'Combines cache-augmented generation for quick answers with retrieval-augmented generation when fresh information is needed, balancing response speed and knowledge freshness.',
    tags: ['Python', 'CAG', 'RAG'],
    url: 'https://github.com/Laihu08/Hybrid-AI-Chatbot-CAG-RAG-',
  },
]

// Prioritise engineering products, enterprise case studies and graduate research.
export const PROJECTS = ALL_PROJECTS.filter((p) => !['LLM Multi-Agent Planning System', 'LLM RAG Chatbot', 'Hybrid AI Chatbot (CAG + RAG)'].includes(p.title))
export const ADDITIONAL_PROJECTS = ALL_PROJECTS.filter((p) => !PROJECTS.includes(p))

// Education sits in the same timeline as work, after it (no scores shown).
export const TIMELINE: ExperienceEntry[] = [
  ...EXPERIENCE,
  {
    title: 'M.Sc. Electrical Engineering (ML / AI)',
    company: 'National Chung Cheng University',
    url: 'https://www.ccu.edu.tw/',
    logo: '/logos/nccu.png',
    location: 'Taiwan',
    start: 'Sep 2019',
    end: 'Sep 2021',
    education: true,
    bullets: ['Graduate research: self-supervised depth completion for autonomous-driving 3D object detection, combining LiDAR and RGB imagery and evaluated on KITTI.'],
    short: ['ML/AI research: LiDAR + RGB depth completion, evaluated on KITTI'],
  },
  {
    title: 'B.Tech Electronics and Instrumentation Engineering',
    shortTitle: 'B.Tech Electronics & Instrumentation',
    company: 'SRM Institute of Science and Technology',
    url: 'https://www.srmist.edu.in/',
    logo: '/logos/srm.png',
    location: 'India',
    start: 'Jul 2015',
    end: 'May 2019',
    education: true,
    bullets: [],
    publication: {
      title: 'A hybrid feature extraction approach for the detection of melanoma using neural network',
      url: 'https://www.researchgate.net/publication/334540517_A_hybrid_feature_extraction_approach_for_the_detection_of_melanoma_using_neural_network',
    },
  },
]

export interface CertificationEntry {
  title: string
  issuer: string
  date: string
  logo: string // image path under /public, or 'microsoft' | 'googlecloud' | 'nvidia' for inline marks
}

const ALL_CERTIFICATIONS: CertificationEntry[] = [
  { title: 'AI Infrastructure and Operations Fundamentals', issuer: 'NVIDIA', date: 'Oct 2026', logo: 'nvidia' },
  { title: 'AI and Career Empowerment', issuer: 'Robert H. Smith School of Business', date: 'Mar 2026', logo: '/logos/umd-smith.png' },
  { title: 'Understanding Agentic AI', issuer: 'Digital Workforce Services', date: 'May 2025', logo: '/logos/digital-workforce.png' },
  { title: 'Develop a RAG-based Solution with Azure AI Foundry', issuer: 'Microsoft', date: 'Apr 2025', logo: 'microsoft' },
  { title: 'Evaluate Generative AI Performance in Azure AI Foundry', issuer: 'Microsoft', date: 'Apr 2025', logo: 'microsoft' },
  { title: 'LangChain for LLM Application Development', issuer: 'DeepLearning.AI', date: 'Mar 2025', logo: '/logos/deeplearning-ai.png' },
  { title: 'Prompt Design in Vertex AI', issuer: 'Google Cloud', date: 'Mar 2025', logo: 'googlecloud' },
]

export const CERTIFICATIONS = [
  ...ALL_CERTIFICATIONS.filter((c) => c.issuer === 'NVIDIA'),
  ...ALL_CERTIFICATIONS.filter((c) => c.title === 'Evaluate Generative AI Performance in Azure AI Foundry'),
  ...ALL_CERTIFICATIONS.filter((c) => c.issuer === 'Google Cloud'),
]
export const OTHER_CERTIFICATIONS = ALL_CERTIFICATIONS.filter((c) => !CERTIFICATIONS.includes(c))

// About Me — professional positioning.
export const ABOUT_LINES = [
  'I build reliable AI systems for industry and healthcare, from architecture to real-world deployment.',
  'At BizLink, I have delivered 10+ enterprise AI agents and manage two engineers in a four-person R&D team.',
  'My background spans machine-learning research, intelligent medical technology, patent contributions and open-source AI infrastructure.',
]

export const ABOUT_TAGS = ['Enterprise AI', 'Agentic AI', 'Technical leadership', 'Medical AI', 'AI reliability']

// Shown under the name on the opening screen.
export const HERO_STATS = [
  { value: 5, suffix: '+', label: 'Years of experience' },
  { value: 2, suffix: '', label: 'Patent applications', icon: 'patent' as const, href: '#achievements' },
  {
    value: (ossLive as { githubContributions: number }).githubContributions,
    suffix: '',
    label: 'GitHub contributions',
    href: 'https://github.com/Laihu08',
    sub: [
      { value: CONTRIBUTIONS.length, label: 'Pull requests', short: 'PR' },
      { value: CONTRIBUTIONS.filter((c) => c.status === 'merged').length, label: 'Merged' },
    ],
  },
]


export interface AchievementEntry {
  title: string
  detail: string
  logo: string // image path under /public, or 'patent' for the inline icon
  links?: { label: string; href: string }[]
}

export const ACHIEVEMENTS: AchievementEntry[] = [
  {
    title: 'Co-inventor on 2 patent inventions',
    detail: 'Sitting-pressure detection and sitting-posture adjustment at Karma Medical Products',
    logo: 'patent',
    links: [
      { label: 'Taiwan', href: 'https://patents.google.com/patent/TWI909827B/en' },
      { label: 'Europe', href: 'https://data.epo.org/publication-server/rest/v1.2/patents/EP4775187NWA1/document.pdf' },
      { label: 'China', href: 'https://patents.google.com/patent/CN122070870A/en' },
    ],
  },
  {
    title: '2025 Taiwan Excellence Award',
    detail: 'Contributed to intelligent seating and sensor-driven assistive technology at Karma Medical Products',
    logo: '/logos/taiwan-excellence.svg',
  },
]
