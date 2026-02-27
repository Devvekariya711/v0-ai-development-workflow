"use client"

import { useState } from "react"
import {
  Database,
  Shield,
  Layout,
  Server,
  Layers,
  Rocket,
  ArrowRight,
  ArrowDown,
  AlertCircle,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Eye,
  Lightbulb,
  Zap,
  MessageSquare,
  Search,
  FileText,
  GitBranch,
  Clock,
} from "lucide-react"

/* ------------------------------------------------------------------ */
/*  PART 1: The Exact Sequence & Rationale                             */
/* ------------------------------------------------------------------ */

interface SequenceStep {
  order: number
  icon: React.ElementType
  title: string
  accent: string
  accentBg: string
  accentBorder: string
  rationale: string
  whatHappens: string[]
  whyThisOrder: string
  dependsOn: string
  enables: string
}

const sequenceSteps: SequenceStep[] = [
  {
    order: 1,
    icon: Search,
    title: "Codebase Exploration",
    accent: "text-amber",
    accentBg: "bg-amber/10",
    accentBorder: "border-amber/25",
    rationale:
      "Before writing anything, v0 reads the entire existing project. It scans package.json, checks existing components, reads globals.css for design tokens, and identifies patterns already in use. This prevents duplicating utilities that already exist and ensures new code matches the established architecture.",
    whatHappens: [
      "Glob: Find all files — understand project structure",
      "Read: package.json, layout.tsx, globals.css — know the stack",
      "Grep: Search for existing patterns — auth, data fetching, component naming",
      "Check: Available integrations — Supabase? Neon? Stripe?",
      "Identify: Design tokens, fonts, spacing conventions already in use",
    ],
    whyThisOrder:
      "You cannot build on a foundation you do not understand. Skipping exploration leads to conflicting patterns, duplicated code, and architectural mismatch.",
    dependsOn: "User prompt",
    enables: "Plan Mode with full context",
  },
  {
    order: 2,
    icon: MessageSquare,
    title: "Clarification Questions",
    accent: "text-chart-5",
    accentBg: "bg-chart-5/10",
    accentBorder: "border-chart-5/25",
    rationale:
      "Ambiguity is the enemy of good software. Rather than guessing wrong and rebuilding, v0 asks targeted questions about authentication method, database choice, MVP features, and design preferences. This is the equivalent of the PRD review meeting.",
    whatHappens: [
      "Ask: Authentication method — Supabase Auth or custom?",
      "Ask: Which features are MVP vs. nice-to-have?",
      "Ask: Design preference — minimal dashboard or rich analytics UI?",
      "Ask: Multi-tenant? Role-based access?",
      "Wait: For user answers before writing a single line of code",
    ],
    whyThisOrder:
      "Building the wrong thing fast is worse than building the right thing methodically. Questions asked here save 10x rework later.",
    dependsOn: "Codebase exploration (need context to ask smart questions)",
    enables: "Accurate implementation plan",
  },
  {
    order: 3,
    icon: GitBranch,
    title: "Implementation Plan (TodoManager)",
    accent: "text-chart-4",
    accentBg: "bg-chart-4/10",
    accentBorder: "border-chart-4/25",
    rationale:
      "v0 breaks the project into 3-7 milestone-level tasks. Not micro-steps — milestones. Each milestone is a self-contained unit: database setup, auth system, dashboard UI, API wiring. The plan is shown to the user for approval before execution begins.",
    whatHappens: [
      "Create: Task list with 3-7 milestones (e.g., Setup DB, Build Auth, Create UI, Wire APIs)",
      "Order: Database first, auth second, UI third, backend fourth",
      "Present: Plan to user for approval — they can adjust scope",
      "Lock: Once approved, execute sequentially without skipping",
      "Adapt: If requirements change mid-build, update remaining tasks (never restart)",
    ],
    whyThisOrder:
      "A plan without exploration is fiction. A plan without user approval leads to misalignment. The plan must come after context and before execution.",
    dependsOn: "User answers + codebase understanding",
    enables: "Structured, sequential execution",
  },
  {
    order: 4,
    icon: Database,
    title: "Database Schema & Migration",
    accent: "text-primary",
    accentBg: "bg-primary/10",
    accentBorder: "border-primary/25",
    rationale:
      "The database MUST exist before any app code. If you write a dashboard page that queries a 'properties' table but the table does not exist yet, the preview will crash. v0 writes the SQL migration script first, executes it, then moves to application code.",
    whatHappens: [
      "Extract entities from the prompt: users, properties, leases, payments",
      "Map relationships: one-to-many (user -> properties), many-to-many (tags)",
      "Choose types: UUID PKs, TIMESTAMPTZ, NUMERIC for money, enums for status",
      "Add constraints: NOT NULL, UNIQUE, CHECK, CASCADE deletes",
      "Write to scripts/ folder, then execute via SystemAction",
      "Create indexes for columns used in WHERE and JOIN clauses",
    ],
    whyThisOrder:
      "Everything depends on the database. API routes query it. Pages display its data. Auth stores sessions in it. If the schema is wrong, every layer above it breaks.",
    dependsOn: "Approved implementation plan",
    enables: "API routes, auth, all data-dependent UI",
  },
  {
    order: 5,
    icon: Shield,
    title: "Authentication System",
    accent: "text-destructive",
    accentBg: "bg-destructive/10",
    accentBorder: "border-destructive/25",
    rationale:
      "Auth is built immediately after the database because every protected route, every API endpoint, and every data query depends on knowing WHO is making the request. Building UI first without auth means retrofitting security later — which always introduces bugs.",
    whatHappens: [
      "Check: Is Supabase connected? Use native Supabase Auth + RLS",
      "Otherwise: Build custom auth with bcrypt (cost 12) + HTTP-only cookies",
      "Create: sessions table in database with expiration",
      "Build: signUp, signIn, signOut, auth() helper functions",
      "Create: middleware.ts to protect routes (redirect unauthenticated users)",
      "Never: Store passwords plain text, use JWT in localStorage, mock auth",
    ],
    whyThisOrder:
      "Protected routes need auth middleware. Dashboard pages need session.userId for queries. API routes need auth checks. Without auth, the entire app is a security hole.",
    dependsOn: "Database (sessions table must exist)",
    enables: "Protected pages, user-scoped data queries",
  },
  {
    order: 6,
    icon: Layout,
    title: "UI Scaffolding & Design",
    accent: "text-chart-3",
    accentBg: "bg-chart-3/10",
    accentBorder: "border-chart-3/25",
    rationale:
      "With database and auth in place, v0 now builds all pages. It generates design inspiration first, then scaffolds React Server Components that fetch data server-side. Client components are only used where interactivity is needed (forms, modals, toggling state).",
    whatHappens: [
      "Generate: Design inspiration via GenerateDesignInspiration tool",
      "Create: RSC pages that fetch data with Promise.all() for parallel queries",
      "Split: Every page into small components (PropertyCard, StatsGrid, PaymentRow)",
      "Add: loading.tsx skeletons for every route segment",
      "Style: Mobile-first with Tailwind, responsive md: and lg: breakpoints",
      "Ensure: Semantic HTML, ARIA roles, alt text, keyboard navigation",
    ],
    whyThisOrder:
      "UI before backend wiring means you see the shape of the app early. Pages inform what API endpoints are actually needed — preventing unnecessary backend work.",
    dependsOn: "Auth (protected routes), Database (data to display)",
    enables: "Visual feedback, API requirement clarity",
  },
  {
    order: 7,
    icon: Server,
    title: "API Routes & Backend Wiring",
    accent: "text-chart-2",
    accentBg: "bg-chart-2/10",
    accentBorder: "border-chart-2/25",
    rationale:
      "API routes are created based on what the UI actually needs — not speculatively. After scaffolding pages, v0 knows exactly which endpoints are required. Each route gets zod validation, auth checks, parameterized SQL, and proper HTTP status codes.",
    whatHappens: [
      "Map: Each entity to /api/[entity] route (GET, POST, PATCH, DELETE)",
      "Validate: All input with zod schemas before processing",
      "Authenticate: Verify session cookie on every request",
      "Query: Parameterized SQL ($1, $2) — never string interpolation",
      "Respond: Consistent JSON shape { data, error, meta }",
      "Handle: Try/catch with proper 400/401/403/404/500 status codes",
    ],
    whyThisOrder:
      "Building APIs after UI means you build only what is needed. Building APIs before UI leads to speculative endpoints that nobody uses.",
    dependsOn: "UI scaffolding (determines what data is needed)",
    enables: "Fully functional, data-connected application",
  },
  {
    order: 8,
    icon: Rocket,
    title: "Deployment & Final Wiring",
    accent: "text-amber",
    accentBg: "bg-amber/10",
    accentBorder: "border-amber/25",
    rationale:
      "The final step ensures all environment variables are connected, error boundaries exist for every route, metadata is set for SEO, and the app is production-ready. Deployment to Vercel is a single click — CI/CD runs automatically.",
    whatHappens: [
      "Wire: All environment variables from integrations",
      "Add: error.tsx boundaries for every route segment",
      "Set: Metadata (title, description, OG images) for SEO",
      "Verify: All protected routes redirect correctly",
      "Prompt: User for any missing env vars",
      "Deploy: One-click Publish to Vercel with automatic CI/CD",
    ],
    whyThisOrder:
      "Deployment is the last step because everything must be wired, tested, and secured first. Deploying half-built software exposes security holes and confuses users.",
    dependsOn: "All previous steps completed",
    enables: "Live, production-ready application",
  },
]

export function SequenceRationale() {
  const [expandedStep, setExpandedStep] = useState<number | null>(null)

  return (
    <section
      id="sequence"
      className="py-20 md:py-28 px-6 border-t border-border/40"
    >
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-xs font-mono text-primary tracking-widest uppercase mb-3">
            The Exact Sequence
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground text-balance">
            Why This Order, Not Another
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
            Every step depends on the previous one. The sequence is not
            arbitrary — it is a dependency graph. Here is the exact order v0
            follows for every project, and the rationale behind each placement.
          </p>
        </div>

        {/* Dependency chain visual */}
        <div className="max-w-3xl mx-auto mb-14">
          <div className="rounded-xl border border-border/60 bg-card/50 p-5 md:p-6">
            <h3 className="text-xs font-semibold text-foreground uppercase tracking-wider mb-4 flex items-center gap-2">
              <Zap className="w-3.5 h-3.5 text-primary" />
              Dependency Chain
            </h3>
            <div className="flex flex-col items-center gap-1">
              {sequenceSteps.map((step, i) => {
                const Icon = step.icon
                return (
                  <div key={step.order} className="flex flex-col items-center">
                    <button
                      onClick={() =>
                        setExpandedStep(
                          expandedStep === step.order ? null : step.order
                        )
                      }
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium transition-all duration-200 border ${
                        expandedStep === step.order
                          ? `${step.accentBg} ${step.accentBorder} ${step.accent} shadow-md`
                          : "border-border/60 bg-card/60 text-muted-foreground hover:text-foreground hover:border-border"
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span className="font-mono mr-1 opacity-50">
                        {step.order}.
                      </span>
                      {step.title}
                    </button>
                    {i < sequenceSteps.length - 1 && (
                      <ArrowDown className="w-3.5 h-3.5 text-muted-foreground/30 my-1" />
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Step cards */}
        <div className="space-y-4">
          {sequenceSteps.map((step) => {
            const Icon = step.icon
            const isExpanded = expandedStep === step.order
            return (
              <div
                key={step.order}
                className={`rounded-xl border transition-all duration-300 ${
                  isExpanded
                    ? `${step.accentBorder} bg-card shadow-lg shadow-background/50`
                    : "border-border/60 bg-card/50 hover:border-border hover:bg-card/70"
                }`}
              >
                <button
                  onClick={() =>
                    setExpandedStep(isExpanded ? null : step.order)
                  }
                  className="w-full flex items-center gap-4 p-5 md:p-6 text-left"
                  aria-expanded={isExpanded}
                >
                  <div
                    className={`w-11 h-11 rounded-lg flex items-center justify-center flex-shrink-0 border transition-colors ${
                      isExpanded
                        ? `${step.accentBg} ${step.accentBorder}`
                        : "bg-secondary/60 border-border/60"
                    }`}
                  >
                    <span
                      className={`text-sm font-bold font-mono ${
                        isExpanded ? step.accent : "text-muted-foreground"
                      }`}
                    >
                      {String(step.order).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <Icon
                        className={`w-4 h-4 flex-shrink-0 ${
                          isExpanded ? step.accent : "text-muted-foreground"
                        }`}
                      />
                      <h3 className="font-bold text-foreground text-sm">
                        {step.title}
                      </h3>
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">
                      {step.rationale.split(".")[0]}.
                    </p>
                  </div>
                  <ArrowRight
                    className={`w-4 h-4 text-muted-foreground flex-shrink-0 transition-transform duration-300 ${
                      isExpanded ? "rotate-90" : ""
                    }`}
                  />
                </button>

                {isExpanded && (
                  <div className="px-5 pb-6 md:px-6 md:pb-7 border-t border-border/50 pt-5 space-y-6 animate-in fade-in slide-in-from-top-2 duration-300">
                    {/* Rationale */}
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {step.rationale}
                    </p>

                    {/* What happens */}
                    <div>
                      <h4 className="text-xs font-semibold text-foreground uppercase tracking-wider mb-3 flex items-center gap-2">
                        <Eye className="w-3.5 h-3.5 text-primary" />
                        What Happens Internally
                      </h4>
                      <ol className="space-y-2.5">
                        {step.whatHappens.map((item, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-3 text-sm text-muted-foreground leading-relaxed"
                          >
                            <span
                              className={`flex-shrink-0 w-5 h-5 rounded-md ${step.accentBg} flex items-center justify-center text-[10px] font-mono font-bold ${step.accent}`}
                            >
                              {i + 1}
                            </span>
                            {item}
                          </li>
                        ))}
                      </ol>
                    </div>

                    {/* Why this order callout */}
                    <div className="rounded-lg bg-background/60 border border-border/60 p-4">
                      <div className="flex items-center gap-1.5 mb-2">
                        <Lightbulb className="w-3.5 h-3.5 text-amber" />
                        <p className="text-[10px] font-mono text-amber tracking-wider uppercase">
                          Why This Position in the Sequence
                        </p>
                      </div>
                      <p className="text-sm text-foreground/80 leading-relaxed">
                        {step.whyThisOrder}
                      </p>
                    </div>

                    {/* Dependency arrows */}
                    <div className="flex flex-col sm:flex-row gap-3">
                      <div className="flex-1 rounded-lg border border-border/60 bg-secondary/30 p-3">
                        <p className="text-[10px] font-mono text-muted-foreground/70 uppercase tracking-wider mb-1">
                          Depends On
                        </p>
                        <p className="text-xs font-medium text-foreground">
                          {step.dependsOn}
                        </p>
                      </div>
                      <div className="flex-1 rounded-lg border border-border/60 bg-secondary/30 p-3">
                        <p className="text-[10px] font-mono text-muted-foreground/70 uppercase tracking-wider mb-1">
                          Enables
                        </p>
                        <p className="text-xs font-medium text-foreground">
                          {step.enables}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  PART 2: Questions Engine — What v0 Asks & Why                      */
/* ------------------------------------------------------------------ */

interface QuestionCategory {
  id: string
  icon: React.ElementType
  title: string
  accent: string
  accentBg: string
  questions: {
    question: string
    why: string
    impact: string
  }[]
}

const questionCategories: QuestionCategory[] = [
  {
    id: "scope",
    icon: FileText,
    title: "Scope & Features",
    accent: "text-primary",
    accentBg: "bg-primary/10",
    questions: [
      {
        question: "Which features are MVP vs. nice-to-have?",
        why: "Prevents scope creep. Building 5 perfect features beats 15 broken ones.",
        impact:
          "Defines the TodoManager task list — only MVP features are included in the first build.",
      },
      {
        question: "What roles exist? (admin, user, tenant, landlord)",
        why: "Role-based access fundamentally changes the data model and UI structure.",
        impact:
          "Determines database schema (role column), auth middleware (permission checks), and separate dashboards.",
      },
      {
        question: "Is this multi-tenant? (one DB for many organizations)",
        why: "Multi-tenancy affects every query — you need organization_id on every table.",
        impact:
          "Changes schema design, RLS policies, and data isolation strategy.",
      },
    ],
  },
  {
    id: "tech",
    icon: Database,
    title: "Technical Decisions",
    accent: "text-chart-2",
    accentBg: "bg-chart-2/10",
    questions: [
      {
        question: "Which database? Supabase, Neon, or other?",
        why: "Each database has different connection patterns, auth integration, and RLS capabilities.",
        impact:
          "Determines the entire auth strategy, query patterns, and deployment configuration.",
      },
      {
        question: "Authentication method? Supabase Auth or custom?",
        why: "Supabase Auth gives you RLS policies for free. Custom auth means building bcrypt + sessions from scratch.",
        impact:
          "Shapes the auth module, middleware, and every protected API route.",
      },
      {
        question: "Need real-time features? (live updates, notifications)",
        why: "Real-time changes the architecture — requires WebSocket subscriptions or Supabase Realtime.",
        impact:
          "Adds subscription logic to client components and changes data fetching strategy.",
      },
    ],
  },
  {
    id: "design",
    icon: Layout,
    title: "Design & UX",
    accent: "text-chart-5",
    accentBg: "bg-chart-5/10",
    questions: [
      {
        question: "Design preference? Minimal dashboard or rich analytics UI?",
        why: "A data-heavy analytics dashboard needs charts, tables, and dense layouts. A minimal dashboard needs clean cards and whitespace.",
        impact:
          "Directs the GenerateDesignInspiration input and component complexity.",
      },
      {
        question: "Dark mode, light mode, or both?",
        why: "Dual-theme support affects every color decision and requires a theme provider.",
        impact:
          "Shapes globals.css design tokens and adds a ThemeProvider component.",
      },
    ],
  },
]

const neverDoItems = [
  {
    icon: XCircle,
    text: "Never use localStorage for data persistence",
    reason:
      "Data disappears when users clear their browser. Real apps need real databases.",
  },
  {
    icon: XCircle,
    text: "Never implement mock authentication",
    reason:
      "Mock auth creates a false sense of security. Build real auth from day one.",
  },
  {
    icon: XCircle,
    text: "Never fetch data inside useEffect",
    reason:
      "Use React Server Components for server-side fetching, or SWR for client-side sync.",
  },
  {
    icon: XCircle,
    text: "Never write one massive page.tsx file",
    reason:
      "Split into small, focused components. Nothing should exceed ~100 lines.",
  },
  {
    icon: XCircle,
    text: "Never store passwords in plain text",
    reason:
      "Always use bcrypt with cost factor 12+. This is non-negotiable for any auth system.",
  },
  {
    icon: XCircle,
    text: "Never use string interpolation in SQL queries",
    reason:
      "SQL injection is the #1 vulnerability. Always use parameterized queries ($1, $2).",
  },
  {
    icon: XCircle,
    text: "Never deploy without error boundaries",
    reason:
      "Every route needs error.tsx and loading.tsx. Unhandled errors crash the entire page.",
  },
  {
    icon: XCircle,
    text: "Never skip the exploration step",
    reason:
      "Building without reading the codebase first leads to duplicate utilities and conflicting patterns.",
  },
]

export function QuestionsEngine() {
  const [activeCategory, setActiveCategory] = useState("scope")
  const currentCategory =
    questionCategories.find((c) => c.id === activeCategory) ??
    questionCategories[0]

  return (
    <section
      id="questions"
      className="py-20 md:py-28 px-6 border-t border-border/40 bg-card/20"
    >
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-xs font-mono text-primary tracking-widest uppercase mb-3">
            Alignment Before Execution
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground text-balance">
            Why v0 Asks Questions First
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
            Building the wrong thing fast is worse than building the right thing
            methodically. Here are the exact questions v0 asks, why each one
            matters, and what v0 never does.
          </p>
        </div>

        {/* Question categories */}
        <div className="grid lg:grid-cols-5 gap-6 mb-16">
          {/* Category selector */}
          <div className="lg:col-span-2 space-y-2">
            {questionCategories.map((cat) => {
              const Icon = cat.icon
              const isActive = activeCategory === cat.id
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`w-full text-left rounded-xl border p-4 transition-all duration-300 ${
                    isActive
                      ? "border-primary/40 bg-primary/[0.04] shadow-lg shadow-primary/[0.03]"
                      : "border-border/60 bg-card/40 hover:border-border hover:bg-card/70"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 transition-all ${
                        isActive
                          ? `${cat.accentBg} border border-primary/25`
                          : "bg-secondary/80 border border-border/60"
                      }`}
                    >
                      <Icon
                        className={`w-4 h-4 ${
                          isActive ? cat.accent : "text-muted-foreground"
                        }`}
                      />
                    </div>
                    <div>
                      <h3 className="font-bold text-foreground text-sm">
                        {cat.title}
                      </h3>
                      <p className="text-xs text-muted-foreground">
                        {cat.questions.length} key questions
                      </p>
                    </div>
                    {isActive && (
                      <ArrowRight className="w-4 h-4 text-primary flex-shrink-0 ml-auto" />
                    )}
                  </div>
                </button>
              )
            })}
          </div>

          {/* Questions panel */}
          <div className="lg:col-span-3">
            <div className="rounded-xl border border-border/60 bg-card overflow-hidden">
              <div className="px-5 py-4 border-b border-border bg-secondary/40">
                <div className="flex items-center gap-2">
                  <HelpCircle className="w-4 h-4 text-primary" />
                  <h3 className="text-sm font-bold text-foreground">
                    {currentCategory.title}
                  </h3>
                </div>
              </div>
              <div className="divide-y divide-border/40">
                {currentCategory.questions.map((q, i) => (
                  <div key={i} className="p-5">
                    <p className="text-sm font-semibold text-foreground mb-3 flex items-start gap-2">
                      <MessageSquare className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                      {q.question}
                    </p>
                    <div className="ml-6 space-y-2.5">
                      <div className="flex items-start gap-2">
                        <span className="text-[10px] font-mono text-amber tracking-wider uppercase mt-0.5 flex-shrink-0 w-8">
                          WHY
                        </span>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          {q.why}
                        </p>
                      </div>
                      <div className="flex items-start gap-2">
                        <span className="text-[10px] font-mono text-chart-2 tracking-wider uppercase mt-0.5 flex-shrink-0 w-8">
                          IMPACT
                        </span>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          {q.impact}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* What v0 NEVER does */}
        <div>
          <div className="text-center mb-10">
            <h3 className="text-2xl md:text-3xl font-bold text-foreground text-balance">
              What v0 Never Does
            </h3>
            <p className="mt-3 text-muted-foreground max-w-xl mx-auto text-pretty leading-relaxed text-sm">
              These are hard rules — not preferences. Every item here
              represents a pattern that leads to broken software, security
              holes, or maintenance nightmares.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-3">
            {neverDoItems.map((item, i) => (
              <div
                key={i}
                className="rounded-xl border border-border/60 bg-card/50 p-4 flex items-start gap-3 transition-all hover:border-destructive/25 hover:bg-destructive/[0.02]"
              >
                <item.icon className="w-4 h-4 text-destructive flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {item.text}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                    {item.reason}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
