"use client"

import { FileText, Server, Palette, Code, Map, RefreshCw, Plug, ShieldCheck } from "lucide-react"

const nodes = [
  { id: "idea", label: "Idea", icon: "💡", color: "text-primary" },
  { id: "prd", label: "PRD", sub: "Product Requirements", icon: null, IconComponent: FileText },
  { id: "trd", label: "TRD", sub: "Technical Requirements", icon: null, IconComponent: Server },
  { id: "design", label: "UI Design", sub: "Figma / Inspiration", icon: null, IconComponent: Palette },
  { id: "code", label: "Code", sub: "React Components", icon: null, IconComponent: Code },
  { id: "plan", label: "Implementation", sub: "Roadmap & Scan", icon: null, IconComponent: Map },
  { id: "refactor", label: "Refactor", sub: "Clean Before Wiring", icon: null, IconComponent: RefreshCw },
  { id: "backend", label: "Backend Wiring", sub: "API + Services", icon: null, IconComponent: Plug },
  { id: "deploy", label: "Deploy", sub: "Stability Check", icon: null, IconComponent: ShieldCheck },
]

export function WorkflowDiagram() {
  return (
    <section id="workflow" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-sm font-mono text-primary tracking-wider uppercase mb-3">Visual Pipeline</p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground text-balance">
            The Complete Workflow
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
            From the handwritten napkin sketch to a production-ready deployment. 
            Each node represents a critical phase powered by AI-assisted prompts.
          </p>
        </div>

        {/* Workflow pipeline */}
        <div className="relative">
          {/* Connecting line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/60 via-primary/30 to-primary/60 md:-translate-x-px" />

          <div className="space-y-8 md:space-y-6">
            {nodes.map((node, index) => (
              <div
                key={node.id}
                className={`relative flex items-center gap-6 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Content card */}
                <div className={`flex-1 ml-20 md:ml-0 ${index % 2 === 0 ? "md:text-right md:pr-12" : "md:text-left md:pl-12"}`}>
                  <div className="inline-block rounded-lg border border-border bg-card p-4 md:p-5 transition-colors hover:border-primary/40 hover:bg-secondary/50">
                    <div className={`flex items-center gap-3 ${index % 2 === 0 ? "md:flex-row-reverse" : ""}`}>
                      {node.icon ? (
                        <span className="text-2xl" role="img" aria-label={node.label}>{node.icon}</span>
                      ) : node.IconComponent ? (
                        <node.IconComponent className="w-5 h-5 text-primary flex-shrink-0" />
                      ) : null}
                      <div>
                        <h3 className="font-bold text-foreground">{node.label}</h3>
                        {node.sub && (
                          <p className="text-sm text-muted-foreground">{node.sub}</p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Center dot */}
                <div className="absolute left-8 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-background border-2 border-primary z-10 flex items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                </div>

                {/* Spacer for alternating layout */}
                <div className="hidden md:block flex-1" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
