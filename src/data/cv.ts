// Single source of truth for the /cv page. All 8 visual variants consume this
// data — never hardcode CV content inside a variant component.
//
// Content is locked (reviewed line-by-line with the candidate). Edits here
// propagate to every variant. Tuned for AI / Product Engineer roles, with the
// summary's closing paragraph aimed at customer-facing / forward-deployed work.

import { encoreshotUrl, portfolioUrl } from '@/lib/encoreshot';

export type CVLink = {
  label: string;
  href: string;
  // short display value (e.g. "antwansherif.com" without the protocol)
  display: string;
};

export type CVBulletGroup = {
  // optional sub-heading within a role (e.g. "Growth & Revenue")
  heading?: string;
  bullets: string[];
};

export type CVExperience = {
  company: string;
  role: string;
  start: string; // display string, e.g. "Dec 2025"
  end: string; // display string, e.g. "Apr 2026" or "Present"
  // one-line context about the company
  context: string;
  // optional status badge next to the company (e.g. "Acquired ’24")
  tag?: string;
  tagTone?: 'neutral' | 'success' | 'amber' | 'violet';
  groups: CVBulletGroup[];
};

export type CVSkillGroup = {
  category: string;
  items: string[];
};

export type CVProject = {
  name: string;
  // e.g. "Solo Founder" or "Freelance"
  role?: string;
  href?: string;
  // short status badge shown next to the title (e.g. "In development",
  // "Acquired ’24"). tagTone selects the badge color.
  tag?: string;
  tagTone?: 'neutral' | 'success' | 'amber' | 'violet';
  description: string;
  tech: string[];
};

export type CVEntry = {
  // generic list entry used for recognition, leadership, training
  title: string;
  detail?: string;
};

export type CVLanguage = {
  language: string;
  level: string;
};

// Section headings live in data (not hardcoded) so they're editable in the
// in-place editor and travel with the "Copy data JSON" export.
export type CVLabels = {
  summary: string;
  experience: string;
  projects: string;
  skills: string;
  recognition: string;
  leadership: string;
  training: string;
  languages: string;
  education: string;
};

// One education credential (degree, diploma, program). Rendered in list order.
export type CVEducationEntry = {
  title: string;
  detail: string;
};

export type CVData = {
  name: string;
  title: string;
  location: string;
  email: string;
  phone: string;
  links: CVLink[];
  labels: CVLabels;
  summary: string[];
  experience: CVExperience[];
  skills: CVSkillGroup[];
  projects: CVProject[];
  recognition: CVEntry[];
  leadership: CVEntry[];
  training: CVEntry[];
  languages: CVLanguage[];
  // Ordered list of credentials (most recent first).
  education: CVEducationEntry[];
};

// === CV-DATA-START (the block below is regenerated when you click
// "Save" in /cv/edit — keep these sentinel comments intact) ===
export const CV: CVData = {
  name: 'Antwan Sherif Labib',
  title: 'Senior Software Engineer · AI & Product',
  location: 'Berlin, Germany',
  email: 'antwansherif@gmail.com',
  phone: '+49 1520 7282272',
  links: [
    {
      label: 'Portfolio',
      // Base UTM (source only); the render surface stamps utm_medium=web|pdf and
      // CVDocument applies utm_campaign per company. Display stays clean.
      href: portfolioUrl({}),
      display: 'antwansherif.com'
    },
    {
      label: 'LinkedIn',
      href: 'https://linkedin.com/in/antwansherif',
      display: 'AntwanSherif'
    },
    {
      label: 'GitHub',
      href: 'https://github.com/AntwanSherif',
      display: 'AntwanSherif'
    }
  ],
  labels: {
    summary: 'Summary',
    experience: 'Work Experience',
    projects: 'Side Projects',
    skills: 'Skills',
    recognition: 'Recognition',
    leadership: 'Leadership',
    training: 'Training',
    languages: 'Languages',
    education: 'Education'
  },
  summary: [
    'Senior software engineer with 10+ years building revenue-critical, customer-facing products across consumer, fintech, and SaaS platforms. Highlights: **+18% AOV** growth at Flink, ~**€1M/year** in infrastructure savings at Trade Republic, and a Vodafone self-service app used by over **2 million** customers.',
    'Combines frontend expertise with product thinking to build AI-native products and developer tooling. Works with multimodal AI and evaluation pipelines, and uses deterministic tools to cut unnecessary model inference.'
  ],
  experience: [
    {
      company: 'Trade Republic',
      role: 'Senior Software Engineer (Web Platform)',
      start: 'Dec 2025',
      end: 'Apr 2026',
      context: "Europe's largest savings & investing platform · 11M+ customers",
      groups: [
        {
          heading: 'Platform SDKs · Vendor Abstraction & Cost Reduction',
          bullets: [
            'Designed and built a GDPR-compliant *Analytics SDK* replacing an unsustainable ~**€1M/year** external vendor contract; conducted a full deprecation impact analysis across all web projects confirming no breaking usages and unblocking the migration.',
            "Designed and shipped a vendor-agnostic GDPR-compliant *Observability SDK* that set the web org's best practices."
          ]
        },
        {
          heading: 'AI Tooling & Developer Experience',
          bullets: [
            'Packaged the Dependabot vulnerability remediation workflow into a reusable Claude slash command, adopted by all web teams. A multi-step manual process became a **< 3-minute** fix.',
            'Built MCP servers for the *Observability* & *Analytics* SDKs, cutting the team\'s adoption to **under one day**.'
          ]
        }
      ]
    },
    {
      company: 'Flink SE',
      role: 'Senior Software Engineer',
      start: 'Apr 2023',
      end: 'Nov 2025',
      context: 'On-demand grocery delivery  ·  DE · NL · FR',
      groups: [
        {
          heading: 'Growth & Revenue',
          bullets: [
            'Led frontend architecture and rollout of key monetization initiatives, including Range Promotions (**+18% AOV**, **+12% add-to-cart**), Max Discount Quantity (**+5% AOV**), and Next Day Delivery (**+9% AOV**).',
            'Owned deals, auth, cart & checkout flows (**25K+ DAU**) and shipped revenue-critical features with zero production regressions.'
          ]
        },
        {
          heading: 'Business & Operational Enablement',
          bullets: [
            'Scaled the consumer-side Backoffice for pricing & promotions experiments, cutting configuration time from **~2 days to ~2 hours**, and in-housing key features off 3rd-party services.'
          ]
        },
        {
          heading: 'Mentorship & Culture',
          bullets: ['Mentored 2 engineers through structured growth plans; both went on to own features end to end.']
        }
      ]
    },
    {
      company: 'Shore GmbH',
      role: 'Senior Frontend Engineer',
      start: 'Nov 2021',
      end: 'Nov 2022',
      context: 'B2B SaaS digitizing local businesses across Europe · acquired by group.one',
      groups: [
        {
          heading: 'Performance & Optimization',
          bullets: [
            'Led a cross-functional root-cause analysis and shipped progressive loading, which cut initial page load (FCP) from **5s to 400ms**.'
          ]
        },
        {
          heading: 'Modernization & Architecture',
          bullets: [
            'Migrated legacy Elm micro-frontends to React/TypeScript. Learned Elm in 5 days for the take-home that landed the role.',
            'Introduced automated E2E tests, improving release confidence and reducing regressions.'
          ]
        }
      ]
    },
    {
      company: 'Vodafone Intelligent Solutions (VOIS)',
      role: 'Senior Frontend Engineer',
      start: 'Jan 2018',
      end: 'Oct 2021',
      context: "Vodafone Group's technology & digital-transformation arm · 28 countries",
      groups: [
        {
          heading: 'Product & Engineering',
          bullets: [
            "Built Vodafone Turkey's *Product Selector*, a consumer self-service app used by **2M+ customers** across all Vodafone Turkey retail stores.",
            'Migrated the legacy Vodafone DE sales-agent app to React/TypeScript.',
            "Rebuilt Vodafone's global device-management app in React Native."
          ]
        },
        {
          heading: 'Mentorship & Enablement',
          bullets: [
            'Mentored 4 engineers and led a full-day React workshop for 18 engineers, plus an Automated Testing knowledge-share.'
          ]
        },
        {
          heading: 'Hiring & Team Building',
          bullets: [
            'Led frontend hiring end to end: headhunting, take-home design and scoring, and interviews with 100+ candidates.'
          ]
        }
      ]
    },
    {
      company: 'United Ofoq',
      role: 'Frontend Engineer',
      start: 'Jul 2016',
      end: 'Dec 2017',
      context: '',
      groups: [
        {
          bullets: [
            'Built a zero-code workflow automation platform, an early version of what n8n later popularized.'
          ]
        }
      ]
    }
  ],
  skills: [
    {
      category: 'AI Engineering',
      items: ['AI SDK', 'LLM Evals', 'LLM observability', 'MCP servers', 'Multimodal AI', 'Claude Code/Cursor']
    },
    {
      category: 'Frontend',
      items: ['React', 'Next.js', 'TanStack Start', 'Vue.js', 'Nuxt', 'TypeScript', 'React Native (Expo)', 'Tailwind', 'Design Systems', 'TanStack Query']
    },
    {
      category: 'Product & Experimentation',
      items: ['PostHog', 'Product analytics', 'Feature flagging', 'A/B testing', 'SEO']
    },
    {
      category: 'Automated Testing',
      items: ['Playwright', 'Jest', 'Vitest', 'Testing Library']
    },
    {
      category: 'Architecture & Infrastructure',
      items: ['Micro-frontends', 'Monorepos', 'CI/CD', 'Cloudflare Workers', 'Observability', 'Performance optimization']
    },
    {
      category: 'Backend & APIs',
      items: ['Node.js', 'Bun', 'PostgreSQL', 'MongoDB', 'Drizzle', 'Prisma', 'REST', 'GraphQL']
    }
  ],
  projects: [
    {
      name: 'EncoreShot',
      role: 'Solo Founder',
      // Base UTM (source only); CVDocument stamps utm_medium=web|pdf per surface. See analytics utm-links.
      // (The /cv/edit "Save" button JSON-serializes CV when its content changed, which inlines this to a string.)
      href: encoreshotUrl({ source: 'cv' }),
      tag: 'Closed Beta',
      tagTone: 'violet',
      description:
        'AI concert companion that picks the best photos & clips you shot and names the song. Built a multimodal vision pipeline that runs deterministic tools before any model call to cut inference costs, plus an eval framework comparing prompts and models.',
      tech: ['AI SDK', 'TanStack Start', 'Expo', 'Bun', 'PostHog']
    },
    {
      name: 'HAKTIV',
      role: 'Freelancer',
      href: 'https://haktiv.com',
      description:
        'Client-delivered the first bug bounty and crowdsourced pentesting platform in MENA. Now an AI GRC compliance company backed by Microsoft, Misk, and Plug and Play.',
      tech: ['Next.js', 'React', 'TypeScript', 'TanStack Query']
    },
    {
      name: 'El Mawkaa',
      role: 'Freelancer',
      tag: 'Acquired 2024',
      tagTone: 'success',
      description:
        'Client-delivered a B2B construction materials marketplace: 65K downloads, 1,300+ suppliers and a [seven-figure SAR exit](https://www.wamda.com/2024/10/ayen-acquires-elmawkaa-seven-figure-deal).',
      tech: ['React', 'Firebase', 'Redux']
    }
  ],
  recognition: [
    {
      title: 'React Subject Matter Expert',
      detail: 'Vodafone'
    },
    {
      title: 'Top Performer Employee',
      detail: 'Vodafone'
    }
  ],
  leadership: [
    {
      title: 'Engineering Mentor',
      detail: '6 engineers across Flink & Vodafone'
    },
    {
      title: 'Instructor at #CodeLikeAGirl',
      detail: 'Programming for female students aged 14–18'
    },
    {
      title: 'Speaker at [React Cairo](https://antwansherif.com/#talks)',
      detail: 'Building Great User Experiences with React Query'
    },
    {
      title: 'Panelist at [Minia Techies](https://antwansherif.com/#talks)',
      detail: 'Career advancement in software engineering'
    },
    {
      title: 'TEDxMinia Organizer'
    }
  ],
  training: [
    {
      title:
        '[AI SDK & Agents Building](https://www.aihero.dev/cohorts/build-your-own-ai-personal-assistant-in-typescript)',
      detail: 'Matt Pocock'
    },
    {
      title: '[Epic React](https://www.epicreact.dev/)',
      detail: 'Kent C. Dodds'
    }
  ],
  languages: [
    {
      language: 'English',
      level: 'Professional'
    },
    {
      language: 'German',
      level: 'A2'
    },
    {
      language: 'Arabic',
      level: 'Native'
    }
  ],
  education: [
    {
      title: 'Full-Stack Web Development, Information Technology Institute (ITI)',
      detail: 'Post-grad 9-month Program · 2015–2016'
    },
    {
      title: "Bachelor's Degree in Computer Engineering",
      detail: 'Class 2014 · Very Good with Honors'
    }
  ]
};
// === CV-DATA-END ===

