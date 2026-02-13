import { portfolioInsightsText } from "@/data/portfolioData";
import { useInView } from "@/hooks/useInView";
import { Lightbulb } from "lucide-react";

export default function PortfolioInsights() {
  const [ref, inView] = useInView();

  return (
    <div ref={ref} className={`glass-card p-6 ${inView ? 'animate-in-view stagger-8' : 'opacity-0'}`}>
      <div className="flex items-center gap-2 mb-4">
        <Lightbulb className="w-4 h-4 text-primary" />
        <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider">Portfolio Insights</h3>
      </div>
      <p className="text-sm text-muted-foreground leading-relaxed mb-3">
        {portfolioInsightsText.insight}
      </p>
      <div className="pt-3 border-t border-border/30">
        <p className="text-xs text-muted-foreground">
          <span className="text-foreground font-medium">Rationale: </span>
          {portfolioInsightsText.rationale}
        </p>
      </div>
    </div>
  );
}
