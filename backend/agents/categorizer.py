# agents/categorizer.py
# Model: facebook/bart-large-mnli  (zero-shot classification)
# FREE - runs locally, ~1.6GB download on first run
# No training data needed — just define category labels

from transformers import pipeline
from collections import Counter

_clf = None  # lazy load

CATEGORIES = [
    "Bug Report",
    "Billing and Payment",
    "Customer Support",
    "Feature Request",
    "App Performance",
    "User Interface",
    "Shipping and Delivery",
    "Account Management",
    "General Feedback",
]


def _get_clf():
    global _clf
    if _clf is None:
        print("    [Categorizer] Loading BART-large-MNLI (~1.6GB)...")
        _clf = pipeline(
            "zero-shot-classification",
            model="facebook/bart-large-mnli",
        )
    return _clf


def categorize(texts: list[str]) -> dict:
    """
    Assigns each feedback text to the most relevant business category.
    Returns per-entry results + distribution count.
    """
    clf     = _get_clf()
    results = []

    for text in texts:
        if not text or not text.strip():
            continue

        out = clf(text[:512], candidate_labels=CATEGORIES, multi_label=False)

        # Build full scores dict
        all_scores = {
            label: round(score, 3)
            for label, score in zip(out["labels"], out["scores"])
        }

        results.append({
            "text":       text,
            "category":   out["labels"][0],
            "confidence": round(out["scores"][0], 3),
            "all_scores": all_scores,
        })

    dist = dict(Counter(r["category"] for r in results))

    return {
        "entries":      results,
        "distribution": dist,
        "categories":   CATEGORIES,
    }
