# 🤖 AI Customer Feedback Analyzer
> 100% Free · No API Keys · Runs Locally · 5 AI Agents

---

## 📁 Project Structure

```
ai-feedback-analyzer/
├── backend/
│   ├── main.py               ← FastAPI server
│   ├── orchestrator.py       ← Agentic pipeline controller
│   ├── agents/
│   │   ├── sentiment.py      ← RoBERTa sentiment analysis
│   │   ├── summarizer.py     ← BART-large-CNN summarization
│   │   ├── keywords.py       ← KeyBERT + YAKE + LDA + SpaCy
│   │   ├── categorizer.py    ← BART-MNLI zero-shot categories
│   │   └── recommender.py    ← Flan-T5 + rule engine
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── api/client.js
│   │   └── components/
│   │       ├── UploadScreen.jsx
│   │       ├── LoadingScreen.jsx
│   │       └── Dashboard.jsx
│   ├── index.html
│   └── package.json
└── sample_feedback.csv
```

---

## ⚙️ Setup

### Step 1 — Python environment (inside /backend)
```bash
python -m venv venv
source venv/bin/activate          # Windows: venv\Scripts\activate
pip install -r requirements.txt
python -m spacy download en_core_web_sm
```

### Step 2 — Run Backend
```bash
cd backend
uvicorn main:app --reload
# → http://localhost:8000
```

### Step 3 — React Frontend (inside /frontend)
```bash
npm install
npm run dev
# → http://localhost:5173
```

---

## 🚀 Usage

1. Open `http://localhost:5173`
2. Upload `sample_feedback.csv` (or your own CSV with a `text` column)
3. Wait for AI pipeline to complete (~2–5 min first run, ~40s after cache)
4. View full report: Sentiment · Summary · Keywords · Categories · Recommendations

---

## 🤖 AI Models Used (All Free)

| Agent | Model | Size |
|-------|-------|------|
| Sentiment | cardiffnlp/twitter-roberta-base-sentiment-latest | ~500MB |
| Summarizer | facebook/bart-large-cnn | ~1.6GB |
| Keywords | KeyBERT (all-MiniLM-L6-v2) | ~90MB |
| Categorizer | facebook/bart-large-mnli | ~1.6GB |
| Recommender | google/flan-t5-base | ~250MB |

> Models download automatically on first run and cache at `~/.cache/huggingface/`

---

## 📋 CSV Format

```csv
id,text
1,The app crashes every time I open it
2,Love the new dark mode
3,Customer support never responds
```
Only the `text` column is required.
