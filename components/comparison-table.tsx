"use client"

import {
  CheckCircle2,
  XCircle,
  AlertTriangle,
  ArrowRight,
  Zap,
  Shield,
} from "lucide-react"

interface ComparisonRow {
  category: string
  withStrategy: string
  withoutStrategy: string
  risk: "high" | "medium"
}

const comparisons: ComparisonRow[] = [
  {
    category: "Database Schema",
    withStrategy:
      "Designed upfront with proper types, constraints, indexes, and foreign keys. Migration runs before app code.",
    withoutStrategy:
      "Tables created ad-hoc as features are added. Missing indexes, no constraints, schema drift between environments.",
    risk: "high",
  },
  {
    category: "Authentication",
    withStrategy:
      "Real auth from day 1 — bcrypt hashing, HTTP-only cookies, database sessions, middleware route protection.",
    withoutStrategy:
      "Mock auth with localStorage tokens. Passwords stored in plain text. Security retrofitted later (always buggy).",
    risk: "high",
  },
  {
    category: "Data Fetching",
    withStrategy:
      "React Server Components for server-side queries. SWR only for client-side sync. No useEffect fetching.",
    withoutStrategy:
      "useEffect + fetch in every component. Loading spinners everywhere. Race conditions. Stale data.",
    risk: "medium",
  },
  {
    category: "API Design",
    withStrategy:
      "Routes built after UI — only endpoints that are actually needed. Zod validation, parameterized SQL, consistent response shapes.",
    withoutStrategy:
      "Speculative endpoints nobody uses. No input validation. SQL injection vulnerabilities. Inconsistent error formats.",
    risk: "high",
  },
  {
    category: "Component Architecture",
    withStrategy:
      "Small, focused components under 100 lines. RSC for data, client for interaction. Shared UI primitives.",
    withoutStrategy:
      "One massive page.tsx with 500+ lines. Everything is a client component. Prop drilling everywhere.",
    risk: "medium",
  },
  {
    category: "Error Handling",
    withStrategy:
      "error.tsx and loading.tsx for every route segment. Try/catch on all API routes. Proper HTTP status codes.",
    withoutStrategy:
      "Unhandled promise rejections crash the page. No loading states. Users see white screens on errors.",
    risk: "high",
  },
  {
    category: "Build Order",
    withStrategy:
      "DB first, then auth, then UI, then APIs. Each layer depends on the previous. No orphan code.",
    withoutStrategy:
      "Random order. UI built before database exists. Preview crashes because tables are missing.",
    risk: "high",
  },
  {
    category: "Scalability",
    withStrategy:
      "Indexed queries, paginated results, connection pooling, edge-ready middleware, ISR caching.",
    withoutStrategy:
      "SELECT * with no pagination. N+1 query problems. No caching. Performance degrades at 100 users.",
    risk: "medium",
  },
]

export function ComparisonTable() {
  return (
    <section
      id="comparison"
      className="py-20 md:py-28 px-6 border-t border-border/40 bg-card/20"
    >
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-xs font-mono text-primary tracking-widest uppercase mb-3">
            Why Structure Matters
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground text-balance">
            With Strategy vs. Without
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
            The difference between a production-ready app and a fragile prototype
            is not talent — it is sequence. Here is what happens when you follow
            the system versus when you skip it.
          </p>
        </div>

        {/* Table header (desktop) */}
        <div className="hidden md:grid grid-cols-[180px_1fr_1fr_80px] gap-4 px-5 py-3 mb-2">
          <div className="text-[10px] font-mono text-muted-foreground/60 tracking-wider uppercase">
            Area
          </div>
          <div className="text-[10px] font-mono text-chart-2/80 tracking-wider uppercase flex items-center gap-1.5">
            <CheckCircle2 className="w-3 h-3" />
            With Strategy
          </div>
          <div className="text-[10px] font-mono text-destructive/80 tracking-wider uppercase flex items-center gap-1.5">
            <XCircle className="w-3 h-3" />
            Without Strategy
          </div>
          <div className="text-[10px] font-mono text-muted-foreground/60 tracking-wider uppercase text-center">
            Risk
          </div>
        </div>

        {/* Rows */}
        <div className="space-y-2.5">
          {comparisons.map((row) => (
            <div
              key={row.category}
              className="rounded-xl border border-border/60 bg-card/60 overflow-hidden transition-all hover:border-border hover:shadow-lg hover:shadow-background/50"
            >
              {/* Desktop layout */}
              <div className="hidden md:grid grid-cols-[180px_1fr_1fr_80px] gap-4 p-5 items-start">
                <div className="flex items-center gap-2">
                  <Zap className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                  <span className="text-sm font-semibold text-foreground">
                    {row.category}
                  </span>
                </div>
                <div className="rounded-lg bg-chart-2/[0.03] border border-chart-2/10 p-3">
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {row.withStrategy}
                  </p>
                </div>
                <div className="rounded-lg bg-destructive/[0.03] border border-destructive/10 p-3">
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {row.withoutStrategy}
                  </p>
                </div>
                <div className="flex items-center justify-center">
                  <span
                    className={`text-[10px] font-mono font-bold px-2 py-1 rounded-md border ${
                      row.risk === "high"
                        ? "text-destructive bg-destructive/10 border-destructive/25"
                        : "text-amber bg-amber/10 border-amber/25"
                    }`}
                  >
                    {row.risk.toUpperCase()}
                  </span>
                </div>
              </div>

              {/* Mobile layout */}
              <div className="md:hidden p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Zap className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                    <span className="text-sm font-semibold text-foreground">
                      {row.category}
                    </span>
                  </div>
                  <span
                    className={`text-[10px] font-mono font-bold px-2 py-1 rounded-md border ${
                      row.risk === "high"
                        ? "text-destructive bg-destructive/10 border-destructive/25"
                        : "text-amber bg-amber/10 border-amber/25"
                    }`}
                  >
                    {row.risk.toUpperCase()}
                  </span>
                </div>
                <div className="rounded-lg bg-chart-2/[0.03] border border-chart-2/10 p-3">
                  <div className="flex items-center gap-1.5 mb-1.5">
                    <CheckCircle2 className="w-3 h-3 text-chart-2" />
                    <span className="text-[10px] font-mono text-chart-2 tracking-wider uppercase">
                      With
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {row.withStrategy}
                  </p>
                </div>
                <div className="rounded-lg bg-destructive/[0.03] border border-destructive/10 p-3">
                  <div className="flex items-center gap-1.5 mb-1.5">
                    <XCircle className="w-3 h-3 text-destructive" />
                    <span className="text-[10px] font-mono text-destructive tracking-wider uppercase">
                      Without
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {row.withoutStrategy}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary callout */}
        <div className="mt-10 rounded-xl border border-primary/30 bg-primary/[0.03] p-5 md:p-6">
          <div className="flex items-start gap-3">
            <Shield className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="text-sm font-bold text-foreground mb-2">
                The Core Insight
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Every row in this table traces back to <strong className="text-foreground">sequence</strong>.
                When you build database before UI, the queries work on first try.
                When you build auth before pages, protected routes work from the start.
                When you build UI before APIs, you only create endpoints that are actually needed.
                The strategy is the sequence. The sequence is the strategy.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
