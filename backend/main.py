# main.py  ── FastAPI Application
# Run with:  uvicorn main:app --reload

from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from orchestrator import run_pipeline
import pandas as pd
import io

app = FastAPI(
    title="AI Customer Feedback Analyzer",
    description="5-agent AI pipeline: Sentiment | Summary | Keywords | Categories | Recommendations",
    version="1.0.0",
)

# Allow React frontend (localhost:5173) to call this API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def root():
    return {
        "message": "AI Feedback Analyzer API running",
        "docs":    "http://localhost:8000/docs",
        "analyze": "POST /analyze  (multipart CSV upload)",
    }


@app.post("/analyze")
async def analyze(file: UploadFile = File(...)):
    """
    Upload a CSV file with a 'text' column.
    Returns full analysis report as JSON.
    """
    # ── Validate file ──────────────────────────────────────────────────────
    if not file.filename.endswith(".csv"):
        raise HTTPException(status_code=400, detail="Only .csv files are supported.")

    contents = await file.read()

    try:
        df = pd.read_csv(io.BytesIO(contents))
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Could not parse CSV: {str(e)}")

    if "text" not in df.columns:
        raise HTTPException(
            status_code=400,
            detail="CSV must have a column named 'text'. "
                   f"Found columns: {list(df.columns)}",
        )

    texts = df["text"].dropna().astype(str).tolist()

    if len(texts) == 0:
        raise HTTPException(status_code=400, detail="No feedback entries found in the file.")

    # ── Run AI Pipeline ────────────────────────────────────────────────────
    result = run_pipeline(texts)
    return result


@app.get("/health")
def health():
    return {"status": "ok"}
