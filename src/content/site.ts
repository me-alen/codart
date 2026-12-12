/**
 * Every string on the site lives here.
 *
 * Copy is written from confirmed product truth (see PRODUCT.md). Nothing in
 * this file invents a client, a metric, a testimonial or an award.
 *
 * Items marked PLACEHOLDER are structural stand-ins that must be replaced with
 * real material before the domain is pointed at this build.
 */

export const site = {
  name: "Codart",
  domain: "codart.in",
  url: "https://codart.in",
  email: "hello@codart.in",
  /** E.164 for tel:/JSON-LD, spaced for display, digits-only for wa.me. */
  phone: "+918075164171",
  phoneDisplay: "+91 80751 64171",
  whatsapp: "918075164171",
  location: {
    city: "Kochi",
    region: "Kerala",
    country: "India",
    countryCode: "IN",
    display: "Kochi, Kerala, India",
  },
  reach: "Remote-first · Serving clients worldwide",
  tagline: "Engineering the Future.",
  description:
    "Codart is a small senior team that designs, builds and operates custom software — web platforms, mobile apps, AI features and the infrastructure underneath them.",
} as const;

export const nav = {
  links: [
    { label: "Agentic delivery", href: "#forward" },
    { label: "What we do", href: "#services" },
    { label: "Work", href: "#work" },
    { label: "How we work", href: "#process" },
    { label: "Stack", href: "#stack" },
    { label: "Questions", href: "#faq" },
  ],
  cta: { label: "Start a project", href: "#contact" },
  status: "Taking projects for Q4",
} as const;

export const hero = {
  /** Split so "Future." can carry the accent without a gradient. */
  headline: ["Engineering", "the"],
  headlineAccent: "Future.",
  lead: "We design, build and run software with AI agentic workflows, from analysis to delivery.",
  primary: { label: "Start a project", href: "#contact" },
  secondary: { label: "See what we do", href: "#services" },
  /** Projects shown in the hero preview, by name from `work`. Each needs an image. */
  showcase: ["Terresta", "Pour an Ocean", "GreyNote"],
} as const;

export const approach = {
  title: "We stay on what we build.",
  body: "Software starts meeting reality the day it ships. We keep running what we build, and that changes how we build it.",
  /** Each commitment leads with the one-word fact it proves — verifiable, not a metric. */
  points: [
    {
      value: "Senior",
      note: "Founders write the code",
      title: "You talk to us, and we write the code",
      body: "The people who scope your project are the people who build it, so the estimate comes from whoever has to honour it.",
    },
    {
      value: "Ongoing",
      note: "We operate what we ship",
      title: "We build it, then we run it",
      body: "We monitor, maintain and improve what we ship. Being the ones paged at 3am keeps us careful about what reaches production.",
    },
    {
      value: "Weeks",
      note: "To production, not quarters",
      title: "We get something real into production early",
      body: "Within weeks you are using a deployed piece of your own software that does one useful job. Not a prototype, not a slide.",
    },
  ],
} as const;

export type Service = {
  id: string;
  title: string;
  summary: string;
  detail: string;
  items: readonly string[];
};

export const services: readonly Service[] = [
  {
    id: "web",
    title: "Web platforms",
    summary: "Custom applications your business runs on.",
    detail:
      "Software built for how your company actually works, for the systems that spreadsheets and off-the-shelf tools have outgrown.",
    items: [
      "SaaS products",
      "Internal tools & dashboards",
      "Customer portals",
      "Legacy rebuilds",
      "API design & integration",
    ],
  },
  {
    id: "mobile",
    title: "Mobile apps",
    summary: "iOS and Android, shipped and kept alive.",
    detail:
      "We build, release and then keep apps current through OS updates, SDK deprecations and store policy changes.",
    items: [
      "Native iOS & Android",
      "Cross-platform builds",
      "App Store & Play release",
      "Post-launch maintenance",
      "Analytics & crash reporting",
    ],
  },
  {
    id: "ai",
    title: "AI integration",
    summary: "Language models wired into real workflows.",
    detail:
      "Rarely a chatbot. Usually retrieval over documents your team searches by hand, extraction from forms someone retypes, and the evaluation and guardrails around it.",
    items: [
      "Retrieval over company data",
      "Document & form extraction",
      "Assistants inside your product",
      "Workflow automation",
      "Evaluation & guardrails",
    ],
  },
  {
    id: "cloud",
    title: "Cloud & operations",
    summary: "The part that decides whether any of it stays up.",
    detail:
      "Infrastructure, pipelines and monitoring: the service the other three depend on, and the one most often sold as an afterthought.",
    items: [
      "Cloud architecture",
      "CI/CD pipelines",
      "Migrations",
      "Performance & cost work",
      "Support retainers",
    ],
  },
] as const;

export const process = {
  title: "How a project actually runs",
  lead: "Four stages. The first one is short and the last one does not end.",
  steps: [
    {
      n: "01",
      title: "Discover",
      duration: "About a week",
      body: "What the software has to do, and what it does not. You get a written scope, an architecture sketch and a real estimate.",
    },
    {
      n: "02",
      title: "Architect",
      duration: "About a week",
      body: "Data model, boundaries, integrations and deployment, decided before code because they are expensive to reverse.",
    },
    {
      n: "03",
      title: "Build",
      duration: "Weeks, in short cycles",
      body: "Working software deployed from the first cycle. You use it as it grows, so wrong assumptions surface while they are cheap to fix.",
    },
    {
      n: "04",
      title: "Operate",
      duration: "Ongoing",
      body: "Monitoring, maintenance, security updates and the next improvements, by the team that wrote the code.",
    },
  ],
} as const;

export const stack = {
  title: "What we build with",
  lead: "Chosen for maintainability over novelty. We are the ones who will be maintaining it.",
  groups: [
    {
      label: "Front end",
      items: [
        "TypeScript",
        "React",
        "Next.js",
        "Angular",
        "Vue.js",
        "Svelte",
        "React Native",
        "Swift",
        "Kotlin",
      ],
    },
    {
      label: "Back end",
      items: [
        "Node.js",
        "Python",
        "Java",
        "Spring Boot",
        "Go",
        "PHP",
        "Laravel",
        "PostgreSQL",
        "Redis",
        "GraphQL",
      ],
    },
    {
      label: "AI",
      items: [
        "Claude",
        "OpenAI",
        "Grok",
        "Ollama",
        "LangChain",
        "pgvector",
        "Pinecone",
        "Hugging Face",
      ],
    },
    {
      label: "Infrastructure",
      items: ["AWS", "Google Cloud", "Vercel", "Docker", "Terraform", "GitHub Actions"],
    },
  ],
} as const;

export type ProjectStatus = "public" | "development" | "private";

export type Project = {
  name: string;
  kind: string;
  body: string;
  /** Omitted for anything not publicly reachable. */
  href?: string;
  /**
   * Screenshot in /public/work, roughly 16:9. Omit it and the row falls back to
   * the Codart mark, so a project without a shot still holds its place in the
   * grid instead of collapsing.
   */
  image?: string;
};

/**
 * Real work. Every entry here is something that exists — no invented clients,
 * no metrics that were not measured. Anything without an `href` is deliberately
 * unlinked because it is not public.
 */
export const work = {
  title: "Selected work",
  lead: "A mix of client work, products in development, and things built to answer a question.",
  groups: [
    {
      status: "public" as ProjectStatus,
      label: "Live",
      note: "Public — go and click around.",
      items: [
        {
          name: "Terresta",
          kind: "Real estate",
          body: "Launch sites for Terresta's builder projects: floor plans, pricing, location and enquiry capture in one scroll, each under the builder's own brand. The linked one is AMORA by Veegaland Homes in Kochi.",
          href: "https://veegalandamorakochi.com/",
          image: "/work/terresta.jpg",
        },
        {
          name: "Pour an Ocean",
          kind: "Game",
          body: "A falling-sand simulation in the browser. Pour sand and water, and deep pools grow kelp, coral and fish.",
          href: "https://pour-an-ocean.vercel.app/",
          image: "/work/pour-an-ocean.webp",
        },
        {
          name: "Portfolio",
          kind: "Personal site",
          body: "A personal portfolio with switchable visual treatments over the same content.",
          href: "https://alen-francis.vercel.app/",
          image: "/work/portfolio.webp",
        },
      ],
    },
    {
      status: "development" as ProjectStatus,
      label: "In Development",
      note: "Our own products.",
      items: [
        {
          name: "GreyNote",
          kind: "Cross-platform app",
          body: "A notepad that syncs across macOS, Windows, Linux, Android and iOS. The hard part is resolving offline edits from two devices.",
          image: "/work/greynote.webp",
        },
        {
          name: "Alchemy",
          kind: "Game",
          body: "A crafting game where combining elements discovers new ones, and each tier unlocks the reactions above it.",
        },
      ],
    },
    {
      status: "private" as ProjectStatus,
      label: "Private",
      note: "Client systems we cannot link to.",
      items: [
        {
          name: "ShiftCare",
          kind: "Healthcare scheduling",
          body: "Multi-tenant doctor shift scheduling for clinics and hospitals, with row-level security, hour tracking and reporting.",
          image: "/work/shiftcare.webp",
        },
      ],
    },
  ],
} as const;

/**
 * Forward development. Claims here describe how we work and what we use, not
 * measured results. Speed and cost figures stay out until we have measured them
 * on our own projects.
 */
export const forward = {
  title: "We build forward, with AI in every stage.",
  lead: "Agents do the heavy lifting. Senior engineers make the calls and own every merge.",
  /** Logs for the workflow demo are illustrative, not records of a real project. */
  stages: [
    {
      n: "01",
      verb: "Analyse",
      note: "Facts before the kickoff",
      task: "Why do order exports time out?",
      log: [
        { who: "agent", text: "Reading repository, schema and support tickets" },
        { who: "agent", text: "Mapped 4 services and 2 external APIs" },
        { who: "agent", text: "Flagged: orders table has no index on customer_id" },
        { who: "engineer", text: "Findings checked. Scope drafted" },
      ],
    },
    {
      n: "02",
      verb: "Formulate",
      note: "Options, then a decision",
      task: "Run exports in the background",
      log: [
        { who: "agent", text: "Drafted 3 architecture options" },
        { who: "agent", text: "Compared cost, risk and migration effort" },
        { who: "engineer", text: "Chose option B: Postgres with a queue worker" },
        { who: "engineer", text: "Decision written down with its reasons" },
      ],
    },
    {
      n: "03",
      verb: "Deliver",
      note: "Reviewed, short cycles",
      task: "Ship CSV export on the orders dashboard",
      log: [
        { who: "agent", text: "Implemented the order export endpoint" },
        { who: "agent", text: "Wrote tests. All passing" },
        { who: "agent", text: "Opened a pull request" },
        { who: "engineer", text: "Reviewed, merged, deployed to staging" },
      ],
    },
    {
      n: "04",
      verb: "Operate",
      note: "Someone answers the page",
      task: "Checkout slowed after the last release",
      log: [
        { who: "monitor", text: "Checkout latency above threshold" },
        { who: "agent", text: "Traced to an N+1 query. Fix proposed" },
        { who: "engineer", text: "Fix approved and deployed" },
        { who: "monitor", text: "Alert resolved" },
      ],
    },
  ],
  trends: {
    title: "Where software delivery is going",
    items: [
      { value: "Agent teams", title: "Coordinated agents replace the single assistant" },
      { value: "Ongoing", title: "Software bought as a service that keeps running" },
      { value: "Senior", title: "Output from judgement, not headcount" },
    ],
  },
  team: {
    title: "An advancing team.",
    body: "Tools change every few months, so we keep learning and bring what works back to client projects.",
    practices: [
      "Agentic coding on client work every week",
      "Evaluation and guardrails on every AI feature",
      "Security review at each stage",
      "Architecture chosen for maintainability",
    ],
  },
  principles: [
    { title: "Humans own every merge", body: "AI drafts; a senior engineer reviews, tests and answers for it." },
    { title: "Measured, not assumed", body: "We adopt tools that prove themselves on our own projects." },
    { title: "You keep the keys", body: "Your code, infrastructure and accounts stay yours, under your data rules." },
  ],
} as const;

export const faq = {
  title: "Questions we get asked",
  items: [
    {
      q: "What does a project cost?",
      a: "It depends on scope. About a week of discovery gives you a written scope and a fixed estimate, and you keep the scope either way.",
    },
    {
      q: "How long until we see something working?",
      a: "Weeks, not quarters. One workflow, deployed and usable, in the first build cycles.",
    },
    {
      q: "Who actually writes the code?",
      a: "We do. The founders are hands-on in the codebase, and nothing is subcontracted after the pitch.",
    },
    {
      q: "What happens after launch?",
      a: "We stay on it under a support retainer: monitoring, maintenance and continued development. You own everything either way.",
    },
    {
      q: "Do we own the code?",
      a: "Yes. Source, infrastructure and accounts sit in your organisation from day one.",
    },
    {
      q: "Can you take over an existing project?",
      a: "Often. A short audit tells us what is salvageable, and we will say so if a rebuild is cheaper than a rescue.",
    },
  ],
} as const;

export const contact = {
  title: "Tell us what you are building",
  lead: "Four fields. We reply to every genuine enquiry, usually within one working day.",
  fallback: "Prefer email?",
} as const;

export const footer = {
  /** PLACEHOLDER — replace with real handles, or the block is dropped at build. */
  socials: [] as readonly { label: string; href: string }[],
  legal: [
    { label: "Privacy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
  ],
} as const;
