import { ArrowUp, Github } from "lucide-react"

export function RuleSection() {
  return (
    <section className="py-20 md:py-28 px-6 border-t border-border/40">
      <div className="max-w-3xl mx-auto text-center">
        <p className="text-xs font-mono text-primary tracking-widest uppercase mb-8">
          The Golden Rule
        </p>

        <div className="rounded-xl border border-border/60 bg-card/50 p-8 md:p-12">
          <blockquote className="space-y-5 text-lg md:text-xl leading-relaxed">
            <p className="text-muted-foreground">
              If your{" "}
              <span className="text-foreground font-semibold">PRD</span> is
              weak,
              <br />
              your TRD will be confused.
            </p>
            <p className="text-muted-foreground">
              If your{" "}
              <span className="text-foreground font-semibold">TRD</span> is
              weak,
              <br />
              your backend will suffer.
            </p>
            <p className="text-muted-foreground">
              If your{" "}
              <span className="text-foreground font-semibold">structure</span>{" "}
              is weak,
              <br />
              AI will amplify the chaos.
            </p>
          </blockquote>

          <div className="mt-8 pt-6 border-t border-border/40">
            <p className="text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
              Every great app starts with a great foundation. Invest time in
              requirements and planning — the code writes itself when the
              thinking is done right.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-border/40 py-8 px-6">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <div className="w-6 h-6 rounded-md bg-primary/15 flex items-center justify-center">
            <span className="text-[10px] font-mono font-bold text-primary">
              {">"}_
            </span>
          </div>
          <span className="font-bold text-foreground text-sm">
            Dev Playbook
          </span>
          <span className="text-xs text-muted-foreground/50 hidden sm:inline">
            /
          </span>
          <span className="text-xs text-muted-foreground hidden sm:inline">
            Idea to Live App Strategy
          </span>
        </div>

        <div className="flex items-center gap-4">
          <p className="text-xs text-muted-foreground">
            Made by{" "}
            <a
              href="https://github.com/Devvekariya711"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline font-medium"
            >
              DevVekariya
            </a>
          </p>
          <a
            href="https://github.com/Devvekariya711/v0-ai-development-workflow"
            target="_blank"
            rel="noopener noreferrer"
            className="w-8 h-8 rounded-md border border-border/60 bg-card/40 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-border transition-colors"
            aria-label="View on GitHub"
          >
            <Github className="w-3.5 h-3.5" />
          </a>
          <a
            href="#"
            className="w-8 h-8 rounded-md border border-border/60 bg-card/40 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-border transition-colors"
            aria-label="Back to top"
          >
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </footer>
  )
}
