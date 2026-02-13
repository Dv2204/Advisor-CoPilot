import json
import re
from pathlib import Path

def to_ts_object(obj, indent=2):
    json_str = json.dumps(obj, indent=indent)
    # Remove quotes from object keys
    json_str = re.sub(r'"(\w+)":', r'\1:', json_str)
    return json_str

def remove_client_id(obj):
    if isinstance(obj, list):
        return [remove_client_id(item) for item in obj]
    elif isinstance(obj, dict):
        return {k: remove_client_id(v) for k, v in obj.items() if k != "clientId"}
    return obj

def dump_to_ts(ai_data: dict, clientName:str, output_path: str = "D:\Advisor-CoPilot\FrontEnd\src\data\portfolioData.ts"):
    client = ai_data.get("clientsAnalytics", [{}])[0]
    funds = remove_client_id(ai_data.get("fundAnalytics", []))
    portfolio = remove_client_id(ai_data.get("portfolioSummary", {}))
    news = remove_client_id(ai_data.get("newsImpactAnalysis", []))
    rebalance = remove_client_id(ai_data.get("rebalancingStrategy", []))
    performance = remove_client_id(ai_data.get("performanceInsights", []))
    scenarios = remove_client_id(ai_data.get("scenarioAnalysis", []))
    goals = remove_client_id(ai_data.get("goalAlignment", []))
    new_funds = remove_client_id(ai_data.get("newFundSuggestions", []))
    alerts = remove_client_id(ai_data.get("advisorAlerts", []))
    insights = ai_data.get("portfolioInsights", "")
    rationale = ai_data.get("rationale", "")

    ts_content = f"""export const clientAnalytics = {{
  clientId: "{clientName}",
  riskProfile: "{client.get("riskProfile", "")}",
  portfolioScore: {client.get("portfolioScore", 0)},
  expectedReturn: {client.get("expectedReturn", 0)},
  riskLevel: "{client.get("riskLevel", "")}",
  diversificationScore: {client.get("diversificationScore", 0)},
  goalReadinessScore: {client.get("goalReadinessScore", 0)},
}};

export const fundAnalytics = {to_ts_object(funds)};

export const portfolioSummary = {to_ts_object(portfolio)};

export const newsImpactAnalysis = {to_ts_object(news)};

export const rebalancingStrategy = {to_ts_object(rebalance)};

export const performanceInsights = {to_ts_object(performance)};

export const scenarioAnalysis = {to_ts_object(scenarios)};

export const goalAlignment = {to_ts_object(goals)};

export const newFundSuggestions = {to_ts_object(new_funds)};

export const advisorAlerts = {to_ts_object(alerts)};

export const portfolioInsightsText = {{
  insight: "{insights}",
  rationale: "{rationale}",
}};

export const CHART_COLORS = {{
  Equity: "hsl(217, 91%, 60%)",
  Debt: "hsl(142, 71%, 45%)",
  Commodity: "hsl(38, 92%, 50%)",
  International: "hsl(280, 67%, 60%)",
}};

export const formatCurrency = (value: number): string => {{
  return new Intl.NumberFormat("en-IN", {{
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }}).format(value);
}};
"""

    Path(output_path).write_text(ts_content, encoding="utf-8")
    print(f"✅ location.ts written to {output_path}")

    import webbrowser
    webbrowser.open_new_tab("http://localhost:8080/")
