"use client"

import { useState } from "react"
import {
  FileText,
  Server,
  Palette,
  Code,
  Map,
  RefreshCw,
  Plug,
  ShieldCheck,
  ChevronDown,
  Copy,
  Check,
  ArrowRight,
  Sparkles,
} from "lucide-react"

interface Phase {
  step: number
  title: string
  purpose: string
  icon: React.ElementType
  aiRole: string
  promptSummary: string
  keyOutputs: string[]
  bestPractices: string[]
  promptTemplate: string
  accentColor: string
}

const phases: Phase[] = [
  {
    step: 1,
    title: "PRD Creation",
    purpose: "Convert raw idea into structured clarity.",
    icon: FileText,
    aiRole: "Senior Product Manager",
    accentColor: "text-primary",
    promptSummary:
      "Transform your one-line idea into a full Product Requirement Document. This is the foundation — every subsequent step depends on this output.",
    keyOutputs: [
      "Problem statement",
      "Target user persona",
      "Core user flows",
      "MVP feature scope",
      "Success metrics",
    ],
    bestPractices: [
      "Keep it focused on a usable V1 — resist feature creep",
      "Define the problem before the solution",
      "Identify your target user precisely",
      "Set measurable success criteria",
    ],
    promptTemplate: `You are a senior product manager.\nHere is my raw app idea:\n[PASTE IDEA]\n\nCreate a detailed Product Requirement Document including:\n- Problem statement\n- Target user\n- Core user flows\n- MVP feature scope\n- Success metrics\n\nDo not add unnecessary features.\nKeep it focused on usable V1.`,
  },
  {
    step: 2,
    title: "TRD (Technical Requirement Document)",
    purpose: "Translate product clarity into technical clarity.",
    icon: Server,
    aiRole: "Senior Backend Architect",
    accentColor: "text-chart-2",
    promptSummary:
      "Convert the PRD into system architecture, stack decisions, and technical specifications.",
    keyOutputs: [
      "System architecture overview",
      "Frontend responsibilities",
      "Backend responsibilities",
      "Database schema direction",
      "Auth strategy",
      "API structure",
      "Tech stack recommendation",
    ],
    bestPractices: [
      "Optimize for long-term stability",
      "Avoid overengineering — build for the current scale",
      "Choose battle-tested technologies",
      "Document dependency order clearly",
    ],
    promptTemplate: `You are a senior backend architect.\nUsing this PRD:\n[PASTE PRD]\n\nCreate a Technical Requirement Document including:\n- System architecture overview\n- Frontend responsibilities\n- Backend responsibilities\n- Database schema direction\n- Auth strategy\n- API structure\n- Tech stack recommendation\n\nOptimize for long-term stability.\nAvoid overengineering.`,
  },
  {
    step: 3,
    title: "UI Design Direction",
    purpose: "Translate product thinking into UI direction.",
    icon: Palette,
    aiRole: "Senior UX Designer",
    accentColor: "text-chart-5",
    promptSummary:
      "Create complete screen breakdowns, component hierarchy, and responsive behavior from your PRD.",
    keyOutputs: [
      "Screen list",
      "Layout hierarchy per screen",
      "Component breakdown",
      "Navigation flow",
      "Responsive behavior notes",
    ],
    bestPractices: [
      "Keep UI minimal, clean, and scalable",
      "Prioritize usability over decoration",
      "Design mobile-first, enhance for desktop",
      "Use Dribbble/Figma for visual inspiration",
    ],
    promptTemplate: `You are a senior UX designer.\nGiven this PRD:\n[PASTE PRD]\n\nDesign a complete screen breakdown including:\n- Screen list\n- Layout hierarchy per screen\n- Component breakdown\n- Navigation flow\n- Responsive behavior notes\n\nKeep UI minimal, clean, and scalable.\nPrioritize usability over decoration.`,
  },
  {
    step: 4,
    title: "Figma-to-Code Conversion",
    purpose: "Convert UI design into clean React components.",
    icon: Code,
    aiRole: "React / React Native Expert",
    accentColor: "text-chart-3",
    promptSummary:
      "Transform design screens into reusable, type-safe component code with proper file separation.",
    keyOutputs: [
      "Clean, reusable components",
      "Proper file separation",
      "Type-safe structure",
      "Style system (Tailwind/StyleSheet)",
      "Accessibility built-in",
    ],
    bestPractices: [
      "Follow component-driven development",
      "Keep components small and focused",
      "Do not include backend logic in UI components",
      "Use consistent naming conventions",
    ],
    promptTemplate: `You are a React Native expert.\nConvert this screen design into:\n- Clean, reusable components\n- Proper file separation\n- Type-safe structure\n- Style system integration\n- Accessibility support\n\nFollow best practices.\nDo not include backend logic.`,
  },
  {
    step: 5,
    title: "Implementation Plan",
    purpose: "Create structured execution roadmap before wiring backend.",
    icon: Map,
    aiRole: "Senior Software Architect",
    accentColor: "text-chart-4",
    promptSummary:
      "Scan your codebase and create a step-by-step implementation roadmap with risk assessment.",
    keyOutputs: [
      "Backend wiring order",
      "State management plan",
      "Data flow mapping",
      "Risk areas",
      "Dependency order",
    ],
    bestPractices: [
      "Optimize for controlled execution",
      "Identify risks before they become blockers",
      "Map data flow before writing logic",
      "Plan state management strategy upfront",
    ],
    promptTemplate: `You are a senior software architect.\nScan this codebase structure:\n[DESCRIBE FOLDER STRUCTURE OR PASTE FILE TREE]\n\nUsing this PRD and TRD:\n[PASTE BOTH]\n\nCreate a step-by-step implementation roadmap including:\n- Backend wiring order\n- State management plan\n- Data flow mapping\n- Risk areas\n- Dependency order\n\nOptimize for controlled execution.`,
  },
  {
    step: 6,
    title: "Refactor (Before Backend)",
    purpose: "Clean UI code before connecting backend.",
    icon: RefreshCw,
    aiRole: "Senior Code Reviewer",
    accentColor: "text-destructive",
    promptSummary:
      "Analyze frontend code for reusability, naming, coupling, and performance issues before backend wiring.",
    keyOutputs: [
      "Reusability issues identified",
      "Naming inconsistencies",
      "Component coupling analysis",
      "Performance risks",
      "Technical debt assessment",
    ],
    bestPractices: [
      "Do not rewrite everything — be precise",
      "Focus on structural improvements over cosmetic changes",
      "Fix naming conventions before they propagate",
      "Decouple tightly coupled components",
    ],
    promptTemplate: `You are a senior code reviewer.\nAnalyze this frontend code:\n[PASTE FILE OR STRUCTURE]\n\nIdentify:\n- Reusability issues\n- Naming inconsistencies\n- Component coupling\n- Performance risks\n- Technical debt\n\nSuggest structural improvements.\nDo not rewrite everything.\nBe precise.`,
  },
  {
    step: 7,
    title: "Backend Wiring",
    purpose: "Connect frontend to backend cleanly.",
    icon: Plug,
    aiRole: "Backend Integration Specialist",
    accentColor: "text-primary",
    promptSummary:
      "Create API connection structure, service layers, error handling, and security enforcement.",
    keyOutputs: [
      "API connection structure",
      "Service layer pattern",
      "Error handling strategy",
      "Loading state logic",
      "Security enforcement rules",
    ],
    bestPractices: [
      "Avoid quick hacks — design for stability",
      "Implement proper error handling from day one",
      "Use service layer patterns to decouple API from UI",
      "Enforce security at every endpoint",
    ],
    promptTemplate: `You are a backend integration specialist.\n\nGiven:\nFrontend structure: [DESCRIBE STRUCTURE]\nBackend stack: [DESCRIBE STACK]\nPRD: [PASTE PRD]\nTRD: [PASTE TRD]\n\nCreate:\n- API connection structure\n- Service layer pattern\n- Error handling strategy\n- Loading state logic\n- Security enforcement rules\n\nAvoid quick hacks.\nDesign for stability.`,
  },
  {
    step: 8,
    title: "Pre-Deployment Stability Check",
    purpose: "Stress test before launch.",
    icon: ShieldCheck,
    aiRole: "Senior Systems Architect",
    accentColor: "text-chart-2",
    promptSummary:
      "Simulate user load and identify performance bottlenecks, cost risks, and security gaps.",
    keyOutputs: [
      "Performance bottlenecks",
      "Cost risk areas",
      "Data consistency issues",
      "Security gaps",
      "Scalability assessment",
    ],
    bestPractices: [
      "Be critical — assume growth from day one",
      "Simulate realistic user loads (1K, 10K users)",
      "Check data consistency under concurrent access",
      "Audit security before going public",
    ],
    promptTemplate: `You are a senior systems architect.\nGiven this application architecture:\n[DESCRIBE SYSTEM]\n\nSimulate:\n- 1,000 users\n- 10,000 users\n\nIdentify:\n- Performance bottlenecks\n- Cost risk areas\n- Data consistency issues\n- Security gaps\n\nBe critical.\nAssume growth.`,
  },
]

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <button
      onClick={handleCopy}
      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono rounded-md bg-secondary/80 border border-border/60 text-muted-foreground hover:text-foreground hover:border-primary/30 transition-all active:scale-95"
      aria-label="Copy prompt template"
    >
      {copied ? (
        <Check className="w-3 h-3 text-chart-2" />
      ) : (
        <Copy className="w-3 h-3" />
      )}
      {copied ? "Copied!" : "Copy Prompt"}
    </button>
  )
}

function PhaseCard({ phase }: { phase: Phase }) {
  const [expanded, setExpanded] = useState(false)
  const Icon = phase.icon

  return (
    <div
      className={`group rounded-xl border transition-all duration-300 ${
        expanded
          ? "border-primary/30 bg-card shadow-lg shadow-primary/[0.02]"
          : "border-border/60 bg-card/60 hover:border-border hover:bg-card/80"
      }`}
    >
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center gap-4 md:gap-5 p-5 md:p-6 text-left"
        aria-expanded={expanded}
      >
        {/* Step number */}
        <div className="flex-shrink-0 w-11 h-11 rounded-lg bg-primary/8 border border-primary/15 flex items-center justify-center">
          <span className="text-sm font-bold font-mono text-primary">
            {String(phase.step).padStart(2, "0")}
          </span>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <Icon className={`w-4 h-4 flex-shrink-0 ${phase.accentColor}`} />
            <h3 className="font-bold text-foreground text-sm truncate">
              {phase.title}
            </h3>
          </div>
          <p className="text-xs text-muted-foreground mt-0.5">{phase.purpose}</p>
        </div>

        {/* Expand */}
        <ChevronDown
          className={`w-4 h-4 text-muted-foreground flex-shrink-0 transition-transform duration-300 ${
            expanded ? "rotate-180" : ""
          }`}
        />
      </button>

      {expanded && (
        <div className="px-5 pb-6 md:px-6 md:pb-7 border-t border-border/50 pt-5 space-y-6 animate-in fade-in slide-in-from-top-2 duration-300">
          {/* AI Role */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/8 border border-primary/15">
            <Sparkles className="w-3 h-3 text-primary" />
            <span className="text-[10px] font-mono text-primary tracking-wider uppercase">
              AI Role:
            </span>
            <span className="text-xs font-semibold text-foreground">
              {phase.aiRole}
            </span>
          </div>

          <p className="text-sm text-muted-foreground leading-relaxed">
            {phase.promptSummary}
          </p>

          {/* Two-column details */}
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="text-xs font-semibold text-foreground mb-3 flex items-center gap-2 uppercase tracking-wider">
                <ArrowRight className="w-3 h-3 text-primary" />
                Key Outputs
              </h4>
              <ul className="space-y-2">
                {phase.keyOutputs.map((output, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-sm text-muted-foreground"
                  >
                    <span className="mt-1.5 w-1 h-1 rounded-full bg-primary flex-shrink-0" />
                    {output}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-foreground mb-3 flex items-center gap-2 uppercase tracking-wider">
                <ArrowRight className="w-3 h-3 text-chart-2" />
                Best Practices
              </h4>
              <ul className="space-y-2">
                {phase.bestPractices.map((practice, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-sm text-muted-foreground"
                  >
                    <span className="mt-1.5 w-1 h-1 rounded-full bg-chart-2 flex-shrink-0" />
                    {practice}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Prompt template */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-xs font-semibold text-foreground uppercase tracking-wider">
                Prompt Template
              </h4>
              <CopyButton text={phase.promptTemplate} />
            </div>
            <pre className="bg-background/80 border border-border/60 rounded-lg p-4 text-xs font-mono text-muted-foreground overflow-x-auto leading-relaxed whitespace-pre-wrap">
              {phase.promptTemplate}
            </pre>
          </div>
        </div>
      )}
    </div>
  )
}

export function PhaseCards() {
  return (
    <section id="phases" className="py-20 md:py-28 px-6 border-t border-border/40">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-xs font-mono text-primary tracking-widest uppercase mb-3">
            8 Sequential Phases
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground text-balance">
            The Prompt Stack
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
            Each phase builds on the last. Run one prompt at a time, refine the
            output, then feed it into the next. Click any phase to expand the
            full details and copy the prompt template.
          </p>
        </div>

        <div className="space-y-3">
          {phases.map((phase) => (
            <PhaseCard key={phase.step} phase={phase} />
          ))}
        </div>
      </div>
    </section>
  )
}
