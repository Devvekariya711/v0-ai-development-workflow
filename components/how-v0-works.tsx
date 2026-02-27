"use client"

import { useState } from "react"
import {
  MessageSquare,
  Terminal,
  Wand2,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Database,
  Layout,
  Server,
  Shield,
  Layers,
  Code,
  GitBranch,
  Rocket,
} from "lucide-react"

const steps = [
  {
    number: "01",
    icon: MessageSquare,
    title: "One-Line Prompt",
    description:
      "You provide a single sentence describing your idea. No technical details needed. v0 takes it from there.",
    example: '"Build me a rental property management app with tenant dashboard"',
    detail:
      "v0 understands natural language. You describe WHAT you want, not HOW to build it.",
  },
  {
    number: "02",
    icon: Wand2,
    title: "Plan Mode Activation",
    description:
      "v0 enters plan mode — exploring the codebase, checking integrations, designing architecture. It asks clarifying questions before writing a single line.",
    example:
      "What auth method? Which database? What features are MVP? Design preferences?",
    detail:
      "This mirrors the PRD + TRD creation phases. v0 builds the plan internally.",
  },
  {
    number: "03",
    icon: Terminal,
    title: "Sequential Execution",
    description:
      "v0 builds phase by phase — database first, then UI components, then backend wiring, then integrations. Each step feeds the next, just like the prompt stack.",
    example:
      "Create tables > Build forms > Wire APIs > Add auth > Deploy",
    detail:
      "Milestone-level tasks, not micro-steps. UI before backend. Always.",
  },
  {
    number: "04",
    icon: CheckCircle2,
    title: "Live App Ready",
    description:
      "The result is a production-ready application with proper backend storage, security, real integrations, and deployment — not a prototype.",
    example:
      "Database-backed, authenticated, deployed on Vercel in minutes.",
    detail:
      "Real auth, real database, real APIs. v0 never defaults to localStorage.",
  },
]

export function HowV0Works() {
  const [activeStep, setActiveStep] = useState(0)

  return (
    <section className="py-20 md:py-28 px-6 border-t border-border/40">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-xs font-mono text-primary tracking-widest uppercase mb-3">
            How v0 Builds Projects
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground text-balance">
            From One Prompt to Production
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
            You provide the idea. v0 handles the PRD, TRD, design, code, and
            deployment — all within a single conversation. Here is exactly how a
            project is made from one line of prompt.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Step selector */}
          <div className="space-y-3">
            {steps.map((step, index) => {
              const Icon = step.icon
              const isActive = activeStep === index
              return (
                <button
                  key={step.number}
                  onClick={() => setActiveStep(index)}
                  className={`w-full text-left rounded-xl border p-5 transition-all duration-300 ${
                    isActive
                      ? "border-primary/40 bg-primary/[0.04] shadow-lg shadow-primary/[0.03]"
                      : "border-border/60 bg-card/40 hover:border-border hover:bg-card/70"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 transition-all ${
                        isActive
                          ? "bg-primary/15 border border-primary/25"
                          : "bg-secondary/80 border border-border/60"
                      }`}
                    >
                      <Icon
                        className={`w-4.5 h-4.5 ${
                          isActive ? "text-primary" : "text-muted-foreground"
                        }`}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span
                          className={`text-[10px] font-mono tracking-wider ${
                            isActive ? "text-primary" : "text-muted-foreground/60"
                          }`}
                        >
                          STEP {step.number}
                        </span>
                        <h3 className="font-bold text-foreground text-sm">
                          {step.title}
                        </h3>
                      </div>
                      <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
                        {step.description}
                      </p>
                    </div>
                    {isActive && (
                      <ArrowRight className="w-4 h-4 text-primary flex-shrink-0 mt-1" />
                    )}
                  </div>
                </button>
              )
            })}
          </div>

          {/* Detail panel */}
          <div className="lg:sticky lg:top-24">
            <div className="rounded-xl border border-primary/25 bg-card overflow-hidden shadow-xl shadow-primary/[0.03]">
              {/* Terminal bar */}
              <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-secondary/60">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-destructive/40" />
                  <div className="w-2.5 h-2.5 rounded-full bg-amber/40" />
                  <div className="w-2.5 h-2.5 rounded-full bg-chart-2/40" />
                </div>
                <span className="ml-2 text-[10px] font-mono text-muted-foreground tracking-wider">
                  v0 workflow engine
                </span>
              </div>

              <div className="p-6 md:p-8">
                <div className="flex items-center gap-3 mb-5">
                  <span className="text-3xl font-bold font-mono text-primary">
                    {steps[activeStep].number}
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-foreground">
                      {steps[activeStep].title}
                    </h3>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {steps[activeStep].detail}
                    </p>
                  </div>
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                  {steps[activeStep].description}
                </p>

                <div className="rounded-lg bg-background/60 border border-border/60 p-4">
                  <div className="flex items-center gap-1.5 mb-2">
                    <Sparkles className="w-3 h-3 text-primary" />
                    <p className="text-[10px] font-mono text-primary tracking-wider uppercase">
                      Example
                    </p>
                  </div>
                  <p className="text-sm font-mono text-foreground/90 leading-relaxed">
                    {steps[activeStep].example}
                  </p>
                </div>

                {/* Progress */}
                <div className="mt-6 flex gap-1.5">
                  {steps.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveStep(i)}
                      className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                        i <= activeStep ? "bg-primary" : "bg-border/60"
                      }`}
                      aria-label={`Go to step ${i + 1}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ===================================================================
   DEEP DIVE: How v0 Creates Everything from One Prompt
   =================================================================== */

interface LayerDetail {
  id: string
  icon: React.ElementType
  label: string
  accent: string
  accentBg: string
  accentBorder: string
  description: string
  internalProcess: string[]
  codeExample: string
  fileName: string
}

const layers: LayerDetail[] = [
  {
    id: "schema",
    icon: Database,
    label: "Data Schema",
    accent: "text-amber",
    accentBg: "bg-amber/10",
    accentBorder: "border-amber/25",
    description:
      "v0 reads your prompt, identifies every entity (users, properties, bookings, payments), maps their relationships, and generates a full database schema with proper types, constraints, foreign keys, and indexes — before writing any app code.",
    internalProcess: [
      "Parse prompt to extract nouns = entities (users, properties, tenants, payments)",
      "Identify relationships: one-to-many, many-to-many, self-referencing",
      "Choose column types: UUID PKs, timestamps, enums for statuses, JSONB for flexible data",
      "Add constraints: NOT NULL, UNIQUE, CHECK, foreign keys with ON DELETE CASCADE",
      "Generate migration SQL script and execute it BEFORE writing app code",
      "Enable Row Level Security (RLS) policies if using Supabase",
    ],
    codeExample: `-- v0 generates this migration automatically
-- File: scripts/001-create-schema.sql

CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  full_name TEXT NOT NULL,
  role TEXT CHECK (role IN ('landlord', 'tenant')) NOT NULL,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE properties (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id UUID REFERENCES users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  address TEXT NOT NULL,
  rent_amount NUMERIC(10,2) NOT NULL,
  status TEXT DEFAULT 'available',
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE leases (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  property_id UUID REFERENCES properties(id),
  tenant_id UUID REFERENCES users(id),
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  monthly_rent NUMERIC(10,2) NOT NULL,
  status TEXT DEFAULT 'active'
);

CREATE TABLE payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lease_id UUID REFERENCES leases(id),
  amount NUMERIC(10,2) NOT NULL,
  paid_at TIMESTAMPTZ DEFAULT now(),
  status TEXT DEFAULT 'completed'
);

-- Indexes for performance
CREATE INDEX idx_properties_owner ON properties(owner_id);
CREATE INDEX idx_leases_tenant ON leases(tenant_id);
CREATE INDEX idx_payments_lease ON payments(lease_id);`,
    fileName: "scripts/001-create-schema.sql",
  },
  {
    id: "api",
    icon: Server,
    label: "API Routes",
    accent: "text-chart-2",
    accentBg: "bg-chart-2/10",
    accentBorder: "border-chart-2/25",
    description:
      "v0 creates RESTful API routes using Next.js Route Handlers. Each route handles CRUD operations with proper validation, error handling, auth checks, and parameterized queries to prevent SQL injection.",
    internalProcess: [
      "Map each entity to a /api/[entity] route with GET, POST, PATCH, DELETE",
      "Add auth middleware — verify session cookies before any data access",
      "Use parameterized queries ($1, $2) — NEVER string interpolation for SQL",
      "Implement proper HTTP status codes: 200, 201, 400, 401, 403, 404, 500",
      "Add input validation using zod schemas before processing",
      "Return consistent JSON response shapes: { data, error, meta }",
    ],
    codeExample: `// app/api/properties/route.ts
import { db } from "@/lib/db"
import { auth } from "@/lib/auth"
import { z } from "zod"
import { NextResponse } from "next/server"

const createPropertySchema = z.object({
  title: z.string().min(1).max(200),
  address: z.string().min(1),
  rent_amount: z.number().positive(),
})

export async function GET(request: Request) {
  const session = await auth()
  if (!session) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    )
  }

  const properties = await db.query(
    \`SELECT p.*, COUNT(l.id) as active_leases
     FROM properties p
     LEFT JOIN leases l ON l.property_id = p.id
       AND l.status = 'active'
     WHERE p.owner_id = $1
     GROUP BY p.id
     ORDER BY p.created_at DESC\`,
    [session.userId]
  )

  return NextResponse.json({ data: properties.rows })
}

export async function POST(request: Request) {
  const session = await auth()
  if (!session) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    )
  }

  const body = await request.json()
  const parsed = createPropertySchema.safeParse(body)

  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.flatten() },
      { status: 400 }
    )
  }

  const result = await db.query(
    \`INSERT INTO properties
       (owner_id, title, address, rent_amount)
     VALUES ($1, $2, $3, $4)
     RETURNING *\`,
    [session.userId, parsed.data.title,
     parsed.data.address, parsed.data.rent_amount]
  )

  return NextResponse.json(
    { data: result.rows[0] },
    { status: 201 }
  )
}`,
    fileName: "app/api/properties/route.ts",
  },
  {
    id: "frontend",
    icon: Layout,
    label: "Frontend Pages",
    accent: "text-chart-5",
    accentBg: "bg-chart-5/10",
    accentBorder: "border-chart-5/25",
    description:
      "v0 scaffolds all pages as React Server Components by default, using client components only where interactivity is required. It generates design inspiration, then builds each page with proper loading states, error boundaries, and responsive layouts.",
    internalProcess: [
      "Identify all screens from the prompt: dashboard, listing page, detail view, forms",
      "Generate design inspiration with GenerateDesignInspiration for visual direction",
      "Create RSC pages that fetch data server-side — no useEffect for data fetching",
      "Split into small, focused components — never one massive page.tsx",
      "Add loading.tsx skeletons for each route segment",
      "Use SWR only for client-side state that syncs between components",
      "Build mobile-first with Tailwind, enhance for md: and lg: breakpoints",
    ],
    codeExample: `// app/dashboard/page.tsx (Server Component)
import { auth } from "@/lib/auth"
import { db } from "@/lib/db"
import { redirect } from "next/navigation"
import { StatsCards } from "@/components/stats-cards"
import { PropertyGrid } from "@/components/property-grid"
import { RecentPayments } from "@/components/recent-payments"

export default async function DashboardPage() {
  const session = await auth()
  if (!session) redirect("/login")

  const [properties, payments, stats] = await Promise.all([
    db.query(
      "SELECT * FROM properties WHERE owner_id = $1",
      [session.userId]
    ),
    db.query(
      \`SELECT p.*, l.property_id
       FROM payments p
       JOIN leases l ON l.id = p.lease_id
       JOIN properties pr ON pr.id = l.property_id
       WHERE pr.owner_id = $1
       ORDER BY p.paid_at DESC LIMIT 10\`,
      [session.userId]
    ),
    db.query(
      \`SELECT
         COUNT(DISTINCT p.id) as total_properties,
         COUNT(DISTINCT l.id) as active_leases,
         COALESCE(SUM(pay.amount), 0) as total_revenue
       FROM properties p
       LEFT JOIN leases l ON l.property_id = p.id
       LEFT JOIN payments pay ON pay.lease_id = l.id
       WHERE p.owner_id = $1\`,
      [session.userId]
    ),
  ])

  return (
    <main className="max-w-7xl mx-auto px-6 py-8">
      <h1 className="text-2xl font-bold mb-8">Dashboard</h1>
      <StatsCards stats={stats.rows[0]} />
      <div className="grid lg:grid-cols-3 gap-6 mt-8">
        <div className="lg:col-span-2">
          <PropertyGrid properties={properties.rows} />
        </div>
        <RecentPayments payments={payments.rows} />
      </div>
    </main>
  )
}`,
    fileName: "app/dashboard/page.tsx",
  },
  {
    id: "auth",
    icon: Shield,
    label: "Authentication",
    accent: "text-destructive",
    accentBg: "bg-destructive/10",
    accentBorder: "border-destructive/25",
    description:
      "v0 implements real authentication from the start — never mock auth or localStorage tokens. It uses Supabase Auth when available, or builds custom auth with bcrypt password hashing, HTTP-only session cookies, and database-backed sessions.",
    internalProcess: [
      "Check if Supabase is connected — if yes, use native Supabase Auth with RLS",
      "If using a different DB, build custom auth with bcrypt for password hashing",
      "Create HTTP-only, secure, SameSite cookies for session management",
      "Store sessions in the database with expiration timestamps",
      "Build middleware to protect routes — redirect unauthenticated users",
      "Never store passwords in plain text, never use JWT in localStorage",
    ],
    codeExample: `// lib/auth.ts (Custom auth with Neon/Postgres)
import { cookies } from "next/headers"
import { db } from "./db"
import bcrypt from "bcryptjs"
import { randomUUID } from "crypto"

export async function signUp(
  email: string, password: string, name: string
) {
  // Hash password with bcrypt (cost factor 12)
  const passwordHash = await bcrypt.hash(password, 12)

  const user = await db.query(
    \`INSERT INTO users (email, password_hash, full_name)
     VALUES ($1, $2, $3) RETURNING id, email, full_name\`,
    [email, passwordHash, name]
  )

  // Create session
  return createSession(user.rows[0].id)
}

export async function signIn(email: string, password: string) {
  const user = await db.query(
    "SELECT * FROM users WHERE email = $1",
    [email]
  )
  if (!user.rows[0]) return { error: "Invalid credentials" }

  const valid = await bcrypt.compare(
    password, user.rows[0].password_hash
  )
  if (!valid) return { error: "Invalid credentials" }

  return createSession(user.rows[0].id)
}

async function createSession(userId: string) {
  const sessionId = randomUUID()
  const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)

  await db.query(
    \`INSERT INTO sessions (id, user_id, expires_at)
     VALUES ($1, $2, $3)\`,
    [sessionId, userId, expiresAt]
  )

  const cookieStore = await cookies()
  cookieStore.set("session", sessionId, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    expires: expiresAt,
    path: "/",
  })

  return { success: true }
}

export async function auth() {
  const cookieStore = await cookies()
  const sessionId = cookieStore.get("session")?.value
  if (!sessionId) return null

  const session = await db.query(
    \`SELECT s.*, u.email, u.full_name, u.role
     FROM sessions s
     JOIN users u ON u.id = s.user_id
     WHERE s.id = $1 AND s.expires_at > now()\`,
    [sessionId]
  )

  return session.rows[0] ?? null
}`,
    fileName: "lib/auth.ts",
  },
  {
    id: "components",
    icon: Layers,
    label: "Component Architecture",
    accent: "text-chart-3",
    accentBg: "bg-chart-3/10",
    accentBorder: "border-chart-3/25",
    description:
      "v0 splits everything into small, focused components. Server components for data, client components for interactivity. It uses existing UI primitives (shadcn/ui) and only creates custom components when necessary.",
    internalProcess: [
      "Identify reusable patterns: cards, tables, forms, modals, stat blocks",
      "Use shadcn/ui primitives (Button, Card, Input, Dialog) as the base layer",
      "Create domain-specific components: PropertyCard, PaymentRow, LeaseForm",
      "Keep components under 100 lines — if longer, split further",
      "Co-locate related components: components/properties/property-card.tsx",
      "Pass data down from RSC, use SWR only for cross-component client sync",
    ],
    codeExample: `// components/properties/property-card.tsx
import { Card, CardHeader, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, DollarSign, Users } from "lucide-react"

interface PropertyCardProps {
  property: {
    id: string
    title: string
    address: string
    rent_amount: number
    status: string
    active_leases: number
  }
}

export function PropertyCard({ property }: PropertyCardProps) {
  return (
    <Card className="group hover:border-primary/25 transition-all">
      <CardHeader className="flex flex-row items-start justify-between">
        <div>
          <h3 className="font-semibold text-sm">{property.title}</h3>
          <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
            <MapPin className="w-3 h-3" />
            {property.address}
          </p>
        </div>
        <Badge variant={
          property.status === "occupied" ? "default" : "secondary"
        }>
          {property.status}
        </Badge>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between text-sm">
          <span className="flex items-center gap-1 text-muted-foreground">
            <DollarSign className="w-3.5 h-3.5" />
            {property.rent_amount.toLocaleString()}/mo
          </span>
          <span className="flex items-center gap-1 text-muted-foreground">
            <Users className="w-3.5 h-3.5" />
            {property.active_leases} tenants
          </span>
        </div>
      </CardContent>
    </Card>
  )
}`,
    fileName: "components/properties/property-card.tsx",
  },
  {
    id: "plan",
    icon: GitBranch,
    label: "Implementation Plan",
    accent: "text-chart-4",
    accentBg: "bg-chart-4/10",
    accentBorder: "border-chart-4/25",
    description:
      "Before writing any code, v0 creates a structured implementation plan using the TodoManager. It breaks the project into 3-7 milestone-level tasks, executes them sequentially, and adapts if requirements change mid-build.",
    internalProcess: [
      "Enter Plan Mode: explore codebase, check integrations, understand architecture",
      "Ask clarifying questions: auth method, database choice, MVP features, design style",
      "Create TodoManager task list with 3-7 milestones (never micro-steps)",
      "Order: Database setup > Auth > UI scaffolding > Backend wiring > Polish",
      "Execute each milestone fully before moving to the next",
      "If requirements shift: update plan, adapt remaining tasks, never start from scratch",
    ],
    codeExample: `// v0's internal planning process (simplified)

// Step 1: User says "Build me a rental management app"

// Step 2: v0 enters Plan Mode and asks:
// - "What auth method? Supabase Auth or custom?"
// - "Which features are MVP? Listings, payments, messaging?"
// - "Design preference? Minimal dashboard or rich UI?"

// Step 3: User approves plan. v0 creates task list:
TodoManager.set_tasks([
  "Setup Neon database and create schema",
  "Build authentication system",
  "Create dashboard and property management UI",
  "Wire backend APIs and data fetching",
  "Add payment tracking and tenant portal",
])

// Step 4: Execute sequentially
// Task 1: Write SQL migration -> Execute it
// Task 2: Build auth (bcrypt + sessions + middleware)
// Task 3: Scaffold all pages with design inspiration
// Task 4: Connect RSC pages to database queries
// Task 5: Build payment forms and tenant views

// Each task completes fully before the next begins.
// If user says "also add maintenance requests":
TodoManager.add_task("Add maintenance request system")`,
    fileName: "v0 internal workflow",
  },
  {
    id: "deploy",
    icon: Rocket,
    label: "Deployment & Wiring",
    accent: "text-primary",
    accentBg: "bg-primary/10",
    accentBorder: "border-primary/25",
    description:
      "The final step wires everything together: environment variables from integrations, database connections, middleware for route protection, and proper error handling. The app is immediately deployable to Vercel with one click.",
    internalProcess: [
      "Connect database integration (Supabase/Neon) — env vars auto-injected",
      "Wire middleware.ts to protect authenticated routes",
      "Add proper error.tsx and loading.tsx for every route segment",
      "Set up metadata (title, description, OG images) for SEO",
      "Ensure all env vars are set — prompt user for any missing ones",
      "User clicks Publish — deployed to Vercel with CI/CD automatically",
    ],
    codeExample: `// middleware.ts — Route protection
import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

const protectedPaths = ["/dashboard", "/properties", "/tenants"]
const authPaths = ["/login", "/signup"]

export function middleware(request: NextRequest) {
  const session = request.cookies.get("session")
  const { pathname } = request.nextUrl

  // Redirect authenticated users away from auth pages
  if (authPaths.some(p => pathname.startsWith(p)) && session) {
    return NextResponse.redirect(new URL("/dashboard", request.url))
  }

  // Redirect unauthenticated users to login
  if (protectedPaths.some(p => pathname.startsWith(p)) && !session) {
    return NextResponse.redirect(new URL("/login", request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/properties/:path*",
    "/tenants/:path*",
    "/login",
    "/signup",
  ],
}`,
    fileName: "middleware.ts",
  },
]

export function DeepDiveSection() {
  const [activeLayer, setActiveLayer] = useState("schema")
  const currentLayer = layers.find((l) => l.id === activeLayer) ?? layers[0]

  return (
    <section id="deep-dive" className="py-20 md:py-28 px-6 border-t border-border/40 bg-card/20">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-xs font-mono text-primary tracking-widest uppercase mb-3">
            The Complete Anatomy
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground text-balance">
            How One Prompt Creates Everything
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
            A single prompt like "Build me a rental management app" triggers
            v0 to generate data schemas, API routes, frontend pages, auth,
            component architecture, and a full implementation plan. Here is
            exactly what happens inside each layer.
          </p>
        </div>

        {/* Example prompt callout */}
        <div className="max-w-3xl mx-auto mb-14">
          <div className="rounded-xl border border-primary/30 bg-primary/[0.03] p-5 md:p-6">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-[10px] font-mono text-primary tracking-widest uppercase">
                The One-Line Prompt
              </span>
            </div>
            <p className="text-lg md:text-xl font-mono text-foreground leading-relaxed">
              {'"Build me a rental property management app with a landlord dashboard and tenant portal"'}
            </p>
            <p className="mt-3 text-xs text-muted-foreground">
              From this single sentence, v0 generates all 7 layers below. No
              additional instructions needed.
            </p>
          </div>
        </div>

        {/* Layer tabs */}
        <div className="flex flex-wrap gap-2 mb-8 justify-center">
          {layers.map((layer) => {
            const Icon = layer.icon
            const isActive = activeLayer === layer.id
            return (
              <button
                key={layer.id}
                onClick={() => setActiveLayer(layer.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-medium transition-all duration-200 ${
                  isActive
                    ? `${layer.accentBg} ${layer.accentBorder} border ${layer.accent} shadow-md`
                    : "border border-border/60 bg-card/40 text-muted-foreground hover:text-foreground hover:border-border hover:bg-card/60"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {layer.label}
              </button>
            )
          })}
        </div>

        {/* Layer content */}
        <div className="grid lg:grid-cols-2 gap-6 items-start">
          {/* Left: Description + Process */}
          <div className="space-y-6">
            <div className="rounded-xl border border-border/60 bg-card p-6 md:p-8">
              <div className="flex items-center gap-3 mb-5">
                <div className={`w-11 h-11 rounded-lg flex items-center justify-center ${currentLayer.accentBg} border ${currentLayer.accentBorder}`}>
                  <currentLayer.icon className={`w-5 h-5 ${currentLayer.accent}`} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-foreground">{currentLayer.label}</h3>
                  <p className="text-xs text-muted-foreground mt-0.5">{currentLayer.fileName}</p>
                </div>
              </div>

              <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                {currentLayer.description}
              </p>

              <div>
                <h4 className="text-xs font-semibold text-foreground uppercase tracking-wider mb-4 flex items-center gap-2">
                  <Code className="w-3.5 h-3.5 text-primary" />
                  v0 Internal Process
                </h4>
                <ol className="space-y-3">
                  {currentLayer.internalProcess.map((step, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground leading-relaxed">
                      <span className={`flex-shrink-0 w-5 h-5 rounded-md ${currentLayer.accentBg} flex items-center justify-center text-[10px] font-mono font-bold ${currentLayer.accent}`}>
                        {i + 1}
                      </span>
                      {step}
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>

          {/* Right: Code example */}
          <div className="lg:sticky lg:top-20">
            <div className="rounded-xl border border-border/60 bg-card overflow-hidden">
              {/* File tab bar */}
              <div className="flex items-center gap-2 px-4 py-2.5 border-b border-border bg-secondary/60">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-destructive/40" />
                  <div className="w-2.5 h-2.5 rounded-full bg-amber/40" />
                  <div className="w-2.5 h-2.5 rounded-full bg-chart-2/40" />
                </div>
                <span className="ml-2 text-[10px] font-mono text-muted-foreground truncate">
                  {currentLayer.fileName}
                </span>
              </div>

              {/* Code block */}
              <div className="p-4 overflow-x-auto max-h-[600px] overflow-y-auto">
                <pre className="text-xs font-mono text-muted-foreground leading-relaxed whitespace-pre">
                  {currentLayer.codeExample}
                </pre>
              </div>

              {/* Footer note */}
              <div className="px-4 py-3 border-t border-border/50 bg-secondary/30">
                <p className="text-[10px] font-mono text-muted-foreground/70 flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3 text-primary/50" />
                  Auto-generated by v0 from one-line prompt
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Flow summary */}
        <div className="mt-16">
          <div className="rounded-xl border border-border/60 bg-card/50 p-6 md:p-8">
            <h3 className="text-sm font-bold text-foreground mb-4 uppercase tracking-wider flex items-center gap-2">
              <ArrowRight className="w-4 h-4 text-primary" />
              Complete Execution Order
            </h3>
            <div className="flex flex-wrap items-center gap-2 md:gap-3">
              {[
                { label: "Parse Prompt", color: "bg-amber/15 text-amber border-amber/25" },
                { label: "Plan Mode", color: "bg-chart-4/15 text-chart-4 border-chart-4/25" },
                { label: "Create Schema", color: "bg-amber/15 text-amber border-amber/25" },
                { label: "Run Migration", color: "bg-amber/15 text-amber border-amber/25" },
                { label: "Build Auth", color: "bg-destructive/15 text-destructive border-destructive/25" },
                { label: "Design UI", color: "bg-chart-5/15 text-chart-5 border-chart-5/25" },
                { label: "Scaffold Pages", color: "bg-chart-5/15 text-chart-5 border-chart-5/25" },
                { label: "Wire APIs", color: "bg-chart-2/15 text-chart-2 border-chart-2/25" },
                { label: "Components", color: "bg-chart-3/15 text-chart-3 border-chart-3/25" },
                { label: "Middleware", color: "bg-primary/15 text-primary border-primary/25" },
                { label: "Deploy", color: "bg-primary/15 text-primary border-primary/25" },
              ].map((step, i, arr) => (
                <div key={step.label} className="flex items-center gap-2 md:gap-3">
                  <span className={`text-[10px] md:text-xs font-mono font-medium px-2.5 py-1.5 rounded-md border ${step.color}`}>
                    {step.label}
                  </span>
                  {i < arr.length - 1 && (
                    <ArrowRight className="w-3 h-3 text-muted-foreground/30 hidden md:block" />
                  )}
                </div>
              ))}
            </div>
            <p className="mt-5 text-xs text-muted-foreground leading-relaxed">
              This is the exact order v0 follows internally. Database
              migrations run BEFORE any app code is written, ensuring tables
              exist when components try to query them. Auth is built before UI
              so protected routes work from the start. Components are split
              into small files so nothing exceeds 100 lines.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
