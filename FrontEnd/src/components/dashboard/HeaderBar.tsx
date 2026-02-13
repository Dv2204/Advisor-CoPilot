import { clientAnalytics, portfolioSummary, formatCurrency } from "@/data/portfolioData";
import { useAnimatedCounter } from "@/hooks/useAnimatedCounter";
import { Badge } from "@/components/ui/badge";
import { Shield, TrendingUp,TrendingDown, User } from "lucide-react";

export default function HeaderBar() {
  const currentValue = useAnimatedCounter(portfolioSummary.currentValue, 2000);

  return (
    <header className="glass-card p-6 animate-in-view">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
            <User className="w-6 h-6 text-primary" />
          </div>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-xl font-bold text-foreground">Portfolio Dashboard</h1>
              <Badge className="bg-primary/15 text-primary border-primary/20 text-xs">
                {clientAnalytics.clientId}
              </Badge>
            </div>
            <div className="flex items-center gap-3 mt-1">
              <div className="flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">{clientAnalytics.riskProfile} Risk</span>
              </div>
              <span className="text-muted-foreground/40">•</span>
              <span className="text-sm text-muted-foreground">
                Score: <span className="text-foreground font-semibold">{clientAnalytics.portfolioScore}/10</span>
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-end gap-6">
        <div className="text-right">
          <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
            Portfolio Value
          </p>
          <p
            className={`text-3xl font-bold number-font ${
              portfolioSummary.currentValue >= portfolioSummary.totalInvestment
                ? "text-gain"
                : "text-loss"
            }`}
          >
            {formatCurrency(portfolioSummary.currentValue)}
          </p>
        </div>

        <div
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg ${
            portfolioSummary.overallReturn >= 0 ? "bg-gain/10" : "bg-loss/10"
          }`}
        >
          {portfolioSummary.overallReturn >= 0 ? (
            <TrendingUp className="w-4 h-4 text-gain" />
          ) : (
            <TrendingDown className="w-4 h-4 text-loss" />
          )}

          <span
            className={`font-semibold number-font ${
              portfolioSummary.overallReturn >= 0 ? "text-gain" : "text-loss"
            }`}
          >
            {portfolioSummary.overallReturn.toFixed(1)}%
          </span>
        </div>
      </div>
      </div>
    </header>
  );
}
