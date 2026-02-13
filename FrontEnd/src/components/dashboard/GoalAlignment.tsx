import { goalAlignment } from "@/data/portfolioData";
import { useInView } from "@/hooks/useInView";
import { Badge } from "@/components/ui/badge";
import { Target } from "lucide-react";

function CircularProgress({ percent, inView }: { percent: number; inView: boolean }) {
  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percent / 100) * circumference;

  return (
    <svg width="120" height="120" viewBox="0 0 120 120">
      <circle cx="60" cy="60" r={radius} fill="none" stroke="hsl(225, 15%, 16%)" strokeWidth="8" />
      <circle
        cx="60" cy="60" r={radius} fill="none"
        stroke="hsl(217, 91%, 60%)"
        strokeWidth="8"
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={inView ? offset : circumference}
        transform="rotate(-90 60 60)"
        style={{ transition: "stroke-dashoffset 1.5s ease-out" }}
      />
      <text x="60" y="56" textAnchor="middle" className="fill-foreground text-xl font-bold number-font" dominantBaseline="central">
        {percent}%
      </text>
      <text x="60" y="76" textAnchor="middle" className="fill-muted-foreground text-[10px]" dominantBaseline="central">
        Ready
      </text>
    </svg>
  );
}

export default function GoalAlignmentSection() {
  const [ref, inView] = useInView();

  return (
    <div ref={ref} className={`space-y-4 ${inView ? 'animate-in-view stagger-6' : 'opacity-0'}`}>
      <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider">Goal Alignment</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {goalAlignment.map((goal) => (
          <div key={goal.goal} className="glass-card-hover p-6 flex items-center gap-6">
            <CircularProgress percent={goal.readinessPercent} inView={inView} />
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <Target className="w-4 h-4 text-primary" />
                <span className="text-sm font-semibold text-foreground">{goal.goal}</span>
              </div>
              <div className="mb-2">
                <Badge className={`text-[10px] px-2 py-0.5 border ${goal.riskToGoal === "High" ? "bg-loss/15 text-loss border-loss/20" : "bg-warning/15 text-warning border-warning/20"}`}>
                  {goal.riskToGoal} Risk
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground">{goal.suggestedAction}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
