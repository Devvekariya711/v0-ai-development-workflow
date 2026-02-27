"use client"

import { useState } from "react"
import {
  MessageSquare,
  Terminal,
  Wand2,
  CheckCircle2,
  Sparkles,
  ArrowRight,
} from "lucide-react"

const steps = [
  {
    number: "01",
    icon: MessageSquare,
    title: "One-Line Prompt",
    description:
      "You provide a single sentence describing your idea. No technical details needed. v0 takes it from there.",
    example: '"Build me a waitlist app with an admin dashboard"',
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
