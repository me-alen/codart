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
  lead: "We design, build and operate software for companies that need it to actually work, with AI agentic workflows from analysis through to delivery. Web platforms, mobile apps, AI features, and the infrastructure underneath them.",
  primary: { label: "Start a project", href: "#contact" },
  secondary: { label: "See what we do", href: "#services" },
  /** Projects shown in the hero preview, by name from `work`. Each needs an image. */
  showcase: ["Terresta", "Pour an Ocean", "GreyNote"],
} as const;

export const approach = {
  title: "We stay on what we build.",
  body: "Software is not finished when it ships — that is when it starts meeting reality. We keep running the systems we build, and knowing we will be the ones maintaining them changes how we design them in the first place. Three commitments follow from that, and they shape every project we take on.",
  /** Each commitment leads with the one-word fact it proves — verifiable, not a metric. */
  points: [
    {
      value: "Senior",
      note: "Founders write the code",
      title: "You talk to us, and we write the code",
      body: "We are a small senior team, and the founders are hands-on in the codebase. The people who scope your project are the people who build it, so nothing is lost in translation and the estimate comes from whoever has to honour it.",
    },
    {
      value: "Ongoing",
      note: "We operate what we ship",
      title: "We build it, then we run it",
      body: "An engagement does not end at handover. We monitor, maintain and keep improving what we ship. Knowing we will be the ones woken up by an alert at 3am changes what we are willing to put into production in the first place.",
    },
    {
      value: "Weeks",
      note: "To production, not quarters",
      title: "We get something real into production early",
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

/**
 * Forward development. Claims here describe how we work and what we use, not
 * measured results. Speed and cost figures stay out until we have measured them
 * on our own projects.
 */
export const forward = {
  title: "We build forward, with AI in every stage.",
  lead: "AI does the heavy lifting in analysis, drafting and first-pass delivery, so our senior engineers spend their time on the decisions that matter. Nothing reaches production without a person who will be accountable for it.",
  stages: [
    {
      n: "01",
      verb: "Analyse",
      note: "Facts before the kickoff",
      body: "AI-assisted research across your existing code, data and documents, so discovery starts from what is actually there. Engineers check every finding before it shapes the scope.",
    },
    {
      n: "02",
      verb: "Formulate",
      note: "Options, then a decision",
      body: "We generate and compare architecture options quickly, then argue them out as a team. The decision is ours to make and ours to defend, and it is written down so you can read the reasoning too.",
    },
    {
      n: "03",
      verb: "Deliver",
      note: "Reviewed, short cycles",
      body: "Agents draft code, tests and documentation inside short build cycles. A senior engineer reviews every change before it merges, and working software is deployed to a real environment from the first cycle.",
    },
    {
      n: "04",
      verb: "Operate",
      note: "Someone answers the page",
      body: "AI helps triage alerts, summarise incidents and propose fixes. A person on our team still owns the outcome, and the engineer who answers the alert is the one who wrote the code.",
    },
  ],
  trends: {
    title: "Where software delivery is going",
    items: [
      {
        value: "Agent teams",
        title: "From single assistants to coordinated agents",
        body: "Work is moving from one AI assistant at a time to groups of agents running tests, debugging and documentation for longer stretches. The engineer's job shifts toward directing that work and checking it.",
      },
      {
        value: "Ongoing",
        title: "Software sold as a service that keeps running",
        body: "Clients increasingly buy delivery as an ongoing relationship rather than a one-off project. Whether a team can run what it ships after launch has become the real test, which is why we operate what we build.",
      },
      {
        value: "Senior",
        title: "Output from judgement, not headcount",
        body: "Output now grows through automation and experienced judgement rather than by adding people. We stay small on purpose, so everyone on a project is senior and accountable for the result.",
      },
    ],
  },
  team: {
    title: "An advancing team.",
    body: "The tools change every few months, so our skills have to change with them. Our engineers keep current with agentic coding, evaluation and security practice, and bring what they learn back to every project.",
    practices: [
      "Agentic coding, used on client work every week",
      "Evaluation and guardrails on every AI feature we ship",
      "Security review built into each stage, not added at the end",
      "Architecture chosen for maintainability, because we maintain it",
    ],
  },
  principles: [
    {
      title: "Humans own every merge",
      body: "AI can draft a change, but a senior engineer reads it, tests it and takes responsibility before it reaches your system.",
    },
    {
      title: "Measured, not assumed",
      body: "We adopt a tool when it works on our own projects, not when it is announced. Speed claims are tested on real work before we repeat them to clients.",
    },
    {
      title: "You keep the keys",
      body: "Code, infrastructure and accounts stay in your organisation. We tell you which AI tools touch your code and data, and we work within the rules you set.",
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
