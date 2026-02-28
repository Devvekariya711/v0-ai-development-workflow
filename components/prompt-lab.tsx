"use client"

import { useState, useCallback } from "react"
import {
  Terminal,
  Sparkles,
  ArrowRight,
  Database,
  Shield,
  Layout,
  Server,
  Layers,
  Rocket,
  Users,
  Package,
  CreditCard,
  MessageSquare,
  FileText,
  Search,
  Wand2,
} from "lucide-react"

interface ParsedEntity {
  name: string
  icon: React.ElementType
  fields: string[]
}

interface ParsedResult {
  entities: ParsedEntity[]
  roles: string[]
  features: string[]
  pages: string[]
  apiRoutes: string[]
  milestones: string[]
  complexity: "SIMPLE" | "MODERATE" | "COMPLEX"
}

const entityKeywords: Record<string, { icon: React.ElementType; fields: string[] }> = {
  user: { icon: Users, fields: ["id UUID PK", "email UNIQUE", "password_hash", "role", "created_at"] },
  users: { icon: Users, fields: ["id UUID PK", "email UNIQUE", "password_hash", "role", "created_at"] },
  product: { icon: Package, fields: ["id UUID PK", "name", "description", "price NUMERIC", "status", "created_at"] },
  products: { icon: Package, fields: ["id UUID PK", "name", "description", "price NUMERIC", "status", "created_at"] },
  order: { icon: CreditCard, fields: ["id UUID PK", "user_id FK", "total NUMERIC", "status", "created_at"] },
  orders: { icon: CreditCard, fields: ["id UUID PK", "user_id FK", "total NUMERIC", "status", "created_at"] },
  payment: { icon: CreditCard, fields: ["id UUID PK", "order_id FK", "amount NUMERIC", "method", "paid_at"] },
  payments: { icon: CreditCard, fields: ["id UUID PK", "order_id FK", "amount NUMERIC", "method", "paid_at"] },
  property: { icon: Layout, fields: ["id UUID PK", "owner_id FK", "title", "address", "rent NUMERIC", "status"] },
  properties: { icon: Layout, fields: ["id UUID PK", "owner_id FK", "title", "address", "rent NUMERIC", "status"] },
  post: { icon: FileText, fields: ["id UUID PK", "author_id FK", "title", "content TEXT", "published_at"] },
  posts: { icon: FileText, fields: ["id UUID PK", "author_id FK", "title", "content TEXT", "published_at"] },
  comment: { icon: MessageSquare, fields: ["id UUID PK", "post_id FK", "user_id FK", "body TEXT", "created_at"] },
  comments: { icon: MessageSquare, fields: ["id UUID PK", "post_id FK", "user_id FK", "body TEXT", "created_at"] },
  task: { icon: Layers, fields: ["id UUID PK", "assignee_id FK", "title", "status", "priority", "due_date"] },
  tasks: { icon: Layers, fields: ["id UUID PK", "assignee_id FK", "title", "status", "priority", "due_date"] },
  message: { icon: MessageSquare, fields: ["id UUID PK", "sender_id FK", "receiver_id FK", "body TEXT", "sent_at"] },
  messages: { icon: MessageSquare, fields: ["id UUID PK", "sender_id FK", "receiver_id FK", "body TEXT", "sent_at"] },
  booking: { icon: CreditCard, fields: ["id UUID PK", "user_id FK", "resource_id FK", "start_date", "end_date", "status"] },
  bookings: { icon: CreditCard, fields: ["id UUID PK", "user_id FK", "resource_id FK", "start_date", "end_date", "status"] },
  tenant: { icon: Users, fields: ["id UUID PK", "user_id FK", "lease_id FK", "move_in_date", "status"] },
  tenants: { icon: Users, fields: ["id UUID PK", "user_id FK", "lease_id FK", "move_in_date", "status"] },
  lease: { icon: FileText, fields: ["id UUID PK", "property_id FK", "tenant_id FK", "start_date", "end_date", "rent NUMERIC"] },
  leases: { icon: FileText, fields: ["id UUID PK", "property_id FK", "tenant_id FK", "start_date", "end_date", "rent NUMERIC"] },
  invoice: { icon: CreditCard, fields: ["id UUID PK", "order_id FK", "amount NUMERIC", "due_date", "status"] },
  invoices: { icon: CreditCard, fields: ["id UUID PK", "order_id FK", "amount NUMERIC", "due_date", "status"] },
  category: { icon: Layers, fields: ["id UUID PK", "name", "slug UNIQUE", "parent_id FK"] },
  categories: { icon: Layers, fields: ["id UUID PK", "name", "slug UNIQUE", "parent_id FK"] },
  review: { icon: MessageSquare, fields: ["id UUID PK", "user_id FK", "product_id FK", "rating INT", "body TEXT"] },
  reviews: { icon: MessageSquare, fields: ["id UUID PK", "user_id FK", "product_id FK", "rating INT", "body TEXT"] },
  project: { icon: Layers, fields: ["id UUID PK", "owner_id FK", "name", "description", "status", "created_at"] },
  projects: { icon: Layers, fields: ["id UUID PK", "owner_id FK", "name", "description", "status", "created_at"] },
  item: { icon: Package, fields: ["id UUID PK", "name", "description", "quantity INT", "price NUMERIC"] },
  items: { icon: Package, fields: ["id UUID PK", "name", "description", "quantity INT", "price NUMERIC"] },
  customer: { icon: Users, fields: ["id UUID PK", "email UNIQUE", "name", "phone", "created_at"] },
  customers: { icon: Users, fields: ["id UUID PK", "email UNIQUE", "name", "phone", "created_at"] },
  article: { icon: FileText, fields: ["id UUID PK", "author_id FK", "title", "body TEXT", "slug UNIQUE", "published_at"] },
  articles: { icon: FileText, fields: ["id UUID PK", "author_id FK", "title", "body TEXT", "slug UNIQUE", "published_at"] },
  notification: { icon: MessageSquare, fields: ["id UUID PK", "user_id FK", "type", "message TEXT", "read BOOLEAN", "created_at"] },
  notifications: { icon: MessageSquare, fields: ["id UUID PK", "user_id FK", "type", "message TEXT", "read BOOLEAN", "created_at"] },
}

const roleKeywords = [
  "admin", "user", "manager", "tenant", "landlord", "owner", "customer",
  "seller", "buyer", "author", "editor", "moderator", "agent", "member",
  "instructor", "student", "doctor", "patient", "driver", "rider",
]

const featureKeywords: Record<string, string> = {
  dashboard: "Dashboard",
  analytics: "Analytics",
  chat: "Real-time Chat",
  messaging: "Messaging",
  notification: "Notifications",
  payment: "Payments",
  checkout: "Checkout",
  search: "Search",
  filter: "Filtering",
  sort: "Sorting",
  auth: "Authentication",
  login: "Login/Signup",
  profile: "User Profiles",
  settings: "Settings",
  upload: "File Upload",
  report: "Reporting",
  export: "Data Export",
  invite: "Invitations",
  portal: "User Portal",
  management: "Management UI",
  tracking: "Tracking",
  scheduling: "Scheduling",
  booking: "Booking System",
  review: "Reviews/Ratings",
  blog: "Blog",
  cms: "Content Management",
  listing: "Listings",
  map: "Map View",
  calendar: "Calendar",
  kanban: "Kanban Board",
}

function parsePrompt(prompt: string): ParsedResult | null {
  if (!prompt.trim() || prompt.trim().length < 10) return null

  const lower = prompt.toLowerCase()
  const words = lower.split(/[\s,.\-_/]+/)

  // Extract entities
  const entities: ParsedEntity[] = []
  const seenEntities = new Set<string>()
  for (const word of words) {
    const singular = word.endsWith("s") ? word.slice(0, -1) : word
    const match = entityKeywords[word] || entityKeywords[singular]
    const key = singular
    if (match && !seenEntities.has(key)) {
      seenEntities.add(key)
      entities.push({ name: key.charAt(0).toUpperCase() + key.slice(1), icon: match.icon, fields: match.fields })
    }
  }

  // Always include users if auth-related keywords are present
  if (!seenEntities.has("user") && (lower.includes("auth") || lower.includes("login") || lower.includes("signup") || lower.includes("account"))) {
    const u = entityKeywords["user"]
    entities.unshift({ name: "User", icon: u.icon, fields: u.fields })
  }

  // If no entities found, create generic ones
  if (entities.length === 0) {
    entities.push({ name: "User", icon: Users, fields: ["id UUID PK", "email UNIQUE", "password_hash", "role", "created_at"] })
    entities.push({ name: "Item", icon: Package, fields: ["id UUID PK", "owner_id FK", "name", "description", "status", "created_at"] })
  }

  // Extract roles
  const roles = roleKeywords.filter((r) => lower.includes(r))
  if (roles.length === 0) roles.push("user", "admin")

  // Extract features
  const features: string[] = []
  for (const [keyword, label] of Object.entries(featureKeywords)) {
    if (lower.includes(keyword) && !features.includes(label)) {
      features.push(label)
    }
  }
  if (features.length === 0) features.push("Dashboard", "Management UI", "Authentication")

  // Generate pages
  const pages = ["/ (Landing)", "/login", "/signup", "/dashboard"]
  entities.forEach((e) => {
    pages.push(`/${e.name.toLowerCase()}s`)
    pages.push(`/${e.name.toLowerCase()}s/[id]`)
  })

  // Generate API routes
  const apiRoutes: string[] = ["/api/auth/login", "/api/auth/signup", "/api/auth/logout"]
  entities.filter((e) => e.name !== "User").forEach((e) => {
    apiRoutes.push(`/api/${e.name.toLowerCase()}s (GET, POST)`)
    apiRoutes.push(`/api/${e.name.toLowerCase()}s/[id] (GET, PATCH, DELETE)`)
  })

  // Generate milestones
  const milestones = [
    "Setup database and create schema",
    "Build authentication system",
    `Create ${entities.length > 1 ? entities.slice(0, 2).map((e) => e.name).join(" & ") : entities[0].name} management UI`,
    "Wire API routes and backend data fetching",
  ]
  if (features.length > 3) milestones.push(`Add ${features.slice(2, 4).join(" & ")}`)

  // Complexity
  const complexity: "SIMPLE" | "MODERATE" | "COMPLEX" =
    entities.length > 4 || features.length > 5 ? "COMPLEX" : entities.length > 2 || features.length > 3 ? "MODERATE" : "SIMPLE"

  return { entities, roles, features, pages, apiRoutes, milestones, complexity }
}

const examplePrompts = [
  "Build a blog platform with user accounts and comments",
  "Build a rental property management app with landlord dashboard",
  "Create an e-commerce store with products, orders, and payments",
  "Build a project management tool with tasks and team collaboration",
  "Create a restaurant booking system with reviews",
]

export function PromptLab() {
  const [prompt, setPrompt] = useState("")
  const [result, setResult] = useState<ParsedResult | null>(null)
  const [activeTab, setActiveTab] = useState<"schema" | "api" | "pages" | "plan">("schema")

  const handleAnalyze = useCallback(() => {
    const parsed = parsePrompt(prompt)
    setResult(parsed)
    setActiveTab("schema")
  }, [prompt])

  const handleExample = useCallback((example: string) => {
    setPrompt(example)
    const parsed = parsePrompt(example)
    setResult(parsed)
    setActiveTab("schema")
  }, [])

  return (
    <section id="prompt-lab" className="py-20 md:py-28 px-6 border-t border-border/40">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-xs font-mono text-primary tracking-widest uppercase mb-3">
            Interactive
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground text-balance">
            Try It Yourself
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
            Type any one-line prompt below and see how v0 would internally
            decompose it into data schema, API routes, pages, and an
            implementation plan. This is the exact parsing logic.
          </p>
        </div>

        {/* Prompt input */}
        <div className="max-w-3xl mx-auto mb-6">
          <div className="rounded-xl border border-border/60 bg-card overflow-hidden">
            <div className="flex items-center gap-2 px-4 py-2.5 border-b border-border bg-secondary/40">
              <Terminal className="w-3.5 h-3.5 text-primary" />
              <span className="text-[10px] font-mono text-muted-foreground tracking-wider">
                prompt input
              </span>
            </div>
            <div className="p-4">
              <div className="flex items-center gap-3">
                <span className="text-primary font-mono text-sm flex-shrink-0">{'>'}</span>
                <input
                  type="text"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleAnalyze()
                  }}
                  placeholder="Build me a rental property management app with..."
                  className="flex-1 bg-transparent text-foreground font-mono text-sm placeholder:text-muted-foreground/40 outline-none"
                />
                <button
                  onClick={handleAnalyze}
                  disabled={!prompt.trim() || prompt.trim().length < 10}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground font-semibold text-xs transition-all hover:brightness-110 active:scale-[0.98] disabled:opacity-30 disabled:pointer-events-none"
                >
                  <Wand2 className="w-3.5 h-3.5" />
                  Analyze
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Example prompts */}
        <div className="max-w-3xl mx-auto mb-12">
          <p className="text-[10px] font-mono text-muted-foreground/60 tracking-wider uppercase mb-2.5">
            Try an Example
          </p>
          <div className="flex flex-wrap gap-2">
            {examplePrompts.map((example) => (
              <button
                key={example}
                onClick={() => handleExample(example)}
                className="text-xs px-3 py-1.5 rounded-lg border border-border/60 bg-card/40 text-muted-foreground hover:text-foreground hover:border-border hover:bg-card/70 transition-all truncate max-w-[280px]"
              >
                {example}
              </button>
            ))}
          </div>
        </div>

        {/* Results */}
        {result && (
          <div className="max-w-5xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Stats bar */}
            <div className="flex flex-wrap gap-3 mb-6 justify-center">
              {[
                { label: "Entities", value: result.entities.length, color: "text-primary bg-primary/10 border-primary/25" },
                { label: "Roles", value: result.roles.length, color: "text-chart-5 bg-chart-5/10 border-chart-5/25" },
                { label: "Features", value: result.features.length, color: "text-chart-2 bg-chart-2/10 border-chart-2/25" },
                { label: "API Routes", value: result.apiRoutes.length, color: "text-chart-4 bg-chart-4/10 border-chart-4/25" },
                { label: "Complexity", value: result.complexity, color: result.complexity === "COMPLEX" ? "text-destructive bg-destructive/10 border-destructive/25" : result.complexity === "MODERATE" ? "text-amber bg-amber/10 border-amber/25" : "text-chart-2 bg-chart-2/10 border-chart-2/25" },
              ].map((stat) => (
                <div key={stat.label} className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-mono ${stat.color}`}>
                  <span className="opacity-60">{stat.label}:</span>
                  <span className="font-bold">{stat.value}</span>
                </div>
              ))}
            </div>

            {/* Tabs */}
            <div className="flex gap-2 mb-6 justify-center">
              {([
                { id: "schema" as const, label: "Data Schema", icon: Database },
                { id: "api" as const, label: "API Routes", icon: Server },
                { id: "pages" as const, label: "Pages", icon: Layout },
                { id: "plan" as const, label: "Milestones", icon: Sparkles },
              ]).map((tab) => {
                const Icon = tab.icon
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-medium transition-all duration-200 border ${
                      activeTab === tab.id
                        ? "bg-primary/10 border-primary/25 text-primary shadow-md"
                        : "border-border/60 bg-card/40 text-muted-foreground hover:text-foreground hover:border-border"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {tab.label}
                  </button>
                )
              })}
            </div>

            {/* Tab content */}
            <div className="rounded-xl border border-border/60 bg-card overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-2.5 border-b border-border bg-secondary/40">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-destructive/40" />
                  <div className="w-2.5 h-2.5 rounded-full bg-amber/40" />
                  <div className="w-2.5 h-2.5 rounded-full bg-chart-2/40" />
                </div>
                <span className="ml-2 text-[10px] font-mono text-muted-foreground tracking-wider">
                  {activeTab === "schema" ? "generated-schema.sql" : activeTab === "api" ? "api-routes.ts" : activeTab === "pages" ? "app-router-structure" : "implementation-plan"}
                </span>
              </div>

              <div className="p-5 md:p-6 font-mono text-xs space-y-1 leading-relaxed max-h-[500px] overflow-y-auto">
                {activeTab === "schema" && (
                  <>
                    <p className="text-muted-foreground/50">{"-- Auto-generated from prompt analysis"}</p>
                    <p className="text-muted-foreground/50">{"-- Tables: " + result.entities.map((e) => e.name.toLowerCase() + "s").join(", ")}</p>
                    <p className="text-muted-foreground/50">{""}</p>
                    {result.entities.map((entity, ei) => (
                      <div key={ei} className="mb-4">
                        <p className="text-primary">CREATE TABLE {entity.name.toLowerCase()}s {"("}</p>
                        {entity.fields.map((f, fi) => (
                          <p key={fi} className="text-foreground/80 pl-4">
                            {f}{fi < entity.fields.length - 1 ? "," : ""}
                          </p>
                        ))}
                        <p className="text-primary">{");"}</p>
                        <p className="text-muted-foreground/50">{""}</p>
                      </div>
                    ))}
                    <p className="text-muted-foreground/50">{"-- Indexes"}</p>
                    {result.entities.filter((e) => e.fields.some((f) => f.includes("FK"))).map((entity, ei) => (
                      <p key={ei} className="text-chart-2/80">
                        CREATE INDEX idx_{entity.name.toLowerCase()}_ref ON {entity.name.toLowerCase()}s({entity.fields.find((f) => f.includes("FK"))?.split(" ")[0]});
                      </p>
                    ))}
                  </>
                )}

                {activeTab === "api" && (
                  <>
                    <p className="text-muted-foreground/50">{"// Auto-generated API route structure"}</p>
                    <p className="text-muted-foreground/50">{""}</p>
                    {result.apiRoutes.map((route, i) => (
                      <p key={i} className={route.startsWith("/api/auth") ? "text-destructive/80" : "text-chart-2/80"}>
                        {route}
                      </p>
                    ))}
                    <p className="text-muted-foreground/50">{""}</p>
                    <p className="text-muted-foreground/50">{"// All routes include:"}</p>
                    <p className="text-amber/80">{"//   - zod input validation"}</p>
                    <p className="text-amber/80">{"//   - auth session verification"}</p>
                    <p className="text-amber/80">{"//   - parameterized SQL ($1, $2)"}</p>
                    <p className="text-amber/80">{"//   - { data, error } response shape"}</p>
                  </>
                )}

                {activeTab === "pages" && (
                  <>
                    <p className="text-muted-foreground/50">{"// Next.js App Router structure"}</p>
                    <p className="text-muted-foreground/50">{""}</p>
                    {result.pages.map((page, i) => (
                      <p key={i} className="text-foreground/80">
                        <span className="text-chart-3/80">app</span>{page.replace(/\//g, "/")}/page.tsx
                        {page.includes("dashboard") && <span className="text-muted-foreground/50"> {"// RSC with parallel queries"}</span>}
                        {page.includes("[id]") && <span className="text-muted-foreground/50"> {"// Dynamic route"}</span>}
                        {page === "/login" && <span className="text-muted-foreground/50"> {"// Client component (form)"}</span>}
                      </p>
                    ))}
                    <p className="text-muted-foreground/50">{""}</p>
                    <p className="text-muted-foreground/50">{"// Each page also gets:"}</p>
                    <p className="text-amber/80">{"//   loading.tsx (skeleton)"}</p>
                    <p className="text-amber/80">{"//   error.tsx (boundary)"}</p>
                  </>
                )}

                {activeTab === "plan" && (
                  <>
                    <p className="text-muted-foreground/50">{"// TodoManager implementation plan"}</p>
                    <p className="text-muted-foreground/50">{""}</p>
                    <p className="text-primary">{"TodoManager.set_tasks(["}</p>
                    {result.milestones.map((m, i) => (
                      <p key={i} className="text-foreground/80 pl-4">
                        {'"'}{m}{'"'}{i < result.milestones.length - 1 ? "," : ""}
                      </p>
                    ))}
                    <p className="text-primary">{"])"}</p>
                    <p className="text-muted-foreground/50">{""}</p>
                    <p className="text-muted-foreground/50">{"// Execution order:"}</p>
                    {result.milestones.map((m, i) => (
                      <p key={i} className="text-chart-2/80">
                        {"// "}{String(i + 1).padStart(2, "0")}. {m}
                      </p>
                    ))}
                    <p className="text-muted-foreground/50">{""}</p>
                    <p className="text-amber/80">{"// Each milestone completes fully before the next begins."}</p>
                    <p className="text-amber/80">{"// Roles detected: " + result.roles.join(", ")}</p>
                    <p className="text-amber/80">{"// Features: " + result.features.join(", ")}</p>
                  </>
                )}
              </div>

              <div className="px-4 py-3 border-t border-border/50 bg-secondary/30">
                <p className="text-[10px] font-mono text-muted-foreground/70 flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3 text-primary/50" />
                  Parsed from your one-line prompt in real time
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
