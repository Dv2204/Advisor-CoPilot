import HeaderBar from "@/components/dashboard/HeaderBar";
import KPICards from "@/components/dashboard/KPICards";
import AssetAllocation from "@/components/dashboard/AssetAllocation";
import FundAnalyticsTable from "@/components/dashboard/FundAnalyticsTable";
import PerformanceInsightsSection from "@/components/dashboard/PerformanceInsights";
import NewsImpact from "@/components/dashboard/NewsImpact";
import RebalancingStrategy from "@/components/dashboard/RebalancingStrategy";
import GoalAlignmentSection from "@/components/dashboard/GoalAlignment";
import ScenarioAnalysisSection from "@/components/dashboard/ScenarioAnalysis";
import AdvisorAlerts from "@/components/dashboard/AdvisorAlerts";
import PortfolioInsights from "@/components/dashboard/PortfolioInsights";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        <HeaderBar />

        <KPICards />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2">
            <FundAnalyticsTable />
          </div>
          <AssetAllocation />
        </div>

        <PerformanceInsightsSection />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <NewsImpact />
          <RebalancingStrategy />
        </div>

        <GoalAlignmentSection />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ScenarioAnalysisSection />
          <AdvisorAlerts />
        </div>

        <PortfolioInsights />

        <footer className="text-center py-4">
          <p className="text-xs text-muted-foreground">Portfolio Analysis Dashboard · Data as of Feb 2026</p>
        </footer>
      </div>
    </div>
  );
};

export default Index;
