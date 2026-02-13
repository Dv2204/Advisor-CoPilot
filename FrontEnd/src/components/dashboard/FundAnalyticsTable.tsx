import { useState } from "react";
import { fundAnalytics, performanceInsights, formatCurrency } from "@/data/portfolioData";
import { useInView } from "@/hooks/useInView";
import { Badge } from "@/components/ui/badge";
import { Star, ChevronDown, ChevronUp, ArrowUpDown } from "lucide-react";

type SortKey = "fund" | "xirr" | "investmentAmount" | "currentValue";

const riskColors: Record<string, string> = {
  Low: "bg-gain/15 text-gain border-gain/20",
  Moderate: "bg-warning/15 text-warning border-warning/20",
  High: "bg-loss/15 text-loss border-loss/20",
};

export default function FundAnalyticsTable() {
  const [ref, inView] = useInView();
  const [sortKey, setSortKey] = useState<SortKey>("xirr");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");
  const [expanded, setExpanded] = useState<string | null>(null);

  const sorted = [...fundAnalytics].sort((a, b) => {
    const mul = sortDir === "asc" ? 1 : -1;
    if (sortKey === "fund") return mul * a.fund.localeCompare(b.fund);
    return mul * ((a[sortKey] as number) - (b[sortKey] as number));
  });

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) setSortDir(d => (d === "asc" ? "desc" : "asc"));
    else {
      setSortKey(key);
      setSortDir("desc");
    }
  };

  const SortHeader = ({ label, field }: { label: string; field: SortKey }) => (
    <th
      className="text-left text-xs text-muted-foreground uppercase tracking-wider font-medium py-3 px-4 cursor-pointer hover:text-foreground transition-colors"
      onClick={() => toggleSort(field)}
    >
      <div className="flex items-center gap-1">
        {label}
        <ArrowUpDown className="w-3 h-3" />
      </div>
    </th>
  );

  return (
    <div ref={ref} className={`glass-card overflow-hidden ${inView ? "animate-in-view stagger-3" : "opacity-0"}`}>
      <div className="p-6 pb-0">
        <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider">Fund Analytics</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full mt-4 table-fixed">
          <thead>
            <tr className="border-b border-border/50">
              <SortHeader label="Fund" field="fund" />
              <th className="text-left text-xs text-muted-foreground uppercase tracking-wider font-medium py-3 px-4">Class</th>
              <th className="text-left text-xs text-muted-foreground uppercase tracking-wider font-medium py-3 px-4">Rating</th>
              <th className="text-left text-xs text-muted-foreground uppercase tracking-wider font-medium py-3 px-4">Risk</th>
              <SortHeader label="Invested" field="investmentAmount" />
              <SortHeader label="Current" field="currentValue" />
              <SortHeader label="XIRR" field="xirr" />
              <th className="text-left text-xs text-muted-foreground uppercase tracking-wider font-medium py-3 px-4">Expense</th>
              <th className="w-10"></th>
            </tr>
          </thead>

          <tbody>
            {sorted.map((fund) => {
              const insight = performanceInsights.find(p => p.fund === fund.fund);
              const isExpanded = expanded === fund.fund;

              return (
                <>
                  {/* Main row */}
                  <tr
                    key={fund.fund}
                    className="border-b border-border/30 hover:bg-accent/30 transition-colors cursor-pointer"
                    onClick={() => setExpanded(isExpanded ? null : fund.fund)}
                  >
                    <td className="py-3.5 px-4">
                      <span className="text-sm font-medium text-foreground">{fund.fund}</span>
                      <span className="block text-xs text-muted-foreground">{fund.category}</span>
                    </td>
                    <td className="py-3.5 px-4 text-sm text-muted-foreground">{fund.assetClass}</td>
                    <td className="py-3.5 px-4">
                      <div className="flex gap-0.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3.5 h-3.5 ${
                              i < fund.rating ? "text-warning fill-warning" : "text-muted-foreground/30"
                            }`}
                          />
                        ))}
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <Badge className={`text-[10px] px-2 py-0.5 border ${riskColors[fund.riskLevel]}`}>
                        {fund.riskLevel}
                      </Badge>
                    </td>
                    <td className="py-3.5 px-4 text-sm number-font text-muted-foreground">
                      {formatCurrency(fund.investmentAmount)}
                    </td>
                    <td className="py-3.5 px-4 text-sm number-font text-foreground font-medium">
                      {formatCurrency(fund.currentValue)}
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`text-sm number-font font-semibold ${
                          fund.xirr >= 15 ? "text-gain" : fund.xirr >= 10 ? "text-foreground" : "text-loss"
                        }`}
                      >
                        {fund.xirr}%
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-sm number-font text-muted-foreground">
                      {fund.expenseRatio}%
                    </td>
                    <td className="py-3.5 px-4">
                      {isExpanded ? (
                        <ChevronUp className="w-4 h-4 text-muted-foreground" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-muted-foreground" />
                      )}
                    </td>
                  </tr>

                  {/* Expanded insight row */}
                  {isExpanded && insight && (
                    <tr className="bg-accent/20">
                      <td colSpan={9} className="px-6 py-4">
                        <div className="flex flex-wrap gap-4 text-sm">
                          <div className="flex items-center gap-2">
                            <span className="text-muted-foreground">Status:</span>
                            <Badge
                              className={`text-xs border ${
                                insight.performanceStatus === "Outperformer"
                                  ? "bg-gain/15 text-gain border-gain/20"
                                  : insight.performanceStatus === "Laggard"
                                    ? "bg-loss/15 text-loss border-loss/20"
                                    : "bg-primary/15 text-primary border-primary/20"
                              }`}
                            >
                              {insight.performanceStatus}
                            </Badge>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Cost Efficiency: </span>
                            <span className="text-foreground">{insight.costEfficiency}</span>
                          </div>
                          <div className="basis-full">
                            <span className="text-muted-foreground">{insight.insight}</span>
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}