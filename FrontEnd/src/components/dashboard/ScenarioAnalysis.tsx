import { useState } from "react";
import { scenarioAnalysis } from "@/data/portfolioData";
import { useInView } from "@/hooks/useInView";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, TrendingDown, ChevronDown, ChevronUp } from "lucide-react";

const icons = {
  "Market Crash": TrendingDown,
  "Interest Rate Hike": AlertTriangle,
};

export default function ScenarioAnalysisSection() {
  const [ref, inView] = useInView();
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <div ref={ref} className={`space-y-4 ${inView ? 'animate-in-view stagger-7' : 'opacity-0'}`}>
      <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider">Scenario Analysis</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {scenarioAnalysis.map((s) => {
          const Icon = icons[s.scenario as keyof typeof icons] || AlertTriangle;
          const isOpen = expanded === s.scenario;
          return (
            <div
              key={s.scenario}
              className="glass-card-hover p-5 cursor-pointer"
              onClick={() => setExpanded(isOpen ? null : s.scenario)}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-loss/10 flex items-center justify-center">
                    <Icon className="w-4 h-4 text-loss" />
                  </div>
                  <span className="text-sm font-semibold text-foreground">{s.scenario}</span>
                </div>
                {isOpen ? <ChevronUp className="w-4 h-4 text-muted-foreground" /> : <ChevronDown className="w-4 h-4 text-muted-foreground" />}
              </div>
              <div className="flex flex-wrap gap-1.5 mb-2">
                {s.vulnerableFunds.map(f => (
                  <Badge key={f} className="text-[10px] px-2 py-0.5 bg-loss/10 text-loss border-loss/20 border">
                    {f.split(" ").slice(0, 2).join(" ")}
                  </Badge>
                ))}
              </div>
              {isOpen && (
                <div className="mt-3 pt-3 border-t border-border/30 animate-fade-in">
                  <p className="text-xs text-muted-foreground mb-2">{s.portfolioImpact}</p>
                  <p className="text-xs text-foreground"><span className="text-muted-foreground">Strategy: </span>{s.suggestedStrategy}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
