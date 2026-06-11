# orchestrator.py  ── Agentic Pipeline Controller
# Calls each AI agent in sequence, passes results between them.
# Each agent is independent — swap or extend any agent freely.

import time
from agents.sentiment   import analyze_sentiment
from agents.summarizer  import summarize
from agents.keywords    import extract_keywords
from agents.categorizer import categorize
from agents.recommender import recommend


def run_pipeline(texts: list[str]) -> dict:
    """
    Master pipeline. Runs all 5 AI agents in order:
      1. Sentiment Analysis
      2. AI Summarization
      3. Keyword Extraction
      4. Auto Categorization
      5. Recommendations

    Returns one unified result dict for the API to return.
    """
    start_total = time.time()
    timings     = {}

    print("\n🤖 AI Feedback Analyzer — Pipeline Starting")
    print(f"   Total entries: {len(texts)}\n")

    # ── Agent 1: Sentiment ──────────────────────────────────────────────────
    print("▶ Agent 1/5 — Sentiment Analysis (RoBERTa)")
    t0        = time.time()
    sentiment = analyze_sentiment(texts)
    timings["sentiment"] = round(time.time() - t0, 2)
    dist = sentiment["distribution"]
    print(f"   ✓ Done in {timings['sentiment']}s | "
          f"Pos:{dist.get('Positive',0)} Neu:{dist.get('Neutral',0)} Neg:{dist.get('Negative',0)}\n")

    # ── Agent 2: Summarizer ─────────────────────────────────────────────────
    print("▶ Agent 2/5 — AI Summarization (BART-large-CNN)")
    t0      = time.time()
    summary = summarize(texts, sentiment)
    timings["summarizer"] = round(time.time() - t0, 2)
    print(f"   ✓ Done in {timings['summarizer']}s\n")

    # ── Agent 3: Keywords ───────────────────────────────────────────────────
    print("▶ Agent 3/5 — Keyword Extraction (KeyBERT + YAKE + LDA)")
    t0       = time.time()
    keywords = extract_keywords(texts)
    timings["keywords"] = round(time.time() - t0, 2)
    top3 = [k["keyword"] for k in keywords["top_keywords"][:3]]
    print(f"   ✓ Done in {timings['keywords']}s | Top: {top3}\n")

    # ── Agent 4: Categorizer ────────────────────────────────────────────────
    print("▶ Agent 4/5 — Auto Categorization (BART-MNLI zero-shot)")
    t0         = time.time()
    categories = categorize(texts)
    timings["categorizer"] = round(time.time() - t0, 2)
    print(f"   ✓ Done in {timings['categorizer']}s | Cats: {categories['distribution']}\n")

    # ── Agent 5: Recommender ────────────────────────────────────────────────
    print("▶ Agent 5/5 — Recommendations (Flan-T5 + Rules)")
    t0   = time.time()
    recs = recommend(sentiment, categories, keywords, summary)
    timings["recommender"] = round(time.time() - t0, 2)
    print(f"   ✓ Done in {timings['recommender']}s | {len(recs)} actions generated\n")

    total_time = round(time.time() - start_total, 2)
    print(f"✅ Pipeline complete in {total_time}s\n")

    return {
        "total_feedback":  len(texts),
        "pipeline_time_s": total_time,
        "agent_timings":   timings,
        "sentiment":       sentiment,
        "summary":         summary,
        "keywords":        keywords,
        "categories":      categories,
        "recommendations": recs,
    }
