import {
  Scale,
  Gauge,
  Users,
  AlertTriangle,
  RefreshCw,
  Target,
} from "lucide-react"

const considerations = [
  {
    icon: Scale,
    title: "Scalability",
    points: [
      "Design database schemas for growth from day one",
      "Use connection pooling and serverless-friendly patterns",
      "Implement caching layers (Redis, edge caching) early",
      "Choose horizontally scalable architectures over monoliths",
    ],
  },
  {
    icon: Gauge,
    title: "Performance",
    points: [
      "Server-side render critical paths, stream non-critical content",
      "Optimize images, lazy-load below-the-fold content",
      "Use database indexes and query optimization",
      "Implement cache directives for static content",
    ],
  },
  {
    icon: Users,
    title: "User Experience",
    points: [
      "Mobile-first design, enhance for larger screens",
      "Loading states, skeleton UIs, and optimistic updates",
      "Accessible by default — ARIA roles, semantic HTML, keyboard nav",
      "Progressive disclosure — show complexity only when needed",
    ],
  },
  {
    icon: AlertTriangle,
    title: "Handling Challenges",
    points: [
      "Scope creep: Always refer back to the original PRD",
      "Technical debt: Schedule refactor phases (Step 6) regularly",
      "Integration failures: Build retry logic and circuit breakers",
      "Changing requirements: Treat PRD/TRD as living documents",
    ],
  },
  {
    icon: RefreshCw,
    title: "Adapting to Change",
    points: [
      "Feature flags for gradual rollouts and A/B testing",
      "Modular architecture — swap components without cascading failures",
      "Continuous deployment with rollback capabilities",
      "Regular retrospectives to refine the process itself",
    ],
  },
  {
    icon: Target,
    title: "Project Management",
    points: [
      "Break work into milestone-level tasks, not micro-steps",
      "UI before backend — scaffold pages first, then add data",
      "Use Git branches for parallel workstreams",
      "Document decisions in markdown for team alignment",
    ],
  },
]

export function ConsiderationsGrid() {
  return (
    <section className="py-20 md:py-28 px-6 border-t border-border/40 bg-card/20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-xs font-mono text-primary tracking-widest uppercase mb-3">
            Beyond the Code
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground text-balance">
            Key Considerations
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
            Scalability, performance, UX, and adaptability are not afterthoughts.
            They are embedded into every phase of this workflow.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {considerations.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.title}
                className="rounded-xl border border-border/60 bg-card/50 p-6 transition-all duration-300 hover:border-primary/25 hover:bg-card/80"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-9 h-9 rounded-lg bg-primary/8 border border-primary/15 flex items-center justify-center">
                    <Icon className="w-4 h-4 text-primary" />
                  </div>
                  <h3 className="font-bold text-foreground text-sm">
                    {item.title}
                  </h3>
                </div>
                <ul className="space-y-2.5">
                  {item.points.map((point, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-sm text-muted-foreground leading-relaxed"
                    >
                      <span className="mt-2 w-1 h-1 rounded-full bg-primary/60 flex-shrink-0" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
