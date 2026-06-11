// src/components/UploadScreen.jsx
import { useRef, useState } from 'react'

const P = {
  bg: '#0B0F1A', surface: '#111827', card: '#161D2E',
  border: '#1F2B42', accent: '#38BDF8', green: '#34D399',
  text: '#E2E8F0', muted: '#64748B',
}

export default function UploadScreen({ onFile, onDemo }) {
  const inputRef = useRef()
  const [drag, setDrag] = useState(false)

  const handleChange = (e) => { if (e.target.files[0]) onFile(e.target.files[0]) }

  const handleDrop = (e) => {
    e.preventDefault(); setDrag(false)
    const f = e.dataTransfer.files[0]
    if (f && f.name.endsWith('.csv')) onFile(f)
  }

  return (
    <div style={{
      minHeight: '100vh', background: P.bg,
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      padding: 24, animation: 'fadeUp 0.5s ease',
    }}>
      {/* Glow orb */}
      <div style={{
        position: 'fixed', top: -120, left: '50%', transform: 'translateX(-50%)',
        width: 500, height: 300,
        background: `radial-gradient(ellipse, ${P.accent}18 0%, transparent 70%)`,
        pointerEvents: 'none',
      }} />

      <div style={{ textAlign: 'center', maxWidth: 540, position: 'relative' }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          background: `${P.green}15`, border: `1px solid ${P.green}40`,
          borderRadius: 20, padding: '4px 14px', marginBottom: 24,
          fontSize: 12, color: P.green, fontFamily: "'DM Mono', monospace",
          letterSpacing: '0.06em',
        }}>
          ● 100% FREE · NO API KEYS · RUNS LOCALLY
        </div>

        <h1 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: 'clamp(28px, 5vw, 42px)',
          fontWeight: 900, color: P.text,
          lineHeight: 1.15, marginBottom: 14, letterSpacing: '-0.02em',
        }}>
          AI Customer Feedback<br />
          <span style={{ color: P.accent }}>Intelligence Analyzer</span>
        </h1>

        <p style={{
          color: P.muted, fontSize: 14, lineHeight: 1.8, marginBottom: 36,
        }}>
          Upload customer feedback CSV → 5 AI agents analyze it →<br />
          Get a professional report with sentiment, keywords, categories & actions.
        </p>

        {/* Drop zone */}
        <div
          onClick={() => inputRef.current.click()}
          onDragOver={(e) => { e.preventDefault(); setDrag(true) }}
          onDragLeave={() => setDrag(false)}
          onDrop={handleDrop}
          style={{
            border: `2px dashed ${drag ? P.accent : P.border}`,
            borderRadius: 16, padding: '40px 32px',
            background: drag ? `${P.accent}08` : '#0D1525',
            cursor: 'pointer', marginBottom: 16,
            transition: 'all 0.2s',
          }}
        >
          <div style={{ fontSize: 36, marginBottom: 10 }}>📂</div>
          <p style={{ color: P.text, fontSize: 14, fontWeight: 500, marginBottom: 4 }}>
            Drop your <code style={{ color: P.accent, background: `${P.accent}15`, padding: '1px 6px', borderRadius: 4 }}>.csv</code> file here
            {' '}or <span style={{ color: P.accent, textDecoration: 'underline' }}>browse</span>
          </p>
          <p style={{ color: P.muted, fontSize: 12, marginTop: 6 }}>
            Needs a column named <strong style={{ color: P.text }}>text</strong>
          </p>
          <input ref={inputRef} type="file" accept=".csv" onChange={handleChange} style={{ display: 'none' }} />
        </div>

        <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
          <button onClick={() => inputRef.current.click()} style={{
            background: `linear-gradient(135deg, ${P.accent}, #0EA5E9)`,
            color: '#0B0F1A', border: 'none', borderRadius: 8,
            padding: '11px 28px', fontSize: 14, fontWeight: 700,
            cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
          }}>
            Upload CSV
          </button>
          <button onClick={onDemo} style={{
            background: 'transparent',
            border: `1px solid ${P.border}`, color: P.muted,
            borderRadius: 8, padding: '11px 28px', fontSize: 14,
            cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
            transition: 'border-color 0.2s, color 0.2s',
          }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = P.accent; e.currentTarget.style.color = P.accent }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = P.border; e.currentTarget.style.color = P.muted }}
          >
            ▶ Try Demo
          </button>
        </div>

        {/* Feature pills */}
        <div style={{
          display: 'flex', gap: 12, justifyContent: 'center',
          flexWrap: 'wrap', marginTop: 32,
        }}>
          {[
            '😊 Sentiment Analysis',
            '📝 AI Summary',
            '🔑 Keywords',
            '🗂️ Categories',
            '💡 Recommendations',
          ].map(f => (
            <span key={f} style={{
              background: `${P.surface}`, border: `1px solid ${P.border}`,
              borderRadius: 20, padding: '5px 14px', fontSize: 12, color: P.muted,
            }}>{f}</span>
          ))}
        </div>
      </div>
    </div>
  )
}
