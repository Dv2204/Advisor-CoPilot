import { advisorAlerts, newFundSuggestions } from "@/data/portfolioData";
import { useInView } from "@/hooks/useInView";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, Info, Lightbulb, Plus } from "lucide-react";

export default function AdvisorAlerts() {
  const [ref, inView] = useInView();

  return (
    <div ref={ref} className={`space-y-4 ${inView ? 'animate-in-view stagger-8' : 'opacity-0'}`}>
      <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider">Advisor Alerts & Suggestions</h3>

      {/* Alerts */}
      <div className="space-y-3">
        {advisorAlerts.map((alert, i) => {
          const isHigh = alert.severity === "High";
          return (
            <div
              key={i}
              className={`glass-card p-4 border-l-2 flex items-start gap-3 ${isHigh ? "border-l-loss" : "border-l-warning"}`}
            >
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${isHigh ? "bg-loss/10" : "bg-warning/10"}`}>
                {isHigh ? <AlertTriangle className="w-4 h-4 text-loss" /> : <Info className="w-4 h-4 text-warning" />}
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm font-medium text-foreground">{alert.alertType}</span>
                  <Badge className={`text-[10px] px-2 py-0.5 border ${isHigh ? "bg-loss/15 text-loss border-loss/20" : "bg-warning/15 text-warning border-warning/20"}`}>
                    {alert.severity}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground">{alert.message}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Fund Suggestions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-4">
        {newFundSuggestions.map((s) => (
          <div key={s.fundName} className="glass-card-hover p-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center">
                <Plus className="w-3.5 h-3.5 text-primary" />
              </div>
              <span className="text-sm font-medium text-foreground">{s.fundName}</span>
            </div>
            <div className="flex flex-wrap gap-1.5 mb-2">
              <Badge className="text-[10px] px-2 py-0.5 bg-secondary text-muted-foreground border-border/40 border">{s.category}</Badge>
              <Badge className="text-[10px] px-2 py-0.5 bg-primary/10 text-primary border-primary/20 border">{s.portfolioRole}</Badge>
              <Badge className={`text-[10px] px-2 py-0.5 border ${s.riskLevel === "Low" ? "bg-gain/15 text-gain border-gain/20" : "bg-warning/15 text-warning border-warning/20"}`}>
                {s.riskLevel}
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground">{s.reason}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
