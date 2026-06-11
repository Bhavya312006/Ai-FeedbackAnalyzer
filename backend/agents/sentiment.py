# agents/sentiment.py  — FIXED VERSION
from transformers import pipeline
from collections import Counter

_pipe = None

def _get_pipe():
    global _pipe
    if _pipe is None:
        print("    [Sentiment] Loading RoBERTa model...")
        _pipe = pipeline(
            "text-classification",
            model="cardiffnlp/twitter-roberta-base-sentiment-latest",
            return_all_scores=True,
            truncation=True,
            max_length=512,
        )
    return _pipe

# Handles BOTH old-style LABEL_0/1/2 AND new-style positive/negative/neutral
def _normalize_label(label: str) -> str:
    label = label.lower().strip()
    mapping = {
        "label_0":  "Negative",
        "label_1":  "Neutral",
        "label_2":  "Positive",
        "negative": "Negative",
        "neutral":  "Neutral",
        "positive": "Positive",
    }
    return mapping.get(label, label.capitalize())


def analyze_sentiment(texts: list[str]) -> dict:
    pipe    = _get_pipe()
    results = []

    for text in texts:
        if not text or not text.strip():
            continue

        raw        = pipe(text[:512])[0]
        top        = max(raw, key=lambda x: x["score"])
        label      = _normalize_label(top["label"])
        confidence = round(top["score"], 3)

        all_scores = {
            _normalize_label(s["label"]): round(s["score"], 3)
            for s in raw
        }

        results.append({
            "text":       text,
            "sentiment":  label,
            "confidence": confidence,
            "all_scores": all_scores,
        })

    total = len(results)
    dist  = dict(Counter(r["sentiment"] for r in results))
    pct   = {k: round(v / total * 100, 1) for k, v in dist.items()} if total else {}

    return {
        "entries":      results,
        "distribution": dist,
        "percentages":  pct,
        "total":        total,
    }