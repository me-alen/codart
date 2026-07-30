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
  phone: "+919755578232",
  phoneDisplay: "+91 97555 78232",
  whatsapp: "919755578232",
  tagline: "Engineering the Future.",
  description:
    "Codart is a small senior team that designs, builds and operates custom software — web platforms, mobile apps, AI features and the infrastructure underneath them.",
} as const;

export const nav = {
  links: [
    { label: "What we do", href: "#services" },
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
  lead: "We design, build and operate software for companies that need it to actually work. Web platforms, mobile apps, AI features, and the infrastructure underneath them.",
  primary: { label: "Start a project", href: "#contact" },
  secondary: { label: "See what we do", href: "#services" },
  /** Three facts, each verifiable — not metrics. */
  facts: [
    { value: "Senior", label: "Only. Founders write the code." },
    { value: "Weeks", label: "To production, not quarters." },
    { value: "Ongoing", label: "We operate what we ship." },
  ],
} as const;

export const marquee = [
  "Web platforms",
  "Mobile apps",
  "AI integration",
  "Cloud & DevOps",
  "Legacy rebuilds",
  "Internal tools",
  "API design",
  "Maintenance retainers",
] as const;

export const approach = {
  title: "Most agencies hand you a repository and disappear.",
  body: "That is the moment software starts to rot. The team that made every architectural decision walks away, and the people left holding it have to reverse-engineer intent from code. We do not work that way — we stay on the systems we build, which is precisely why we build them the way we do.",
  points: [
    {
      title: "The people who scope it are the people who build it",
      body: "There is no bench of juniors behind the pitch and no account manager translating between you and the engineers. You talk to the founders, and the founders write the code. It makes estimates honest, because the person giving them has to live with them.",
    },
    {
      title: "We build it, then we run it",
      body: "An engagement does not end at handover. We monitor, maintain and keep improving what we ship. Knowing we will be the ones woken up by an alert at 3am changes what we are willing to put into production in the first place.",
    },
    {
      title: "Something real in production early",
      body: "You should be using a working piece of your own software within weeks. Not a prototype, not a slide — a deployed thing that does one useful job. Everything after that is an argument with reality rather than with a specification.",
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
      "Software built for how your company actually operates rather than how a SaaS vendor assumed it would. We take on the systems that spreadsheets and off-the-shelf tools have outgrown, and the customer-facing products that need to be genuinely good.",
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
      "Apps are not finished when they hit the store — that is when the operating systems start moving underneath them. We build, release, and then keep them current through SDK deprecations, OS updates and review policy changes.",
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
      "The useful version of this is rarely a chatbot. It is retrieval over documents your team already searches by hand, extraction from forms someone currently retypes, and classification that removes a queue. We build the plumbing, the evaluation, and the guardrails around it.",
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
      "Infrastructure, deployment pipelines, monitoring and the ongoing work of keeping production healthy. This is the service the other three depend on, and the one most often sold as an afterthought.",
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
      body: "We work out what the software has to do and, more usefully, what it does not. This is where most of the cost of a project is decided, so we keep it short and specific rather than turning it into a billable phase of its own. You get a written scope, an architecture sketch and a real estimate.",
    },
    {
      n: "02",
      title: "Architect",
      duration: "About a week",
      body: "Data model, system boundaries, integrations and the deployment shape — decided before code, because these are the decisions that are expensive to reverse. We choose boring technology deliberately, since we are the ones who will be maintaining it.",
    },
    {
      n: "03",
      title: "Build",
      duration: "Weeks, in short cycles",
      body: "Working software in your hands early and often, deployed to a real environment from the first cycle. You use it as it grows, which surfaces the wrong assumptions while they are still cheap to fix. No month-long silences, no reveal at the end.",
    },
    {
      n: "04",
      title: "Operate",
      duration: "Ongoing",
      body: "Monitoring, maintenance, security updates and the next round of improvements. This is where the relationship normally ends and where ours starts paying off — the team answering the alert is the team that wrote the code.",
    },
  ],
} as const;

export const stack = {
  title: "What we build with",
  lead: "Chosen for maintainability over novelty. We are the ones who will be maintaining it.",
  groups: [
    {
      label: "Front end",
      items: ["TypeScript", "React", "Next.js", "React Native", "Swift", "Kotlin"],
    },
    {
      label: "Back end",
      items: ["Node.js", "Python", "Go", "PostgreSQL", "Redis", "GraphQL"],
    },
    {
      label: "AI",
      items: ["Claude", "OpenAI", "LangChain", "pgvector", "Pinecone", "Hugging Face"],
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
          body: "Terresta handles flat sales across a range of builders, and we build the launch site for each project — floor plans, pricing, location and enquiry capture in one scroll. Every site ships under the builder's own brand rather than Terresta's. The linked one is AMORA, a Veegaland Homes project in Maradu, Kochi; it is one of several we have built for the group.",
          href: "https://veegalandamorakochi.com/",
          image: "/work/terresta.jpg",
        },
        {
          name: "Pour an Ocean",
          kind: "Game",
          body: "A falling-sand simulation that runs entirely in the browser. Pour sand, flood it with water, and deep pools start growing kelp, coral and the fish that live between them. Built to see how much simulation a single canvas can carry before it drops a frame.",
          href: "https://pour-an-ocean.vercel.app/",
          image: "/work/pour-an-ocean.webp",
        },
        {
          name: "Portfolio",
          kind: "Personal site",
          body: "A personal portfolio with several switchable visual treatments over the same content — a working argument that structure and style are separable.",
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
          body: "A universal notepad with multi-level sync across macOS, Windows, Linux, Android and iOS. The hard part is not the editor — it is conflict resolution when two devices edit the same note offline and both think they are right.",
          image: "/work/greynote.webp",
        },
        {
          name: "Alchemy",
          kind: "Game",
          body: "A crafting game built on a levelling architecture: combine elements to discover new ones, with each tier unlocking the reactions above it. The design problem is a discovery tree that stays surprising a hundred combinations in.",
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
          body: "Doctor shift scheduling for clinics and hospitals. Multi-tenant from the ground up, with row-level security so one organisation can never read another's roster, plus hour tracking and reporting.",
          image: "/work/shiftcare.webp",
        },
      ],
    },
  ],
} as const;

export const faq = {
  title: "Questions we get asked",
  items: [
    {
      q: "What does a project cost?",
      a: "It depends on scope, and we will not pretend otherwise — but you get a real number before any commitment. Discovery is about a week and produces a written scope and a fixed estimate. If the estimate does not work for you, you walk away owning that scope document.",
    },
    {
      q: "How long until we see something working?",
      a: "Weeks, not quarters. Something deployed and usable lands in the first build cycles rather than at the end. It will be narrow at first — one workflow done properly — and it grows from there.",
    },
    {
      q: "Who actually writes the code?",
      a: "We do. Codart is a small senior team and the founders are hands-on in the codebase. Nothing is passed to a junior bench or subcontracted out after the pitch.",
    },
    {
      q: "What happens after launch?",
      a: "We stay on it. Monitoring, maintenance, security updates and continued development under a support retainer. You are not obliged to keep us, and you own everything either way — but most clients keep us because the alternative is handing a live system to people who have never seen it.",
    },
    {
      q: "Do we own the code?",
      a: "Yes, completely. Source, infrastructure and accounts are yours and stay in your organisation from day one. There is no proprietary layer holding you hostage.",
    },
    {
      q: "Can you take over an existing project?",
      a: "Often, yes. We start with a short audit of the codebase and infrastructure to establish what is salvageable and what is not, then give you an honest read — including if the honest read is that a rebuild is cheaper than a rescue.",
    },
  ],
} as const;

export const contact = {
  title: "Tell us what you are building",
  lead: "A few details are enough to start. We reply to every genuine enquiry, usually within one working day.",
  fallback: "Prefer email?",
  projectTypes: [
    { value: "web", label: "Web platform" },
    { value: "mobile", label: "Mobile app" },
    { value: "ai", label: "AI integration" },
    { value: "cloud", label: "Cloud & operations" },
    { value: "other", label: "Something else" },
  ],
  budgets: [
    { value: "under-5", label: "Under ₹5L" },
    { value: "5-15", label: "₹5L – ₹15L" },
    { value: "15-40", label: "₹15L – ₹40L" },
    { value: "40-plus", label: "₹40L+" },
    { value: "unsure", label: "Not sure yet" },
  ],
  timelines: [
    { value: "asap", label: "As soon as possible" },
    { value: "quarter", label: "This quarter" },
    { value: "half", label: "Next six months" },
    { value: "exploring", label: "Just exploring" },
  ],
} as const;

export const footer = {
  /** PLACEHOLDER — replace with real handles, or the block is dropped at build. */
  socials: [] as readonly { label: string; href: string }[],
  legal: [
    { label: "Privacy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
  ],
} as const;
