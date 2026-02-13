export const clientAnalytics = {
  clientId: "Amit Verma",
  riskProfile: "Conservative",
  portfolioScore: 7,
  expectedReturn: 6.5,
  riskLevel: "Low",
  diversificationScore: 8,
  goalReadinessScore: 80,
};

export const fundAnalytics = [
  {
    fund: "HDFC Short Term Debt",
    assetClass: "Debt",
    category: "Debt",
    geography: "India",
    riskLevel: "Low",
    rating: 4,
    investmentAmount: 600000,
    currentValue: 640000,
    xirr: 6,
    expenseRatio: 0.35
  },
  {
    fund: "SBI Dynamic Bond",
    assetClass: "Debt",
    category: "Bond",
    geography: "India",
    riskLevel: "Low",
    rating: 4,
    investmentAmount: 500000,
    currentValue: 540000,
    xirr: 7,
    expenseRatio: 0.5
  },
  {
    fund: "Gold ETF",
    assetClass: "Commodity",
    category: "Gold",
    geography: "Global",
    riskLevel: "Moderate",
    rating: 4,
    investmentAmount: 300000,
    currentValue: 330000,
    xirr: 10,
    expenseRatio: 0.5
  }
];

export const portfolioSummary = {
  totalInvestment: 1400000,
  currentValue: 1510000,
  overallReturn: 7.5,
  overallRiskScore: 5,
  assetAllocation: {
    Equity: 0,
    Debt: 80,
    Commodity: 20,
    International: 0
  }
};

export const newsImpactAnalysis = [
  {
    headline: "Reserve Bank of India indicated the possibility of interest rate hikes",
    sentiment: "Negative",
    impactedAssetClass: "Debt",
    impactedFunds: [
      "HDFC Short Term Debt",
      "SBI Dynamic Bond"
    ],
    impactSeverity: "Moderate",
    advisorActionHint: "Monitor interest rates and adjust debt portfolio accordingly"
  },
  {
    headline: "Gold prices increased amid geopolitical tensions",
    sentiment: "Positive",
    impactedAssetClass: "Commodity",
    impactedFunds: [
      "Gold ETF"
    ],
    impactSeverity: "Low",
    advisorActionHint: "Consider increasing allocation to gold as a hedge against uncertainty"
  }
];

export const rebalancingStrategy = [
  {
    fund: "HDFC Short Term Debt",
    currentAllocation: 40,
    recommendedAllocation: 35,
    action: "Reduce",
    reason: "Interest rate hike concerns",
    confidenceScore: 70
  },
  {
    fund: "Gold ETF",
    currentAllocation: 20,
    recommendedAllocation: 25,
    action: "Increase",
    reason: "Geopolitical tensions and gold price increase",
    confidenceScore: 80
  }
];

export const performanceInsights = [
  {
    fund: "HDFC Short Term Debt",
    performanceStatus: "Stable",
    riskFlag: "Low",
    costEfficiency: "High",
    insight: "The fund has performed in line with expectations, with low risk and high cost efficiency"
  },
  {
    fund: "SBI Dynamic Bond",
    performanceStatus: "Outperformer",
    riskFlag: "Low",
    costEfficiency: "Moderate",
    insight: "The fund has outperformed its benchmark, but has moderate cost efficiency"
  },
  {
    fund: "Gold ETF",
    performanceStatus: "Outperformer",
    riskFlag: "Moderate",
    costEfficiency: "High",
    insight: "The fund has outperformed its benchmark, with moderate risk and high cost efficiency"
  }
];

export const scenarioAnalysis = [
  {
    scenario: "Market crash",
    portfolioImpact: "Moderate",
    vulnerableFunds: [
      "Gold ETF"
    ],
    suggestedStrategy: "Reduce allocation to gold and increase cash holdings"
  },
  {
    scenario: "Inflation spike",
    portfolioImpact: "High",
    vulnerableFunds: [
      "HDFC Short Term Debt",
      "SBI Dynamic Bond"
    ],
    suggestedStrategy: "Increase allocation to inflation-indexed bonds and reduce allocation to traditional debt funds"
  }
];

export const goalAlignment = [
  {
    goal: "Capital Preservation",
    readinessPercent: 80,
    riskToGoal: "Low",
    suggestedAction: "Monitor portfolio and adjust as needed to maintain low risk profile"
  }
];

export const newFundSuggestions = [
  {
    fundName: "Franklin India Ultra Short Bond Fund",
    category: "Debt",
    portfolioRole: "Low-risk debt allocation",
    riskLevel: "Low",
    reason: "To maintain low risk profile and generate regular income"
  },
  {
    fundName: "ICICI Prudential Long Term Equity Fund",
    category: "Equity",
    portfolioRole: "Long-term growth allocation",
    riskLevel: "High",
    reason: "To generate long-term growth and diversify portfolio"
  }
];

export const advisorAlerts = [
  {
    alertType: "Interest rate hike",
    severity: "Moderate",
    message: "Monitor interest rates and adjust debt portfolio accordingly"
  },
  {
    alertType: "Geopolitical tensions",
    severity: "Low",
    message: "Consider increasing allocation to gold as a hedge against uncertainty"
  }
];

export const portfolioInsightsText = {
  insight: "The portfolio has a low risk profile, with a moderate return expectation. The debt allocation is high, with a mix of short-term and long-term debt funds. The gold ETF provides a hedge against uncertainty and inflation. The portfolio is well-diversified, with a mix of asset classes and categories. However, the portfolio is vulnerable to interest rate hikes and geopolitical tensions.",
  rationale: "The portfolio is designed to meet the client's capital preservation goal, with a low risk profile and moderate return expectation. The debt allocation is high to generate regular income and maintain low risk. The gold ETF provides a hedge against uncertainty and inflation. The portfolio is well-diversified to minimize risk and maximize returns.",
};

export const CHART_COLORS = {
  Equity: "hsl(217, 91%, 60%)",
  Debt: "hsl(142, 71%, 45%)",
  Commodity: "hsl(38, 92%, 50%)",
  International: "hsl(280, 67%, 60%)",
};

export const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
};
