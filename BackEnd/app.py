import streamlit as st, tempfile, os

from portfolio_data import portfolio_data
from news_loader import load_news
from prompt_builder import build_prompt
from ai_client import get_ai_client
from ai_analysis import run_ai, extract_json_safe
from dataframes import fund_df, summary_df, rebalance_df, news_df
from charts import allocation_pie, risk_return, rebalance_bar, risk_gauge
from test import dump_to_ts
from pathlib import Path

st.title("Advisor Copilot")

# Client selection
clients = portfolio_data["clients"]
idx = st.selectbox("Select Client",
                   range(len(clients)),
                   format_func=lambda i: f"{clients[i]['name']} ({clients[i]['riskProfile']})")
client = clients[idx]

news_text = Path("D:/Hackathn_fnz/Adivsor-AI/news.txt").read_text(encoding="utf-8")

if st.button("Run Analysis"):
    ai = get_ai_client()
    prompt = build_prompt(portfolio_data, client, news_text)

    # Show a modern loading spinner with message
    with st.spinner("🤖 Analyzing portfolio, assessing risks, and generating insights… This may take a few seconds."):
        raw = run_ai(prompt, ai)
    print(raw)
    ai_data = extract_json_safe(raw)
    #print(ai_data)
    if not ai_data:
        st.error("Invalid AI output")
        st.stop()
    #print(client)
    dump_to_ts(ai_data,client["name"])

