# agents/keywords.py
# Libraries: KeyBERT + YAKE + Gensim LDA + SpaCy NER
# ALL FREE - open source, no API needed

from keybert import KeyBERT
import yake
from gensim import corpora, models
from gensim.utils import simple_preprocess
import spacy
import re

# ── Load models once ────────────────────────────────────────────────────────
_nlp      = None
_kb_model = None


def _get_nlp():
    global _nlp
    if _nlp is None:
        print("    [Keywords] Loading SpaCy model...")
        _nlp = spacy.load("en_core_web_sm")
    return _nlp


def _get_kb():
    global _kb_model
    if _kb_model is None:
        print("    [Keywords] Loading KeyBERT (all-MiniLM-L6-v2 ~90MB)...")
        _kb_model = KeyBERT("all-MiniLM-L6-v2")
    return _kb_model


# ── Sub-functions ────────────────────────────────────────────────────────────

def _keybert_extract(combined: str) -> list[tuple]:
    kb = _get_kb()
    return kb.extract_keywords(
        combined,
        keyphrase_ngram_range=(1, 2),
        stop_words="english",
        top_n=12,
    )


def _yake_extract(combined: str) -> list[tuple]:
    extractor = yake.KeywordExtractor(lan="en", n=2, dedupLim=0.9, top=12)
    raw = extractor.extract_keywords(combined)
    # YAKE: lower score = more important → invert so higher = better
    return [(kw, round(1 - score, 4)) for kw, score in raw]


def _lda_topics(texts: list[str], n_topics: int = 4) -> list[dict]:
    processed  = [simple_preprocess(t, deacc=True) for t in texts]
    dictionary = corpora.Dictionary(processed)
    dictionary.filter_extremes(no_below=2, no_above=0.8)
    corpus = [dictionary.doc2bow(doc) for doc in processed]
    if len(corpus) < 3:
        return []
    lda = models.LdaModel(
        corpus, num_topics=n_topics,
        id2word=dictionary, passes=10, random_state=42,
    )
    topics = []
    for idx, topic in lda.print_topics(-1, num_words=5):
        words = re.findall(r'"(\w+)"', topic)
        topics.append({"topic_id": idx + 1, "words": words})
    return topics


def _ner_extract(texts: list[str]) -> dict:
    nlp      = _get_nlp()
    entities = {"PRODUCT": set(), "ORG": set()}
    for text in texts[:60]:
        for ent in nlp(text).ents:
            if ent.label_ in entities:
                entities[ent.label_].add(ent.text.strip())
    return {k: list(v)[:10] for k, v in entities.items()}


# ── Main function ─────────────────────────────────────────────────────────────

def extract_keywords(texts: list[str]) -> dict:
    """
    Combines KeyBERT + YAKE for top keyphrases,
    LDA for hidden topic clusters,
    SpaCy NER for product/org mentions.
    """
    combined = " ".join(texts)[:6000]

    kb_kws   = _keybert_extract(combined)
    yake_kws = _yake_extract(combined)

    # Merge: KeyBERT wins on duplicates
    merged = {kw.lower(): round(sc, 4) for kw, sc in kb_kws}
    for kw, sc in yake_kws:
        if kw.lower() not in merged:
            merged[kw.lower()] = sc

    top_keywords = sorted(
        [{"keyword": k, "score": s} for k, s in merged.items()],
        key=lambda x: x["score"],
        reverse=True,
    )[:15]

    return {
        "top_keywords": top_keywords,
        "lda_topics":   _lda_topics(texts),
        "entities":     _ner_extract(texts),
    }
