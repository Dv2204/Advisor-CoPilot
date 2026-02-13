portfolio_data = {
    "advisor": {
        "name": "Anshu Sharma",
        "firm": "ABC Wealth Advisors"
    },

    "marketContext": {
        "interestRates": "Rising",
        "inflation": "Moderate",
        "equityOutlook": "Neutral",
        "currencyTrend": "Weak INR",
        "oilPrices": "Volatile"
    },

    "clients": [

        {
            "clientId": "C1",
            "name": "Rajesh Kumar",
            "riskProfile": "Moderate",

            "financialProfile": {
                "horizonYears": 10,
                "goals": ["Retirement", "Wealth Growth"],
                "monthlyInvestment": 50000
            },

            "portfolio": [
                {"fund":"HDFC Large Cap Fund","assetClass":"Equity","category":"Large Cap","rating":4,"risk":"Moderate","invested":600000,"currentValue":684000,"xirr":13.8,"expenseRatio":0.8},
                {"fund":"SBI Small Cap Fund","assetClass":"Equity","category":"Small Cap","rating":5,"risk":"High","invested":500000,"currentValue":610000,"xirr":21,"expenseRatio":1.0},
                {"fund":"ICICI Corporate Bond Fund","assetClass":"Debt","category":"Corporate Bond","rating":4,"risk":"Low","invested":400000,"currentValue":430000,"xirr":7,"expenseRatio":0.4},
                {"fund":"Nippon Gold ETF","assetClass":"Commodity","category":"Gold","rating":4,"risk":"Moderate","invested":300000,"currentValue":335000,"xirr":11,"expenseRatio":0.5},
                {"fund":"Nasdaq 100 ETF","assetClass":"Equity","category":"International","rating":4,"risk":"High","invested":300000,"currentValue":360000,"xirr":18,"expenseRatio":0.7}
            ]
        },

        {
            "clientId": "C2",
            "name": "Neha Sharma",
            "riskProfile": "Aggressive",
            "financialProfile": {"horizonYears": 15,"goals":["Wealth Growth"]},
            "portfolio": [
                {"fund":"Axis Midcap Fund","assetClass":"Equity","category":"Midcap","rating":4,"risk":"Moderate","invested":500000,"currentValue":600000,"xirr":18,"expenseRatio":0.9},
                {"fund":"ICICI Tech Fund","assetClass":"Equity","category":"Technology","rating":4,"risk":"High","invested":400000,"currentValue":520000,"xirr":22,"expenseRatio":1.1},
                {"fund":"Kotak Banking ETF","assetClass":"Equity","category":"Banking","rating":4,"risk":"Moderate","invested":350000,"currentValue":390000,"xirr":13,"expenseRatio":0.6},
                {"fund":"PGIM Global Equity","assetClass":"Equity","category":"Global","rating":4,"risk":"High","invested":300000,"currentValue":350000,"xirr":16,"expenseRatio":0.9}
            ]
        },

        {
            "clientId": "C3",
            "name": "Amit Verma",
            "riskProfile": "Conservative",
            "financialProfile": {"horizonYears": 5,"goals":["Capital Preservation"]},
            "portfolio": [
                {"fund":"HDFC Short Term Debt","assetClass":"Debt","category":"Debt","rating":4,"risk":"Low","invested":600000,"currentValue":640000,"xirr":6,"expenseRatio":0.35},
                {"fund":"SBI Dynamic Bond","assetClass":"Debt","category":"Bond","rating":4,"risk":"Low","invested":500000,"currentValue":540000,"xirr":7,"expenseRatio":0.5},
                {"fund":"Gold ETF","assetClass":"Commodity","category":"Gold","rating":4,"risk":"Moderate","invested":300000,"currentValue":330000,"xirr":10,"expenseRatio":0.5}
            ]
        },

        {
            "clientId": "C4",
            "name": "Priya Mehta",
            "riskProfile": "Balanced",
            "financialProfile": {"horizonYears": 8,"goals":["Child Education"]},
            "portfolio": [
                {"fund":"UTI Nifty Index","assetClass":"Equity","category":"Index","rating":4,"risk":"Moderate","invested":400000,"currentValue":200000,"xirr":-50,"expenseRatio":0.3},
                {"fund":"Corporate Bond Fund","assetClass":"Debt","category":"Bond","rating":4,"risk":"Low","invested":350000,"currentValue":370000,"xirr":6,"expenseRatio":0.4},
                {"fund":"Silver ETF","assetClass":"Commodity","category":"Silver","rating":4,"risk":"Moderate","invested":200000,"currentValue":23000,"xirr":-12,"expenseRatio":0.6}
            ]
        }
    ]
}
