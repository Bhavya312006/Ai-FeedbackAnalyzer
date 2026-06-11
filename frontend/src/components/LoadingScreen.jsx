// src/components/LoadingScreen.jsx

const P = { bg: '#0B0F1A', accent: '#38BDF8', text: '#E2E8F0', muted: '#64748B' }

const STAGES = [
  { icon: '😊', label: 'Sentiment Analysis',  model: 'RoBERTa' },
  { icon: '📝', label: 'AI Summarization',     model: 'BART-large-CNN' },
  { icon: '🔑', label: 'Keyword Extraction',   model: 'KeyBERT + YAKE' },
  { icon: '🗂️', label: 'Categorization',       model: 'BART-MNLI' },
  { icon: '💡', label: 'Recommendations',      model: 'Flan-T5' },
]

export default function LoadingScreen({ stage = 0 }) {
  return (
    <div style={{
      minHeight: '100vh', background: P.bg,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      flexDirection: 'column', gap: 32, padding: 24,
    }}>
      {/* Spinner */}
      <div style={{
        width: 56, height: 56,
        border: `3px solid ${P.accent}30`,
        borderTopColor: P.accent,
        borderRadius: '50%',
        animation: 'spin 0.9s linear infinite',
      }} />

      <div style={{ textAlign: 'center' }}>
        <div style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: 20, fontWeight: 700, color: P.text, marginBottom: 6,
        }}>
          Running AI Pipeline…
        </div>
        <div style={{ fontSize: 13, color: P.muted }}>
          Models load from local cache after first download
        </div>
      </div>

      {/* Agent progress list */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, minWidth: 280 }}>
        {STAGES.map((s, i) => {
          const done    = i < stage
          const active  = i === stage
          return (
            <div key={s.label} style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '10px 16px',
              background: active ? `${P.accent}12` : 'transparent',
              border: `1px solid ${active ? P.accent + '40' : 'transparent'}`,
              borderRadius: 8, transition: 'all 0.3s',
            }}>
              <div style={{
                width: 10, height: 10, borderRadius: '50%', flexShrink: 0,
                background: done ? '#34D399' : active ? P.accent : '#1F2B42',
                animation: active ? 'pulse 1.2s ease infinite' : 'none',
                boxShadow: active ? `0 0 8px ${P.accent}` : 'none',
              }} />
              <div style={{ flex: 1 }}>
                <div style={{
                  fontSize: 13, fontWeight: 500,
                  color: done ? '#34D399' : active ? P.text : P.muted,
                }}>
                  {s.icon} {s.label}
                </div>
                <div style={{ fontSize: 11, color: P.muted, fontFamily: "'DM Mono', monospace" }}>
                  {s.model}
                </div>
              </div>
              {done   && <span style={{ fontSize: 13, color: '#34D399' }}>✓</span>}
              {active && <span style={{ fontSize: 11, color: P.accent }}>Running…</span>}
            </div>
          )
        })}
      </div>
    </div>
  )
}
