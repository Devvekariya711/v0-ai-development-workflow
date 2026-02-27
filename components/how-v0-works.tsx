"use client"

import { useState } from "react"
import { MessageSquare, Terminal, Wand2, CheckCircle2 } from "lucide-react"

const steps = [
  {
    number: "01",
    icon: MessageSquare,
    title: "One-Line Prompt",
    description: "You give me a single sentence describing your idea. That's it. No technical details needed.",
    example: "\"Build me a waitlist app with an admin dashboard\"",
  },
  {
    number: "02",
    icon: Wand2,
    title: "I Enter Plan Mode",
    description: "I explore the codebase, check integrations, design the architecture, and present a comprehensive plan for your approval.",
    example: "Identify database needs, design UI, plan API routes, choose auth strategy.",
  },
  {
    number: "03",
    icon: Terminal,
    title: "Sequential Execution",
    description: "I build phase by phase — database migrations first, then UI components, then backend wiring, then polish. Each step feeds the next.",
    example: "Create tables → Build forms → Wire APIs → Add auth → Deploy.",
  },
  {
    number: "04",
    icon: CheckCircle2,
    title: "Live App Ready",
    description: "The result is a production-ready application with proper backend storage, security, and real integrations — not a prototype.",
    example: "Database-backed, authenticated, deployed on Vercel in minutes.",
  },
]

export function HowV0Works() {
  const [activeStep, setActiveStep] = useState(0)

  return (
    <section className="py-24 px-6 border-t border-border">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-sm font-mono text-primary tracking-wider uppercase mb-3">How It Works in v0</p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground text-balance">
            From One Prompt to Production
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
            You provide the idea. I handle the PRD, TRD, design, code, and deployment — all within a single conversation. 
            Here is exactly how I make a project from one line of prompt.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: Step list */}
          <div className="space-y-3">
            {steps.map((step, index) => {
              const Icon = step.icon
              return (
                <button
                  key={step.number}
                  onClick={() => setActiveStep(index)}
                  className={`w-full text-left rounded-xl border p-5 transition-all ${
                    activeStep === index
                      ? "border-primary/50 bg-primary/5"
                      : "border-border bg-card hover:border-primary/20"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                      activeStep === index
                        ? "bg-primary/20 border border-primary/30"
                        : "bg-secondary border border-border"
                    }`}>
                      <Icon className={`w-5 h-5 ${activeStep === index ? "text-primary" : "text-muted-foreground"}`} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-mono text-primary">{step.number}</span>
                        <h3 className="font-bold text-foreground">{step.title}</h3>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
                    </div>
                  </div>
                </button>
              )
            })}
          </div>

          {/* Right: Active step detail */}
          <div className="lg:sticky lg:top-8">
            <div className="rounded-xl border border-primary/30 bg-card overflow-hidden">
              {/* Terminal header */}
              <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-secondary/50">
                <div className="w-3 h-3 rounded-full bg-destructive/50" />
                <div className="w-3 h-3 rounded-full bg-chart-4/50" />
                <div className="w-3 h-3 rounded-full bg-primary/50" />
                <span className="ml-2 text-xs font-mono text-muted-foreground">v0 workflow</span>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-3xl font-bold font-mono text-primary">{steps[activeStep].number}</span>
                  <h3 className="text-xl font-bold text-foreground">{steps[activeStep].title}</h3>
                </div>

                <p className="text-muted-foreground leading-relaxed mb-6">
                  {steps[activeStep].description}
                </p>

                <div className="rounded-lg bg-secondary/70 border border-border p-4">
                  <p className="text-xs font-mono text-primary mb-2">Example:</p>
                  <p className="text-sm font-mono text-foreground leading-relaxed">
                    {steps[activeStep].example}
                  </p>
                </div>

                {/* Progress bar */}
                <div className="mt-6 flex gap-2">
                  {steps.map((_, i) => (
                    <div
                      key={i}
                      className={`h-1 flex-1 rounded-full transition-colors ${
                        i <= activeStep ? "bg-primary" : "bg-border"
                      }`}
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
