# agents/recommender.py
# Model: google/flan-t5-base  (free open-source instruction LLM)
# FREE - runs locally, ~250MB download on first run
# Also includes a rule-based priority + team routing engine

from transformers import pipeline

_flan = None  # lazy load


def _get_flan():
    global _flan
    if _flan is None:
        print("    [Recommender] Loading Flan-T5-base (~250MB)...")
        _flan = pipeline(
            "text2text-generation",
            model="google/flan-t5-base",
            max_new_tokens=120,
        )
    return _flan


# ── Rule tables ──────────────────────────────────────────────────────────────

PRIORITY_MAP = {
    "Bug Report":           "Critical",
    "Billing and Payment":  "Critical",
    "App Performance":      "High",
    "Customer Support":     "High",
    "Shipping and Delivery":"High",
    "User Interface":       "Medium",
    "Account Management":   "Medium",
    "Feature Request":      "Low",
    "General Feedback":     "Low",
}

TEAM_MAP = {
    "Bug Report":           "Engineering",
    "Billing and Payment":  "Finance & Support",
    "App Performance":      "Engineering",
    "Customer Support":     "Support",
    "Shipping and Delivery":"Operations",
    "User Interface":       "Product & Design",
    "Account Management":   "Engineering",
    "Feature Request":      "Product",
    "General Feedback":     "Product",
}

TIMELINE_MAP = {
    "Critical": "Immediate (24–48 hrs)",
    "High":     "This Sprint",
    "Medium":   "This Quarter",
    "Low":      "Backlog",
}


def recommend(
    sentiment:  dict,
    categories: dict,
    keywords:   dict,
    summary:    dict,
) -> list[dict]:
    """
    Generates 5 prioritized recommendations:
    - Flan-T5 writes the specific action text
    - Rules assign priority, team, timeline
    """
    flan = _get_flan()

    dist     = categories.get("distribution", {})
    sent_pct = sentiment.get("percentages", {})
    neg_pct  = sent_pct.get("Negative", 0)
    top_kws  = [k["keyword"] for k in keywords.get("top_keywords", [])[:5]]
    kw_str   = ", ".join(top_kws) if top_kws else "various issues"

    # Sort categories by count (most reported first)
    sorted_cats = sorted(dist.items(), key=lambda x: x[1], reverse=True)[:5]

    recommendations = []
    for cat, count in sorted_cats:
        priority = PRIORITY_MAP.get(cat, "Medium")
        team     = TEAM_MAP.get(cat, "Product")
        timeline = TIMELINE_MAP.get(priority, "This Quarter")

        # Ask Flan-T5 for a specific, actionable recommendation
        prompt = (
            f"You are a product manager. "
            f"Customer feedback category: {cat}. "
            f"Number of complaints: {count}. "
            f"Negative sentiment: {neg_pct}%. "
            f"Key topics mentioned: {kw_str}. "
            f"Provide one specific, actionable recommendation to fix this issue."
        )

        try:
            out    = flan(prompt)[0]["generated_text"].strip()
            action = out if len(out) > 10 else f"Review and address {cat.lower()} issues reported by {count} users."
        except Exception:
            action = f"Review and address {cat.lower()} issues reported by {count} users."

        recommendations.append({
            "rank":     len(recommendations) + 1,
            "category": cat,
            "count":    count,
            "priority": priority,
            "team":     team,
            "action":   action,
            "timeline": timeline,
        })

    return recommendations
