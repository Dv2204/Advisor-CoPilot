import { rebalancingStrategy } from "@/data/portfolioData";
import { useInView } from "@/hooks/useInView";
import { Badge } from "@/components/ui/badge";
import { ArrowDown, ArrowUp } from "lucide-react";

export default function RebalancingStrategy() {
  const [ref, inView] = useInView();

  return (
    <div ref={ref} className={`space-y-4 ${inView ? 'animate-in-view stagger-5' : 'opacity-0'}`}>
      <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider">Rebalancing Strategy</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {rebalancingStrategy.map((item) => {
          const isReduce = item.action?.toLowerCase().includes("reduce");
          return (
            <div key={item.fund} className="glass-card-hover p-5">
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm font-medium text-foreground">{item.fund}</p>
                <Badge className={`text-[10px] px-2.5 py-0.5 border flex items-center gap-1 ${isReduce ? "bg-loss/15 text-loss border-loss/20" : "bg-gain/15 text-gain border-gain/20"}`}>
                  {isReduce ? <ArrowDown className="w-3 h-3" /> : <ArrowUp className="w-3 h-3" />}
                  {item.action}
                </Badge>
              </div>

              <div className="space-y-2.5">
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-muted-foreground">Current</span>
                    <span className="number-font text-foreground">{item.currentAllocation}%</span>
                  </div>
                  <div className="h-2 bg-secondary rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-1000 ${isReduce ? "bg-loss/60" : "bg-primary/60"}`}
                      style={{ width: inView ? `${item.currentAllocation}%` : "0%" }}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-muted-foreground">Recommended</span>
                    <span className="number-font text-foreground">{item.recommendedAllocation}%</span>
                  </div>
                  <div className="h-2 bg-secondary rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-1000 delay-300 ${isReduce ? "bg-gain" : "bg-gain"}`}
                      style={{ width: inView ? `${item.recommendedAllocation}%` : "0%" }}
                    />
                  </div>
                </div>
              </div>

              <div className="mt-3 flex items-center gap-2">
                <span className="text-[10px] text-muted-foreground">Confidence:</span>
                <span className="text-xs font-semibold number-font text-foreground">{item.confidenceScore}/10</span>
              </div>
              <p className="text-xs text-muted-foreground mt-2">{item.reason}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
