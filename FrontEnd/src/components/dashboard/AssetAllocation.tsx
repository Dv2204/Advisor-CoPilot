import { portfolioSummary, CHART_COLORS } from "@/data/portfolioData";
import { useInView } from "@/hooks/useInView";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

const total = Object.values(portfolioSummary.assetAllocation)
  .reduce((sum, val) => sum + val, 0);

const data = Object.entries(portfolioSummary.assetAllocation).map(([name, value]) => ({
  name,
  value: total ? Number(((value / total) * 100).toFixed(2)) : 0,
  color: CHART_COLORS[name as keyof typeof CHART_COLORS],
}));

const CustomTooltip = ({ active, payload }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass-card px-3 py-2 text-sm">
      <span className="text-foreground font-medium">{payload[0].name}</span>
      <span className="text-muted-foreground ml-2">{payload[0].value.toFixed(1)}%</span>
    </div>
  );
};

export default function AssetAllocation() {
  const [ref, inView] = useInView();

  return (
    <div ref={ref} className={`glass-card p-6 ${inView ? 'animate-in-view stagger-2' : 'opacity-0'}`}>
      <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-4">Asset Allocation</h3>
      <div className="flex flex-col sm:flex-row items-center gap-6">
        <div className="w-48 h-48">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={80}
                paddingAngle={0}
                dataKey="value"
                strokeWidth={0}
                animationBegin={300}
                animationDuration={1200}
              >
                {data.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} className="hover:opacity-80 transition-opacity" />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="flex flex-col gap-3 flex-1">
          {data.map((item) => (
            <div key={item.name} className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="text-sm text-muted-foreground">{item.name}</span>
              </div>
              <span className="text-sm font-semibold number-font text-foreground">{item.value.toFixed(1)}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
