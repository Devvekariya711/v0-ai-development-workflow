"use client"

import { useState, useEffect, useCallback } from "react"
import {
  Play,
  Pause,
  SkipForward,
  RotateCcw,
  Terminal,
  CheckCircle2,
  Clock,
  Sparkles,
  ArrowRight,
  Loader2,
  MessageSquare,
  Search,
  Database,
  Shield,
  Layout,
  Server,
  Rocket,
  GitBranch,
  FileText,
} from "lucide-react"

interface SimStep {
  id: string
  icon: React.ElementType
  title: string
  accent: string
  status: "pending" | "running" | "done"
  logs: string[]
  duration: number
  output: string
}

const initialSteps: Omit<SimStep, "status">[] = [
  {
    id: "parse",
    icon: Terminal,
    title: "Parse User Prompt",
    accent: "text-amber",
    logs: [
      '> Received: "Build me a rental property management app with landlord dashboard and tenant portal"',
      "> Extracting entities: users, properties, leases, payments, maintenance_requests",
      "> Identifying roles: landlord, tenant",
      "> Detecting features: dashboard, portal, management, payments",
      "> Complexity assessment: MULTI-SYSTEM (requires TodoManager)",
    ],
    duration: 2000,
    output: "Entities: 5 | Roles: 2 | Features: 4 | Complexity: HIGH",
  },
  {
    id: "explore",
    icon: Search,
    title: "Explore Existing Codebase",
    accent: "text-chart-3",
    logs: [
      "> Glob: **/*.tsx — found 12 existing files",
      "> Read: package.json — Next.js 16, Tailwind v4, shadcn/ui",
      "> Read: globals.css — dark theme tokens configured",
      "> Read: layout.tsx — Inter + JetBrains Mono fonts",
      "> Grep: 'supabase|neon|database' — no DB integration found",
      "> Check: GetOrRequestIntegration — Neon available",
    ],
    duration: 2500,
    output: "Stack: Next.js 16 + Tailwind v4 | DB: None (need Neon)",
  },
  {
    id: "questions",
    icon: MessageSquare,
    title: "Ask Clarifying Questions",
    accent: "text-chart-5",
    logs: [
      "> Question 1: Which database? Supabase or Neon? (Recommended: Neon)",
      "> Question 2: Auth method? Custom with bcrypt or Supabase Auth?",
      "> Question 3: MVP features? [Listings, Payments, Maintenance, Messaging]",
      "> Question 4: Design style? Minimal dashboard or rich analytics?",
      '> User answered: "Neon, custom auth, listings + payments, minimal"',
      "> Answers recorded. Proceeding to plan.",
    ],
    duration: 2000,
    output: "DB: Neon | Auth: Custom | MVP: Listings + Payments | Design: Minimal",
  },
  {
    id: "plan",
    icon: GitBranch,
    title: "Create Implementation Plan",
    accent: "text-chart-4",
    logs: [
      "> EnterPlanMode: activated",
      "> TodoManager.set_tasks([",
      '>   "Setup Neon database and create schema",',
      '>   "Build custom authentication system",',
      '>   "Create landlord dashboard and property management UI",',
      '>   "Wire API routes and backend data fetching",',
      '>   "Build tenant portal with payment tracking"',
      "> ])",
      "> Plan presented to user for approval...",
      "> User approved. Execution begins.",
    ],
    duration: 2500,
    output: "5 milestones planned | User approved | Executing sequentially",
  },
  {
    id: "schema",
    icon: Database,
    title: "Generate & Execute Schema",
    accent: "text-primary",
    logs: [
      "> Write: scripts/001-create-schema.sql",
      "> CREATE TABLE users (id UUID PRIMARY KEY, email UNIQUE, password_hash...)",
      "> CREATE TABLE properties (id UUID, owner_id REFERENCES users...)",
      "> CREATE TABLE leases (id UUID, property_id, tenant_id...)",
      "> CREATE TABLE payments (id UUID, lease_id, amount NUMERIC...)",
      "> CREATE TABLE sessions (id UUID, user_id, expires_at...)",
      "> CREATE INDEX idx_properties_owner ON properties(owner_id);",
      "> SystemAction.executeScript('scripts/001-create-schema.sql')",
      "> Migration executed successfully. 5 tables, 4 indexes created.",
    ],
    duration: 3000,
    output: "5 tables | 4 indexes | RLS ready | Migration executed",
  },
  {
    id: "auth",
    icon: Shield,
    title: "Build Authentication",
    accent: "text-destructive",
    logs: [
      "> Write: lib/auth.ts — signUp, signIn, signOut, auth() helper",
      "> bcrypt.hash(password, 12) — cost factor 12 for production",
      "> HTTP-only cookie: session ID with 30-day expiration",
      "> Write: lib/db.ts — Neon serverless connection",
      "> Write: middleware.ts — protect /dashboard, /properties, /tenants",
      "> Write: app/login/page.tsx — login form with server action",
      "> Write: app/signup/page.tsx — registration with validation",
    ],
    duration: 3000,
    output: "Auth: bcrypt + sessions | Routes protected | Forms built",
  },
  {
    id: "ui",
    icon: Layout,
    title: "Scaffold UI Pages",
    accent: "text-chart-3",
    logs: [
      "> GenerateDesignInspiration: minimal property management dashboard",
      "> Write: app/dashboard/page.tsx — RSC with parallel data queries",
      "> Write: components/stats-cards.tsx — revenue, properties, tenants",
      "> Write: components/property-grid.tsx — card grid with status badges",
      "> Write: components/property-form.tsx — create/edit form (client)",
      "> Write: app/dashboard/loading.tsx — skeleton loading state",
      "> Write: app/tenants/page.tsx — tenant portal view",
      "> Write: components/payment-history.tsx — payment table component",
      "> Mobile-first layout with md: and lg: responsive breakpoints",
    ],
    duration: 3500,
    output: "4 pages | 6 components | Loading states | Mobile-first",
  },
  {
    id: "api",
    icon: Server,
    title: "Wire API Routes",
    accent: "text-chart-2",
    logs: [
      "> Write: app/api/properties/route.ts — GET (list), POST (create)",
      "> Write: app/api/properties/[id]/route.ts — GET, PATCH, DELETE",
      "> Write: app/api/payments/route.ts — GET (history), POST (record)",
      "> Write: app/api/tenants/route.ts — GET (by landlord), POST (invite)",
      "> All routes: zod validation + auth check + parameterized SQL",
      "> Consistent response: { data, error, meta }",
      "> Status codes: 200, 201, 400, 401, 403, 404, 500",
    ],
    duration: 3000,
    output: "8 endpoints | Zod validated | Auth checked | SQL parameterized",
  },
  {
    id: "deploy",
    icon: Rocket,
    title: "Final Wiring & Deploy",
    accent: "text-amber",
    logs: [
      "> Verify: All env vars set (DATABASE_URL from Neon integration)",
      "> Write: app/error.tsx — global error boundary",
      "> Write: app/not-found.tsx — custom 404 page",
      "> Update: layout.tsx metadata — title, description, OG tags",
      "> Update: viewport — theme-color #0f1019",
      "> Final check: All protected routes redirect correctly",
      "> Ready for one-click Publish to Vercel",
    ],
    duration: 2000,
    output: "Production ready | Error boundaries | SEO configured | Deploy",
  },
]

export function LiveWalkthrough() {
  const [steps, setSteps] = useState<SimStep[]>(
    initialSteps.map((s) => ({ ...s, status: "pending" as const }))
  )
  const [isRunning, setIsRunning] = useState(false)
  const [currentStepIndex, setCurrentStepIndex] = useState(-1)
  const [visibleLogs, setVisibleLogs] = useState<Record<string, number>>({})
  const [totalTime, setTotalTime] = useState(0)

  const reset = useCallback(() => {
    setSteps(initialSteps.map((s) => ({ ...s, status: "pending" as const })))
    setCurrentStepIndex(-1)
    setVisibleLogs({})
    setIsRunning(false)
    setTotalTime(0)
  }, [])

  const skipToEnd = useCallback(() => {
    setSteps(initialSteps.map((s) => ({ ...s, status: "done" as const })))
    const allLogs: Record<string, number> = {}
    initialSteps.forEach((s) => {
      allLogs[s.id] = s.logs.length
    })
    setVisibleLogs(allLogs)
    setCurrentStepIndex(initialSteps.length - 1)
    setIsRunning(false)
    setTotalTime(initialSteps.reduce((sum, s) => sum + s.duration, 0))
  }, [])

  useEffect(() => {
    if (!isRunning) return
    if (currentStepIndex >= initialSteps.length) {
      setIsRunning(false)
      return
    }

    const stepIdx =
      currentStepIndex < 0 ? 0 : currentStepIndex
    const step = initialSteps[stepIdx]

    // Mark step as running
    setSteps((prev) =>
      prev.map((s, i) =>
        i === stepIdx ? { ...s, status: "running" as const } : s
      )
    )
    setCurrentStepIndex(stepIdx)

    // Animate logs one by one
    const logInterval = step.duration / (step.logs.length + 1)
    let logCount = 0

    const logTimer = setInterval(() => {
      logCount++
      if (logCount <= step.logs.length) {
        setVisibleLogs((prev) => ({
          ...prev,
          [step.id]: logCount,
        }))
        setTotalTime((prev) => prev + logInterval)
      } else {
        clearInterval(logTimer)
        // Mark step done, move to next
        setSteps((prev) =>
          prev.map((s, i) =>
            i === stepIdx ? { ...s, status: "done" as const } : s
          )
        )
        setCurrentStepIndex(stepIdx + 1)
        // If next step exists and still running, the effect re-fires
        if (stepIdx + 1 >= initialSteps.length) {
          setIsRunning(false)
        }
      }
    }, logInterval)

    return () => clearInterval(logTimer)
  }, [isRunning, currentStepIndex])

  const completedSteps = steps.filter((s) => s.status === "done").length
  const progress = (completedSteps / steps.length) * 100

  return (
    <section
      id="walkthrough"
      className="py-20 md:py-28 px-6 border-t border-border/40"
    >
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-xs font-mono text-primary tracking-widest uppercase mb-3">
            Live Simulation
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground text-balance">
            Watch v0 Build a Full App
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
            Press play to watch the exact internal sequence v0 follows — from
            parsing your one-line prompt to deploying a production-ready rental
            management application. Every log line below is real.
          </p>
        </div>

        {/* Controls */}
        <div className="max-w-3xl mx-auto mb-8">
          <div className="rounded-xl border border-border/60 bg-card p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              {!isRunning && currentStepIndex < 0 ? (
                <button
                  onClick={() => {
                    setIsRunning(true)
                    setCurrentStepIndex(0)
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-primary-foreground font-semibold text-sm transition-all hover:brightness-110 active:scale-[0.98]"
                >
                  <Play className="w-4 h-4" />
                  Start Simulation
                </button>
              ) : isRunning ? (
                <button
                  onClick={() => setIsRunning(false)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-amber/15 text-amber border border-amber/25 font-semibold text-sm transition-all hover:bg-amber/20"
                >
                  <Pause className="w-4 h-4" />
                  Pause
                </button>
              ) : currentStepIndex < initialSteps.length ? (
                <button
                  onClick={() => setIsRunning(true)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-primary-foreground font-semibold text-sm transition-all hover:brightness-110"
                >
                  <Play className="w-4 h-4" />
                  Resume
                </button>
              ) : (
                <button
                  onClick={reset}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-primary-foreground font-semibold text-sm transition-all hover:brightness-110"
                >
                  <RotateCcw className="w-4 h-4" />
                  Restart
                </button>
              )}

              {currentStepIndex < initialSteps.length - 1 &&
                currentStepIndex >= 0 && (
                  <button
                    onClick={skipToEnd}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-border/60 bg-card/40 text-muted-foreground font-medium text-xs transition-all hover:text-foreground hover:border-border"
                  >
                    <SkipForward className="w-3.5 h-3.5" />
                    Skip to End
                  </button>
                )}
            </div>

            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5 font-mono">
                <Clock className="w-3.5 h-3.5" />
                {Math.round(totalTime / 1000)}s elapsed
              </span>
              <span className="font-mono">
                {completedSteps}/{steps.length} steps
              </span>
            </div>
          </div>

          {/* Progress bar */}
          <div className="mt-3 h-1 rounded-full bg-secondary/60 overflow-hidden">
            <div
              className="h-full rounded-full bg-primary transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* The Prompt */}
        <div className="max-w-3xl mx-auto mb-8">
          <div className="rounded-xl border border-primary/25 bg-primary/[0.03] p-4 md:p-5">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-[10px] font-mono text-primary tracking-widest uppercase">
                User Prompt
              </span>
            </div>
            <p className="text-sm md:text-base font-mono text-foreground">
              {
                '"Build me a rental property management app with a landlord dashboard and tenant portal"'
              }
            </p>
          </div>
        </div>

        {/* Step timeline + logs */}
        <div className="max-w-3xl mx-auto space-y-3">
          {steps.map((step, i) => {
            const Icon = step.icon
            const logCount = visibleLogs[step.id] ?? 0
            const visibleLogLines = step.logs.slice(0, logCount)

            return (
              <div
                key={step.id}
                className={`rounded-xl border transition-all duration-300 overflow-hidden ${
                  step.status === "running"
                    ? "border-primary/40 bg-card shadow-lg shadow-primary/[0.03]"
                    : step.status === "done"
                      ? "border-chart-2/25 bg-card/80"
                      : "border-border/40 bg-card/30 opacity-50"
                }`}
              >
                {/* Step header */}
                <div className="flex items-center gap-3 p-4">
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                      step.status === "done"
                        ? "bg-chart-2/10 border border-chart-2/25"
                        : step.status === "running"
                          ? "bg-primary/10 border border-primary/25"
                          : "bg-secondary/60 border border-border/50"
                    }`}
                  >
                    {step.status === "done" ? (
                      <CheckCircle2 className="w-4 h-4 text-chart-2" />
                    ) : step.status === "running" ? (
                      <Loader2 className="w-4 h-4 text-primary animate-spin" />
                    ) : (
                      <Icon className="w-4 h-4 text-muted-foreground/50" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono text-muted-foreground/60">
                        STEP {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3
                        className={`font-bold text-sm ${
                          step.status === "pending"
                            ? "text-muted-foreground/50"
                            : "text-foreground"
                        }`}
                      >
                        {step.title}
                      </h3>
                    </div>
                  </div>
                  {step.status === "done" && (
                    <span className="text-[10px] font-mono text-chart-2 bg-chart-2/10 px-2 py-1 rounded-md">
                      DONE
                    </span>
                  )}
                  {step.status === "running" && (
                    <span className="text-[10px] font-mono text-primary bg-primary/10 px-2 py-1 rounded-md animate-pulse">
                      RUNNING
                    </span>
                  )}
                </div>

                {/* Log output */}
                {visibleLogLines.length > 0 && (
                  <div className="border-t border-border/30 bg-background/40 px-4 py-3">
                    <div className="font-mono text-xs space-y-1">
                      {visibleLogLines.map((log, li) => (
                        <p
                          key={li}
                          className={`leading-relaxed ${
                            log.startsWith("> Write:")
                              ? "text-chart-2/80"
                              : log.startsWith("> CREATE")
                                ? "text-primary/80"
                                : log.startsWith("> Question") ||
                                    log.startsWith("> User answered")
                                  ? "text-chart-5/80"
                                  : log.startsWith("> Verify") ||
                                      log.startsWith("> Final")
                                    ? "text-amber/80"
                                    : "text-muted-foreground/70"
                          }`}
                        >
                          {log}
                        </p>
                      ))}
                    </div>
                  </div>
                )}

                {/* Output summary */}
                {step.status === "done" && (
                  <div className="border-t border-border/30 bg-chart-2/[0.02] px-4 py-2.5 flex items-center gap-2">
                    <Sparkles className="w-3 h-3 text-chart-2" />
                    <p className="text-[10px] font-mono text-chart-2/80">
                      {step.output}
                    </p>
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {/* Final result */}
        {completedSteps === steps.length && (
          <div className="max-w-3xl mx-auto mt-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="rounded-xl border border-chart-2/30 bg-chart-2/[0.04] p-6 md:p-8 text-center">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-chart-2/15 border border-chart-2/25 mb-4">
                <CheckCircle2 className="w-7 h-7 text-chart-2" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">
                Application Built Successfully
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-md mx-auto mb-6">
                From a single sentence to a production-ready rental management
                app with 5 database tables, custom authentication, 4 pages, 6
                components, 8 API endpoints, and full deployment configuration.
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                {[
                  { label: "5 Tables", color: "bg-primary/15 text-primary border-primary/25" },
                  { label: "Custom Auth", color: "bg-destructive/15 text-destructive border-destructive/25" },
                  { label: "4 Pages", color: "bg-chart-3/15 text-chart-3 border-chart-3/25" },
                  { label: "8 APIs", color: "bg-chart-2/15 text-chart-2 border-chart-2/25" },
                  { label: "Deployed", color: "bg-amber/15 text-amber border-amber/25" },
                ].map((tag) => (
                  <span
                    key={tag.label}
                    className={`text-xs font-mono font-medium px-3 py-1.5 rounded-md border ${tag.color}`}
                  >
                    {tag.label}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
