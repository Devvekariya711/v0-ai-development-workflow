import {
  Lightbulb,
  GitBranch,
  Shield,
  Repeat,
  Brain,
  FileText,
} from "lucide-react"

const principles = [
  {
    icon: Lightbulb,
    title: "One Prompt at a Time",
    description:
      "Never merge prompts. Run one, refine the output, confirm clarity. Then proceed to the next step. Sequential thinking produces better results than parallel chaos.",
  },
  {
    icon: Brain,
    title: "AI Amplifies Structure",
    description:
      "If your PRD is weak, your TRD will be confused. If your TRD is weak, your backend will suffer. If your structure is weak, AI will amplify the chaos.",
  },
  {
    icon: FileText,
    title: "Documents as Source of Truth",
    description:
      "Convert every AI output into a markdown file. These become your source-of-truth context for all AI sessions, ensuring consistency across the entire project.",
  },
  {
    icon: GitBranch,
    title: "Version Control Everything",
    description:
      "Use Git branches for parallel workstreams. Document decisions in markdown for team alignment. Treat your codebase like a living, versioned document.",
  },
  {
    icon: Shield,
    title: "Security from Day One",
    description:
      "Password hashing, input validation, parameterized queries, and Row Level Security are not optional add-ons. Bake them in from the very first line of code.",
  },
  {
    icon: Repeat,
    title: "Iterate, Don't Restart",
    description:
      "Revisit your TRD before writing backend. Refine components before wiring. Polish before shipping. Small, controlled iterations beat big rewrites.",
  },
]

export function PrinciplesSection() {
  return (
    <section className="py-20 md:py-28 px-6 border-t border-border/40">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-xs font-mono text-primary tracking-widest uppercase mb-3">
            Philosophy
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground text-balance">
            Core Principles
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
            These principles govern every decision throughout the development
            lifecycle. Internalize them before you write a single line of code.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {principles.map((principle) => {
            const Icon = principle.icon
            return (
              <div
                key={principle.title}
                className="group rounded-xl border border-border/60 bg-card/50 p-6 transition-all duration-300 hover:border-primary/25 hover:bg-card/80"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/8 border border-primary/15 flex items-center justify-center mb-4 transition-colors group-hover:bg-primary/12">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-bold text-foreground mb-2 text-sm">
                  {principle.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {principle.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
