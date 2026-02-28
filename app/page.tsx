import { HeroSection } from "@/components/hero-section"
import { WorkflowDiagram } from "@/components/workflow-diagram"
import { HowV0Works, DeepDiveSection } from "@/components/how-v0-works"
import { SequenceRationale, QuestionsEngine } from "@/components/sequence-rationale"
import { LiveWalkthrough } from "@/components/live-walkthrough"
import { PhaseCards } from "@/components/phase-cards"
import { PrinciplesSection } from "@/components/principles-section"
import { ConsiderationsGrid } from "@/components/considerations-grid"
import { RuleSection, Footer } from "@/components/rule-and-footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* Sticky navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/30 bg-background/70 backdrop-blur-2xl">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-6 h-14">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-md bg-primary/15 flex items-center justify-center">
              <span className="text-xs font-mono font-bold text-primary">
                {">"}_
              </span>
            </div>
            <span className="font-bold text-foreground text-sm">
              Dev Playbook
            </span>
          </div>
          <div className="hidden md:flex items-center gap-5">
            <a
              href="#workflow"
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              Workflow
            </a>
            <a
              href="#sequence"
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              Sequence
            </a>
            <a
              href="#deep-dive"
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              Deep Dive
            </a>
            <a
              href="#walkthrough"
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              Simulation
            </a>
            <a
              href="#questions"
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              Questions
            </a>
            <a
              href="#phases"
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              Phases
            </a>
            <a
              href="#workflow"
              className="text-xs px-3.5 py-1.5 rounded-md bg-primary text-primary-foreground font-medium transition-all hover:brightness-110"
            >
              Get Started
            </a>
          </div>
        </div>
      </nav>

      <HeroSection />
      <WorkflowDiagram />
      <HowV0Works />
      <SequenceRationale />
      <DeepDiveSection />
      <LiveWalkthrough />
      <QuestionsEngine />
      <PhaseCards />
      <PrinciplesSection />
      <ConsiderationsGrid />
      <RuleSection />
      <Footer />
    </main>
  )
}
