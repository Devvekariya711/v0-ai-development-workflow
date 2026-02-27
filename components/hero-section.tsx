"use client"

import { ArrowDown, Zap, Terminal } from "lucide-react"
import { useEffect, useState } from "react"

const cycleWords = [
  { text: "Idea", color: "text-amber" },
  { text: "PRD", color: "text-primary" },
  { text: "Code", color: "text-chart-2" },
  { text: "Ship", color: "text-chart-4" },
]

export function HeroSection() {
  const [visible, setVisible] = useState(false)
  const [wordIndex, setWordIndex] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)

  useEffect(() => {
    setVisible(true)
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(true)
      setTimeout(() => {
        setWordIndex((prev) => (prev + 1) % cycleWords.length)
        setIsAnimating(false)
      }, 300)
    }, 2500)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative min-h-[100dvh] flex flex-col items-center justify-center px-6 overflow-hidden">
      {/* Dot grid background */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `radial-gradient(circle, currentColor 1px, transparent 1px)`,
          backgroundSize: "32px 32px",
        }}
      />

      {/* Primary glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-primary/[0.07] blur-[150px] animate-glow-pulse pointer-events-none" />
      {/* Secondary warm glow */}
      <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] rounded-full bg-amber/[0.04] blur-[120px] pointer-events-none" />

      <div
        className={`relative z-10 max-w-4xl mx-auto text-center transition-all duration-1000 ease-out ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
        }`}
      >
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border/60 bg-card/60 backdrop-blur-sm mb-10">
          <Zap className="w-3.5 h-3.5 text-primary" />
          <span className="text-xs font-mono text-muted-foreground tracking-wide">
            The Exact Prompt Stack System
          </span>
        </div>

        {/* Main headline */}
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-bold tracking-tight text-foreground leading-[1.05]">
          <span className="block">
            From{" "}
            <span
              className={`inline-block min-w-[100px] sm:min-w-[130px] transition-all duration-300 ${
                cycleWords[wordIndex].color
              } ${isAnimating ? "opacity-0 translate-y-2" : "opacity-100 translate-y-0"}`}
            >
              {cycleWords[wordIndex].text}
            </span>
          </span>
          <span className="block text-muted-foreground/80 mt-1">
            to Live App.
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mt-8 text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed text-pretty">
          A comprehensive development strategy for building any project from
          inception to completion. Run sequentially. Do not skip steps. Do not
          merge prompts.
        </p>

        {/* CTA buttons */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href="#workflow"
            className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-semibold text-sm transition-all hover:brightness-110 active:scale-[0.98]"
          >
            View the Workflow
            <ArrowDown className="w-4 h-4 transition-transform group-hover:translate-y-0.5" />
          </a>
          <a
            href="#phases"
            className="inline-flex items-center gap-2.5 px-6 py-3 rounded-lg border border-border/70 bg-card/40 text-foreground font-semibold text-sm transition-all hover:bg-card hover:border-border"
          >
            <Terminal className="w-4 h-4 text-muted-foreground" />
            Explore All 8 Phases
          </a>
        </div>

        {/* Mini stats */}
        <div className="mt-16 grid grid-cols-3 gap-6 max-w-md mx-auto">
          {[
            { value: "8", label: "PHASES" },
            { value: "1", label: "PROMPT EACH" },
            { value: "V1", label: "MVP FOCUS" },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col items-center gap-1">
              <span className="text-2xl md:text-3xl font-bold font-mono text-foreground">
                {stat.value}
              </span>
              <span className="text-[10px] font-mono text-muted-foreground tracking-widest">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className={`absolute bottom-8 transition-all duration-1000 delay-700 ${
          visible ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="w-5 h-9 rounded-full border-2 border-muted-foreground/20 flex items-start justify-center p-1.5">
          <div className="w-1 h-1.5 rounded-full bg-primary animate-bounce" />
        </div>
      </div>
    </section>
  )
}
