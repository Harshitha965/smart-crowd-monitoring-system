import { RiskBadge } from '@/components/RiskBadge';

export function DemoPreviewSection() {
  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-4">
        <h2 className="section-title">Demo Preview</h2>
        <p className="section-subtitle">
          See how our AI system processes and analyzes crowd images
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {/* Original Image */}
          <div className="glass-card overflow-hidden">
            <div className="aspect-video bg-gradient-to-br from-muted to-muted/50 flex items-center justify-center">
              <div className="text-center p-4">
                <div className="w-16 h-16 mx-auto rounded-lg bg-primary/10 flex items-center justify-center mb-2">
                  <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <span className="text-xs text-muted-foreground">Sample Image</span>
              </div>
            </div>
            <div className="p-4">
              <h4 className="font-medium text-sm">Original Image</h4>
              <p className="text-xs text-muted-foreground">Input crowd scene</p>
            </div>
          </div>

          {/* Density Map */}
          <div className="glass-card overflow-hidden">
            <div className="aspect-video bg-gradient-to-br from-yellow-900/30 via-orange-900/40 to-red-900/50 flex items-center justify-center relative">
              <div className="absolute inset-0 opacity-60">
                <div className="absolute w-12 h-12 bg-red-500/60 rounded-full blur-xl top-1/4 left-1/3" />
                <div className="absolute w-16 h-16 bg-orange-500/50 rounded-full blur-xl top-1/2 right-1/4" />
                <div className="absolute w-10 h-10 bg-yellow-500/40 rounded-full blur-xl bottom-1/4 left-1/2" />
              </div>
              <span className="text-xs text-muted-foreground relative z-10">Heatmap View</span>
            </div>
            <div className="p-4">
              <h4 className="font-medium text-sm">Density Map</h4>
              <p className="text-xs text-muted-foreground">AI-generated heatmap</p>
            </div>
          </div>

          {/* Crowd Count */}
          <div className="glass-card overflow-hidden">
            <div className="aspect-video bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
              <div className="text-center">
                <div className="text-5xl font-bold gradient-text">1,247</div>
                <div className="text-xs text-muted-foreground mt-1">Estimated People</div>
              </div>
            </div>
            <div className="p-4">
              <h4 className="font-medium text-sm">Crowd Count</h4>
              <p className="text-xs text-muted-foreground">MCNN estimation</p>
            </div>
          </div>

          {/* Risk Status */}
          <div className="glass-card overflow-hidden">
            <div className="aspect-video bg-gradient-to-br from-destructive/20 to-destructive/5 flex items-center justify-center">
              <RiskBadge level="high" size="lg" />
            </div>
            <div className="p-4">
              <h4 className="font-medium text-sm">Risk Status</h4>
              <p className="text-xs text-muted-foreground">Current alert level</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
