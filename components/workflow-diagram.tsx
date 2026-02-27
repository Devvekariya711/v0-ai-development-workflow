"use client"

import { useState } from "react"
import {
  Lightbulb,
  FileText,
  Server,
  Palette,
  Code,
  Map,
  RefreshCw,
  Plug,
  ShieldCheck,
} from "lucide-react"

const nodes = [
  {
    id: "idea",
    label: "Idea",
    sub: "Raw concept or spark",
    IconComponent: Lightbulb,
    accent: "text-amber",
    accentBg: "bg-amber/10",
    accentBorder: "border-amber/20",
  },
  {
    id: "prd",
    label: "PRD",
    sub: "Product Requirements",
    IconComponent: FileText,
    accent: "text-primary",
    accentBg: "bg-primary/10",
    accentBorder: "border-primary/20",
  },
  {
    id: "trd",
    label: "TRD",
    sub: "Technical Requirements",
    IconComponent: Server,
    accent: "text-chart-2",
    accentBg: "bg-chart-2/10",
    accentBorder: "border-chart-2/20",
  },
  {
    id: "design",
    label: "UI Design",
    sub: "Figma / Inspiration",
    IconComponent: Palette,
    accent: "text-chart-5",
    accentBg: "bg-chart-5/10",
    accentBorder: "border-chart-5/20",
  },
  {
    id: "code",
    label: "React Code",
    sub: "Component Generation",
    IconComponent: Code,
    accent: "text-chart-3",
    accentBg: "bg-chart-3/10",
    accentBorder: "border-chart-3/20",
  },
  {
    id: "plan",
    label: "Impl. Plan",
    sub: "Roadmap & Scan",
    IconComponent: Map,
    accent: "text-chart-4",
    accentBg: "bg-chart-4/10",
    accentBorder: "border-chart-4/20",
  },
  {
    id: "refactor",
    label: "Refactor",
    sub: "Clean Before Wiring",
    IconComponent: RefreshCw,
    accent: "text-destructive",
    accentBg: "bg-destructive/10",
    accentBorder: "border-destructive/20",
  },
  {
    id: "backend",
    label: "Backend Wiring",
    sub: "API + Services",
    IconComponent: Plug,
    accent: "text-primary",
    accentBg: "bg-primary/10",
    accentBorder: "border-primary/20",
  },
  {
    id: "deploy",
    label: "Deploy",
    sub: "Stability Check & Launch",
    IconComponent: ShieldCheck,
    accent: "text-chart-2",
    accentBg: "bg-chart-2/10",
    accentBorder: "border-chart-2/20",
  },
]

export function WorkflowDiagram() {
  const [hoveredNode, setHoveredNode] = useState<string | null>(null)

  return (
    <section id="workflow" className="py-20 md:py-28 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-xs font-mono text-primary tracking-widest uppercase mb-3">
            Visual Pipeline
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground text-balance">
            The Complete Workflow
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
            From the handwritten napkin sketch to a production-ready deployment.
            Each node represents a critical phase powered by AI-assisted prompts.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px md:-translate-x-px">
            <div className="w-full h-full bg-gradient-to-b from-primary/50 via-border to-chart-2/50" />
          </div>

          <div className="space-y-6 md:space-y-4">
            {nodes.map((node, index) => {
              const isEven = index % 2 === 0
              const isHovered = hoveredNode === node.id
              return (
                <div
                  key={node.id}
                  className={`relative flex items-center gap-6 ${
                    isEven ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                  onMouseEnter={() => setHoveredNode(node.id)}
                  onMouseLeave={() => setHoveredNode(null)}
                >
                  {/* Card */}
                  <div
                    className={`flex-1 ml-16 md:ml-0 ${
                      isEven ? "md:text-right md:pr-12" : "md:text-left md:pl-12"
                    }`}
                  >
                    <div
                      className={`inline-block rounded-xl border p-4 md:p-5 transition-all duration-300 ${
                        isHovered
                          ? `${node.accentBorder} ${node.accentBg} shadow-lg shadow-background/50 scale-[1.02]`
                          : "border-border bg-card hover:border-border/80"
                      }`}
                    >
                      <div
                        className={`flex items-center gap-3 ${
                          isEven ? "md:flex-row-reverse" : ""
                        }`}
                      >
                        <div
                          className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors ${
                            isHovered ? node.accentBg : "bg-secondary"
                          }`}
                        >
                          <node.IconComponent
                            className={`w-4 h-4 transition-colors ${
                              isHovered ? node.accent : "text-muted-foreground"
                            }`}
                          />
                        </div>
                        <div>
                          <h3 className="font-bold text-foreground text-sm">
                            {node.label}
                          </h3>
                          <p className="text-xs text-muted-foreground">
                            {node.sub}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Center node */}
                  <div
                    className={`absolute left-6 md:left-1/2 -translate-x-1/2 z-10 transition-all duration-300 ${
                      isHovered ? "scale-125" : ""
                    }`}
                  >
                    <div
                      className={`w-3.5 h-3.5 rounded-full border-2 transition-colors ${
                        isHovered
                          ? `${node.accentBorder} ${node.accentBg}`
                          : "border-primary bg-background"
                      }`}
                    >
                      <div
                        className={`w-full h-full rounded-full transition-colors ${
                          isHovered ? node.accentBg : "bg-primary/30"
                        }`}
                      />
                    </div>
                  </div>

                  {/* Spacer */}
                  <div className="hidden md:block flex-1" />
                </div>
              )
            })}
          </div>
        </div>

        {/* Source attribution */}
        <div className="mt-16 flex items-center justify-center">
          <div className="inline-flex items-center gap-3 px-4 py-2.5 rounded-lg border border-border/60 bg-card/40">
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot_20260228_010139_Instagram-2F0XeudjhQ9x4cSeYiNOGmbUQlTAiz.jpg"
              alt="Workflow diagram from @namansoni.ai showing the idea to live app development pipeline"
              className="w-10 h-10 rounded-md object-cover"
            />
            <div className="flex flex-col">
              <span className="text-xs font-semibold text-foreground">
                Inspired by @namansoni.ai
              </span>
              <span className="text-[10px] text-muted-foreground">
                Original handwritten workflow diagram
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
