import { newsImpactAnalysis } from "@/data/portfolioData";
import { useInView } from "@/hooks/useInView";
import { Badge } from "@/components/ui/badge";
import { Newspaper, AlertTriangle, TrendingUp } from "lucide-react";

export default function NewsImpact() {
  const [ref, inView] = useInView();

  return (
    <div ref={ref} className={`space-y-4 ${inView ? 'animate-in-view stagger-5' : 'opacity-0'}`}>
      <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider">News Impact Analysis</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {newsImpactAnalysis.map((news, i) => {
          const isNeg = news.sentiment === "Negative";
          return (
            <div
              key={i}
              className={`glass-card-hover p-4 border-l-2 ${isNeg ? "border-l-loss" : "border-l-gain"}`}
            >
              <div className="flex items-start gap-3">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${isNeg ? "bg-loss/10" : "bg-gain/10"}`}>
                  {isNeg ? <AlertTriangle className="w-4 h-4 text-loss" /> : <TrendingUp className="w-4 h-4 text-gain" />}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-foreground leading-snug">{news.headline}</p>
                  <div className="flex flex-wrap gap-2 mt-2">
                    <Badge className={`text-[10px] px-2 py-0.5 border ${isNeg ? "bg-loss/15 text-loss border-loss/20" : "bg-gain/15 text-gain border-gain/20"}`}>
                      {news.sentiment}
                    </Badge>
                    <Badge className="text-[10px] px-2 py-0.5 bg-secondary text-muted-foreground border-border/40 border">
                      {news.impactSeverity}
                    </Badge>
                    {news.impactedFunds.map(f => (
                      <Badge key={f} className="text-[10px] px-2 py-0.5 bg-primary/10 text-primary border-primary/20 border">
                        {f.split(" ").slice(0, 2).join(" ")}
                      </Badge>
                    ))}
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">{news.advisorActionHint}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
