# agents/summarizer.py
# Model: facebook/bart-large-cnn
# FREE - runs locally, ~1.6GB download on first run

from transformers import pipeline
from collections import defaultdict

_pipe = None  # lazy load


def _get_pipe():
    global _pipe
    if _pipe is None:
        print("    [Summarizer] Loading BART-large-CNN model (~1.6GB)...")
        _pipe = pipeline(
            "summarization",
            model="facebook/bart-large-cnn",
            truncation=True,
        )
    return _pipe


def _chunk(texts: list[str], max_chars: int = 2500) -> list[str]:
    """Combine texts into chunks that fit BART's context window."""
    chunks, current, count = [], [], 0
    for t in texts:
        current.append(t)
        count += len(t)
        if count >= max_chars:
            chunks.append(" ".join(current))
            current, count = [], 0
    if current:
        chunks.append(" ".join(current))
    return chunks


def summarize(texts: list[str], sentiment: dict) -> dict:
    """
    Produces:
    - overall_summary  : abstract summary of all feedback
    - by_sentiment     : separate summaries per Positive/Negative/Neutral group
    - key_themes       : short bullet themes extracted from summary
    """
    pipe = _get_pipe()

    # ── Overall summary ────────────────────────────────────────────────────
    chunks  = _chunk(texts)
    parts   = []
    for chunk in chunks[:2]:          # cap at 2 chunks for speed
        out = pipe(chunk, max_length=130, min_length=30, do_sample=False)
        parts.append(out[0]["summary_text"])
    overall = " ".join(parts)

    # ── Per-sentiment group summaries ───────────────────────────────────────
    groups = defaultdict(list)
    for entry in sentiment.get("entries", []):
        groups[entry["sentiment"]].append(entry["text"])

    by_sentiment = {}
    for label, group_texts in groups.items():
        if len(group_texts) < 2:
            by_sentiment[label] = group_texts[0] if group_texts else ""
            continue
        chunk = " ".join(group_texts)[:2000]
        out   = pipe(chunk, max_length=80, min_length=20, do_sample=False)
        by_sentiment[label] = out[0]["summary_text"]

    # ── Quick theme extraction (sentence split) ────────────────────────────
    raw_themes = [s.strip() for s in overall.replace(".", ".\n").split("\n") if len(s.strip()) > 15]
    themes     = raw_themes[:4]

    return {
        "overall_summary": overall,
        "by_sentiment":    by_sentiment,
        "key_themes":      themes,
        "total_analyzed":  len(texts),
    }
