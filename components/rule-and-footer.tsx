export function RuleSection() {
  return (
    <section className="py-24 px-6 border-t border-border">
      <div className="max-w-3xl mx-auto text-center">
        <p className="text-sm font-mono text-primary tracking-wider uppercase mb-6">The Golden Rule</p>

        <div className="space-y-6">
          <div className="rounded-xl border border-border bg-card p-8 md:p-10">
            <blockquote className="space-y-4 text-lg md:text-xl text-muted-foreground leading-relaxed">
              <p>
                If your <span className="text-foreground font-semibold">PRD</span> is weak,
                your TRD will be confused.
              </p>
              <p>
                If your <span className="text-foreground font-semibold">TRD</span> is weak,
                your backend will suffer.
              </p>
              <p>
                If your <span className="text-foreground font-semibold">structure</span> is weak,
                AI will amplify the chaos.
              </p>
            </blockquote>
          </div>

          <p className="text-sm text-muted-foreground max-w-xl mx-auto leading-relaxed">
            Every great app starts with a great foundation. Invest time in requirements 
            and planning — the code writes itself when the thinking is done right.
          </p>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-border py-10 px-6">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded bg-primary/20 flex items-center justify-center">
            <span className="text-xs font-mono font-bold text-primary">{'>'}_</span>
          </div>
          <span className="font-bold text-foreground text-sm">Dev Playbook</span>
        </div>
        <p className="text-sm text-muted-foreground">
          Built with the same workflow it documents. Powered by v0.
        </p>
      </div>
    </footer>
  )
}
