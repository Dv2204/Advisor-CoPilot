import { portfolioSummary, formatCurrency } from "@/data/portfolioData";
import { useInView } from "@/hooks/useInView";
import { TrendingUp, TrendingDown, Wallet, BarChart3, Shield } from "lucide-react";

const kpis = [
  {
    label: "Total Investment",
    value: portfolioSummary.totalInvestment,
    format: "currency" as const,
    icon: Wallet,
  },
  {
    label: "Current Value",
    value: portfolioSummary.currentValue,
    format: "currency" as const,
    icon: BarChart3,
  },
  {
    label: "Overall Return",
    value: portfolioSummary.overallReturn,
    format: "percent" as const,
    icon: TrendingUp,
  },
  {
    label: "Risk Score",
    value: portfolioSummary.overallRiskScore,
    format: "score" as const,
    icon: Shield,
  },
];

function KPICard({
  label,
  value,
  format,
  icon: DefaultIcon,
  delay,
}: typeof kpis[0] & { delay: number }) {
  const [ref, inView] = useInView();

  const displayValue =
    format === "currency"
      ? formatCurrency(value)
      : format === "percent"
      ? `${value.toFixed(1)}%`
      : `${Math.round(value)}/10`;

  // 🎯 VALUE COMPARISON LOGIC (NO HARDCODED COLORS)
  let isPositive = true;
let isNeutral = label === "Total Investment";

if (!isNeutral) {
  if (format === "currency") {
    isPositive = value >= portfolioSummary.totalInvestment;
  } else if (format === "percent") {
    isPositive = value >= 0;
  } else if (format === "score") {
    isPositive = value <= 5;
  }
}

  const valueColor = isNeutral
  ? "text-foreground"
  : isPositive
  ? "text-gain"
  : "text-loss";

const iconColor = valueColor;
const iconBg = isNeutral ? "bg-muted/20" : isPositive ? "bg-gain/10" : "bg-loss/10";

  // 🎯 ICON LOGIC
  const Icon =
    format === "percent"
      ? isPositive
        ? TrendingUp
        : TrendingDown
      : DefaultIcon;

  return (
    <div
      ref={ref}
      className={`glass-card-hover p-5 ${inView ? "animate-in-view" : "opacity-0"}`}
      style={{ animationDelay: `${delay}s` }}
    >
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs text-muted-foreground uppercase tracking-wider font-medium">
          {label}
        </span>
        <div className={`w-8 h-8 rounded-lg ${iconBg} flex items-center justify-center`}>
          <Icon className={`w-4 h-4 ${iconColor}`} />
        </div>
      </div>

      <p className={`text-2xl font-bold number-font ${valueColor}`}>
        {displayValue}
      </p>
    </div>
  );
}

export default function KPICards() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {kpis.map((kpi, i) => (
        <KPICard key={kpi.label} {...kpi} delay={i * 0.1} />
      ))}
    </div>
  );
}