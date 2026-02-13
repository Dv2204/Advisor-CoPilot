import { fundAnalytics, performanceInsights, CHART_COLORS } from "@/data/portfolioData";
import { useInView } from "@/hooks/useInView";
import { Badge } from "@/components/ui/badge";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

const chartData = fundAnalytics.map(f => ({
  name: f.fund.split(" ")[0],
  xirr: f.xirr,
  assetClass: f.assetClass,
}));

const statusConfig = {
  Outperformer: { icon: TrendingUp, color: "text-gain", bg: "bg-gain/10 border-gain/20" },
  Stable: { icon: Minus, color: "text-primary", bg: "bg-primary/10 border-primary/20" },
  UnderPerforming: { icon: TrendingDown, color: "text-loss", bg: "bg-loss/10 border-loss/20" },
};

const CustomTooltip = ({ active, payload }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass-card px-3 py-2 text-sm">
      <span className="text-foreground font-medium">{payload[0].payload.name}</span>
      <span className="text-muted-foreground ml-2">XIRR: {payload[0].value}%</span>
    </div>
  );
};

export default function PerformanceInsightsSection() {
  const [ref, inView] = useInView();

  return (
    <div ref={ref} className={`space-y-4 ${inView ? 'animate-in-view stagger-4' : 'opacity-0'}`}>
      <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider">Performance Insights</h3>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Bar Chart */}
        <div className="glass-card p-6">
          <p className="text-xs text-muted-foreground mb-4 uppercase tracking-wider">XIRR Comparison</p>
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} barCategoryGap="20%">
                <XAxis dataKey="name" tick={{ fill: "hsl(215, 20%, 55%)", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "hsl(215, 20%, 55%)", fontSize: 11 }} axisLine={false} tickLine={false} unit="%" />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: "hsl(225, 15%, 16%, 0.5)" }} />
                <Bar dataKey="xirr" radius={[6, 6, 0, 0]} animationDuration={1200}>
                  {chartData.map((entry) => (
                    <Cell
                      key={entry.name}
                      fill={CHART_COLORS[entry.assetClass as keyof typeof CHART_COLORS] || "hsl(217, 91%, 60%)"}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Performance Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {performanceInsights.map((p) => {
            const config = statusConfig[p.performanceStatus];
            const Icon = config.icon;
            return (
              <div key={p.fund} className="glass-card-hover p-4">
                <div className="flex items-center justify-between mb-2">
                  <Icon className={`w-4 h-4 ${config.color}`} />
                  <Badge className={`text-[10px] px-2 py-0.5 border ${config.bg} ${config.color}`}>
                    {p.performanceStatus}
                  </Badge>
                </div>
                <p className="text-sm font-medium text-foreground truncate">{p.fund.split(" ").slice(0, 2).join(" ")}</p>
                <p className="text-xs text-muted-foreground mt-1">Risk: {p.riskFlag} · Cost: {p.costEfficiency}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
