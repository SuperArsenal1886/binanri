import { useState, useEffect, useMemo, useCallback, useRef } from "react"
import bank from "./data/os-mock-261"
import "./MockExam261.css"

// ====== Cấu hình chung ======
const ATTEMPT_KEY = "os-mock-261-attempt"
const HISTORY_KEY = "os-mock-261-history"
const LETTERS = ["A", "B", "C", "D"]
const SECONDS_PER_QUESTION = 108 // 90 phút / 50 câu

const CHAPTERS = [
  { id: "1", name: "Introduction" },
  { id: "2", name: "OS Structures" },
  { id: "3", name: "Process" },
  { id: "4", name: "Threads" },
  { id: "5", name: "CPU Scheduling" },
  { id: "6", name: "Synchronization Tools" },
  { id: "7", name: "Deadlocks" },
  { id: "8", name: "Main Memory" },
  { id: "9", name: "Virtual Memory" },
  { id: "10A", name: "File System Interface" },
  { id: "10B", name: "File System Impl. & Disk" },
]
const chapterName = (id) => CHAPTERS.find((c) => c.id === id)?.name || ""

const BY_ID = Object.fromEntries(bank.map((q) => [q.id, q]))
const POOL_BY_CHAPTER = CHAPTERS.reduce((acc, c) => {
  acc[c.id] = bank.filter((q) => q.chapter === c.id).map((q) => q.id)
  return acc
}, {})

// ====== Tiện ích ======
const shuffle = (arr) => {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

const readJSON = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}
const writeJSON = (key, value) => {
  try {
    if (value === null) localStorage.removeItem(key)
    else localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* bộ nhớ trình duyệt đầy hoặc bị chặn: bỏ qua */
  }
}

const formatClock = (sec) => {
  const s = Math.max(0, Math.floor(sec))
  const h = Math.floor(s / 3600)
  const m = Math.floor((s % 3600) / 60)
  const r = s % 60
  const mm = String(m).padStart(2, "0")
  const ss = String(r).padStart(2, "0")
  return h > 0 ? `${h}:${mm}:${ss}` : `${mm}:${ss}`
}

// "2^22" -> 2<sup>22</sup>
const Rich = ({ text }) => {
  if (!text) return null
  const parts = String(text).split(/(\^\d+)/g)
  return parts.map((p, i) => (p.startsWith("^") ? <sup key={i}>{p.slice(1)}</sup> : <span key={i}>{p}</span>))
}

// Đề chuẩn: mỗi vị trí câu 1..50 bốc ngẫu nhiên 1 trong 6 đề -> đúng cấu trúc đề thật
const buildStandardIds = () => {
  const ids = []
  for (let no = 1; no <= 50; no++) {
    const exam = 1 + Math.floor(Math.random() * 6)
    ids.push(`E${exam}-Q${no}`)
  }
  return shuffle(ids)
}

// Tự chọn: chia số câu theo tỉ lệ từng chương (largest remainder), bốc ngẫu nhiên trong chương
const buildCustomIds = (chapterIds, count) => {
  const pools = chapterIds.map((c) => ({ c, ids: POOL_BY_CHAPTER[c] }))
  const total = pools.reduce((s, p) => s + p.ids.length, 0)
  const n = Math.min(count, total)
  const alloc = pools.map((p) => {
    const exact = (p.ids.length / total) * n
    return { ...p, take: Math.floor(exact), rem: exact - Math.floor(exact) }
  })
  let left = n - alloc.reduce((s, p) => s + p.take, 0)
  ;[...alloc].sort((a, b) => b.rem - a.rem).forEach((p) => {
    if (left > 0 && p.take < p.ids.length) {
      p.take++
      left--
    }
  })
  const picked = alloc.flatMap((p) => shuffle(p.ids).slice(0, p.take))
  return shuffle(picked)
}

const makeAttempt = ({ mode, ids, shuffleOptions, practice, timed }) => ({
  mode,
  items: ids.map((id) => ({ id, perm: shuffleOptions ? shuffle([0, 1, 2, 3]) : [0, 1, 2, 3] })),
  answers: {}, // index câu -> index đáp án GỐC (0..3)
  flags: [],
  current: 0,
  practice,
  startedAt: Date.now(),
  durationSec: timed ? ids.length * SECONDS_PER_QUESTION : null,
  finishedAt: null,
})

const MODE_LABEL = {
  standard: "Đề chuẩn 50 câu",
  custom: "Đề tự chọn",
  all: "Đại chiến 300 câu",
  retry: "Làm lại câu sai",
}

const gradeAttempt = (attempt) => {
  let correct = 0
  const byChapter = {}
  attempt.items.forEach((it, i) => {
    const q = BY_ID[it.id]
    const ok = attempt.answers[i] === LETTERS.indexOf(q.answer)
    if (ok) correct++
    byChapter[q.chapter] = byChapter[q.chapter] || { correct: 0, total: 0 }
    byChapter[q.chapter].total++
    if (ok) byChapter[q.chapter].correct++
  })
  const total = attempt.items.length
  return { correct, total, score10: total ? (correct / total) * 10 : 0, byChapter }
}

const QuestionBody = ({ question }) => (
  <>
    <p className="me-qtext">
      <Rich text={question.question} />
    </p>
    {question.code && <pre className="me-code">{question.code}</pre>}
    {question.table && (
      <div className="me-table-wrap">
        <table className="me-table">
          <thead>
            <tr>{question.table.head.map((h) => <th key={h}>{h}</th>)}</tr>
          </thead>
          <tbody>
            {question.table.rows.map((r, i) => (
              <tr key={i}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>
            ))}
          </tbody>
        </table>
      </div>
    )}
    {question.ask && (
      <p className="me-qtext">
        <Rich text={question.ask} />
      </p>
    )}
  </>
)

// ====== Component chính ======
export default function MockExam261({ onBack }) {
  const [attempt, setAttempt] = useState(() => readJSON(ATTEMPT_KEY, null))
  const [history, setHistory] = useState(() => readJSON(HISTORY_KEY, []))
  const [view, setView] = useState(() => {
    const a = readJSON(ATTEMPT_KEY, null)
    if (!a) return "setup"
    return a.finishedAt ? "result" : "setup"
  })

  // Cài đặt đề
  const [mode, setMode] = useState("standard")
  const [chapters, setChapters] = useState(CHAPTERS.map((c) => c.id))
  const [count, setCount] = useState(40)
  const [shuffleOptions, setShuffleOptions] = useState(true)
  const [practice, setPractice] = useState(false)
  const [timed, setTimed] = useState(true)

  // Trong lúc làm bài
  const [now, setNow] = useState(Date.now())
  const [confirmSubmit, setConfirmSubmit] = useState(false)
  const [navOpen, setNavOpen] = useState(false)
  const [reviewFilter, setReviewFilter] = useState("all")

  useEffect(() => {
    writeJSON(ATTEMPT_KEY, attempt)
  }, [attempt])
  useEffect(() => {
    writeJSON(HISTORY_KEY, history)
  }, [history])

  const customPool = chapters.reduce((s, c) => s + POOL_BY_CHAPTER[c].length, 0)
  const unfinished = attempt && !attempt.finishedAt ? attempt : null

  const startExam = (override) => {
    const m = override?.mode || mode
    let ids
    if (override?.ids) ids = override.ids
    else if (m === "standard") ids = buildStandardIds()
    else if (m === "all") ids = shuffle(bank.map((q) => q.id))
    else ids = buildCustomIds(chapters, Math.min(count, customPool))
    if (!ids.length) return
    const useTimer = m === "all" ? false : timed
    const fresh = makeAttempt({ mode: m, ids, shuffleOptions, practice, timed: useTimer })
    submittedRef.current = false
    attemptRef.current = fresh
    setAttempt(fresh)
    setConfirmSubmit(false)
    setNavOpen(false)
    setReviewFilter("all")
    setView("exam")
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const attemptRef = useRef(attempt)
  const submittedRef = useRef(false)
  useEffect(() => {
    attemptRef.current = attempt
  }, [attempt])

  const submit = useCallback(() => {
    const a = attemptRef.current
    if (!a || a.finishedAt || submittedRef.current) return
    submittedRef.current = true
    const finished = { ...a, finishedAt: Date.now() }
    const g = gradeAttempt(finished)
    attemptRef.current = finished
    setAttempt(finished)
    setHistory((h) =>
      [
        {
          at: finished.finishedAt,
          mode: finished.mode,
          correct: g.correct,
          total: g.total,
          score10: Math.round(g.score10 * 100) / 100,
          usedSec: Math.round((finished.finishedAt - finished.startedAt) / 1000),
        },
        ...h,
      ].slice(0, 20)
    )
    setConfirmSubmit(false)
    setView("result")
    window.scrollTo({ top: 0, behavior: "smooth" })
  }, [])

  // Đồng hồ
  useEffect(() => {
    if (view !== "exam") return
    const t = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(t)
  }, [view])

  const remaining = attempt?.durationSec ? attempt.durationSec - (now - attempt.startedAt) / 1000 : null
  const elapsed = attempt ? ((attempt.finishedAt || now) - attempt.startedAt) / 1000 : 0

  useEffect(() => {
    if (view === "exam" && remaining !== null && remaining <= 0) submit()
  }, [view, remaining, submit])

  // Thao tác trong bài
  const total = attempt?.items.length || 0
  const cur = attempt?.current || 0
  const item = attempt?.items[cur]
  const q = item ? BY_ID[item.id] : null
  const chosen = attempt?.answers[cur]
  const locked = attempt?.practice && chosen !== undefined

  const goTo = useCallback((i) => {
    setAttempt((a) => (a ? { ...a, current: Math.max(0, Math.min(a.items.length - 1, i)) } : a))
    setNavOpen(false)
  }, [])

  const choose = useCallback(
    (displayIdx) => {
      setAttempt((a) => {
        if (!a || a.finishedAt) return a
        const i = a.current
        if (a.practice && a.answers[i] !== undefined) return a
        const orig = a.items[i].perm[displayIdx]
        return { ...a, answers: { ...a.answers, [i]: orig } }
      })
    },
    []
  )

  const toggleFlag = useCallback(() => {
    setAttempt((a) => {
      if (!a) return a
      const f = a.flags.includes(a.current) ? a.flags.filter((x) => x !== a.current) : [...a.flags, a.current]
      return { ...a, flags: f }
    })
  }, [])

  // Phím tắt: A-D / 1-4 chọn, ← → chuyển câu, F đánh dấu
  useEffect(() => {
    if (view !== "exam") return
    const onKey = (e) => {
      if (confirmSubmit || e.ctrlKey || e.metaKey || e.altKey) return
      const k = e.key.toUpperCase()
      const idx = ["A", "B", "C", "D"].indexOf(k) >= 0 ? ["A", "B", "C", "D"].indexOf(k) : ["1", "2", "3", "4"].indexOf(k)
      if (idx >= 0) choose(idx)
      else if (e.key === "ArrowRight") goTo(cur + 1)
      else if (e.key === "ArrowLeft") goTo(cur - 1)
      else if (k === "F") toggleFlag()
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [view, confirmSubmit, choose, goTo, toggleFlag, cur])

  const answeredCount = attempt ? Object.keys(attempt.answers).length : 0
  const grade = useMemo(() => (attempt?.finishedAt ? gradeAttempt(attempt) : null), [attempt])

  // ====== Các phần giao diện nhỏ ======
  const backBar = () => (
    <button onClick={onBack} className="me-back">
      ← Quay lại danh sách đề
    </button>
  )

  // ====== MÀN HÌNH CÀI ĐẶT ======
  if (view === "setup") {
    const modes = [
      { id: "standard", icon: "🎀", title: "Đề chuẩn", sub: "50 câu · 90 phút", desc: "Mỗi vị trí câu bốc ngẫu nhiên 1 trong 6 đề, đúng cấu trúc đề thật (đủ 11 chương)." },
      { id: "custom", icon: "🪄", title: "Đề tự chọn", sub: "Chọn chương & số câu", desc: "Ôn trọng tâm những chương cậu còn yếu, số câu chia đều theo chương." },
      { id: "all", icon: "💎", title: "Đại chiến 300 câu", sub: "Toàn bộ ngân hàng", desc: "Cả 300 câu xáo trộn, không giới hạn thời gian, làm dở lúc nào cũng tiếp được." },
    ]
    return (
      <div className="animate-fade-in me-root">
        {backBar()}

        {unfinished && (
          <div className="me-resume">
            <span className="me-resume-icon">🫧</span>
            <div className="me-resume-text">
              <b>Cậu đang làm dở {MODE_LABEL[unfinished.mode]}</b>
              <span>
                Đã làm {Object.keys(unfinished.answers).length}/{unfinished.items.length} câu
                {unfinished.durationSec ? ` · còn ${formatClock(unfinished.durationSec - (Date.now() - unfinished.startedAt) / 1000)}` : ""}
              </span>
            </div>
            <div className="me-resume-actions">
              <button className="me-btn me-btn-primary" onClick={() => setView("exam")}>Làm tiếp</button>
              <button className="me-btn me-btn-ghost" onClick={() => setAttempt(null)}>Bỏ đề này</button>
            </div>
          </div>
        )}

        <section className="me-hero">
          <span className="me-hero-crown" aria-hidden="true">👑</span>
          <p className="me-eyebrow">Hệ điều hành · CO2017 · HK261</p>
          <h1 className="me-hero-title">Mock Exam tự động</h1>
          <p className="me-hero-sub">
            Ngân hàng 300 câu gộp từ 6 đề thi thử. Mỗi lần bấm là một đề mới: thứ tự câu và đáp án đều được xáo lại, nộp bài là có điểm ngay kèm lời giải.
          </p>
          <div className="me-stats">
            <div><b>300</b><span>câu hỏi</span></div>
            <div><b>11</b><span>chương</span></div>
            <div><b>6</b><span>đề gốc</span></div>
          </div>
          <span className="me-hero-bubble me-hb1" aria-hidden="true" />
          <span className="me-hero-bubble me-hb2" aria-hidden="true" />
          <span className="me-hero-bubble me-hb3" aria-hidden="true" />
        </section>

        <h2 className="me-section-title">Chọn kiểu đề</h2>
        <div className="me-modes">
          {modes.map((m) => (
            <button
              key={m.id}
              onClick={() => setMode(m.id)}
              className={`me-mode ${mode === m.id ? "is-active" : ""}`}
              aria-pressed={mode === m.id}
            >
              <span className="me-mode-icon">{m.icon}</span>
              <span className="me-mode-title">{m.title}</span>
              <span className="me-mode-sub">{m.sub}</span>
              <span className="me-mode-desc">{m.desc}</span>
            </button>
          ))}
        </div>

        {mode === "custom" && (
          <div className="me-panel animate-fade-in">
            <div className="me-panel-row">
              <p className="me-label">Chương muốn ôn</p>
              <div className="me-chip-actions">
                <button onClick={() => setChapters(CHAPTERS.map((c) => c.id))}>Chọn hết</button>
                <button onClick={() => setChapters([])}>Bỏ hết</button>
              </div>
            </div>
            <div className="me-chips">
              {CHAPTERS.map((c) => {
                const on = chapters.includes(c.id)
                return (
                  <button
                    key={c.id}
                    className={`me-chip ${on ? "is-on" : ""}`}
                    onClick={() => setChapters(on ? chapters.filter((x) => x !== c.id) : [...chapters, c.id])}
                  >
                    <b>Ch {c.id}</b> {c.name} <i>{POOL_BY_CHAPTER[c.id].length}</i>
                  </button>
                )
              })}
            </div>
            <div className="me-panel-row me-count">
              <p className="me-label">
                Số câu: <b>{Math.min(count, customPool)}</b> / {customPool}
              </p>
              <input
                type="range"
                min={Math.min(5, customPool || 5)}
                max={customPool || 5}
                value={Math.min(count, customPool)}
                disabled={!customPool}
                onChange={(e) => setCount(Number(e.target.value))}
              />
            </div>
          </div>
        )}

        <div className="me-panel">
          <label className="me-toggle">
            <input type="checkbox" checked={shuffleOptions} onChange={(e) => setShuffleOptions(e.target.checked)} />
            <span className="me-switch" />
            <span>
              <b>Xáo trộn thứ tự đáp án</b>
              <small>Đáp án đúng không còn nằm cố định ở A/B/C/D như trong đề gốc</small>
            </span>
          </label>
          <label className="me-toggle">
            <input type="checkbox" checked={practice} onChange={(e) => setPractice(e.target.checked)} />
            <span className="me-switch" />
            <span>
              <b>Chế độ luyện tập</b>
              <small>Chọn xong là hiện đúng/sai và lời giải luôn (tắt đi để thi như thật)</small>
            </span>
          </label>
          {mode !== "all" && (
            <label className="me-toggle">
              <input type="checkbox" checked={timed} onChange={(e) => setTimed(e.target.checked)} />
              <span className="me-switch" />
              <span>
                <b>Bấm giờ</b>
                <small>
                  {mode === "standard"
                    ? "90 phút, hết giờ tự nộp bài"
                    : `${Math.round((Math.min(count, customPool) * SECONDS_PER_QUESTION) / 60)} phút (1 phút 48 giây mỗi câu như đề thật), hết giờ tự nộp`}
                </small>
              </span>
            </label>
          )}
        </div>

        <button
          className="me-btn me-btn-primary me-start"
          disabled={mode === "custom" && !customPool}
          onClick={() => {
            if (unfinished && !window.confirm("Đề đang làm dở sẽ bị bỏ. Bắt đầu đề mới nhé?")) return
            startExam()
          }}
        >
          Bắt đầu làm bài ✨
        </button>

        {history.length > 0 && (
          <div className="me-panel">
            <div className="me-panel-row">
              <p className="me-label">Lịch sử làm bài</p>
              <div className="me-chip-actions">
                <button onClick={() => window.confirm("Xoá toàn bộ lịch sử làm bài?") && setHistory([])}>Xoá lịch sử</button>
              </div>
            </div>
            <ul className="me-history">
              {history.slice(0, 8).map((h, i) => (
                <li key={i}>
                  <span className="me-history-date">
                    {new Date(h.at).toLocaleString("vi-VN", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" })}
                  </span>
                  <span className="me-history-mode">{MODE_LABEL[h.mode]}</span>
                  <span className="me-history-score">
                    <b>{h.score10.toFixed(2)}</b>/10 · {h.correct}/{h.total} câu
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    )
  }

  // ====== MÀN HÌNH LÀM BÀI ======
  if (view === "exam" && attempt && q) {
    const isFlagged = attempt.flags.includes(cur)
    const lowTime = remaining !== null && remaining < 300
    const correctOrig = LETTERS.indexOf(q.answer)
    const navCell = (i) => {
      const answered = attempt.answers[i] !== undefined
      let cls = "me-cell"
      if (answered) cls += " is-answered"
      if (attempt.practice && answered) {
        cls += attempt.answers[i] === LETTERS.indexOf(BY_ID[attempt.items[i].id].answer) ? " is-right" : " is-wrong"
      }
      if (i === cur) cls += " is-current"
      if (attempt.flags.includes(i)) cls += " is-flagged"
      return (
        <button key={i} className={cls} onClick={() => goTo(i)} aria-label={`Câu ${i + 1}`}>
          {i + 1}
        </button>
      )
    }

    return (
      <div className="animate-fade-in me-root">
        <div className="me-topbar">
          <button className="me-back me-back-sm" onClick={() => setView("setup")}>← Thoát</button>
          <div className="me-topbar-mid">
            <b>{MODE_LABEL[attempt.mode]}</b>
            <span>Đã làm {answeredCount}/{total}</span>
            <div className="me-progress"><i style={{ width: `${(answeredCount / total) * 100}%` }} /></div>
          </div>
          <div className={`me-timer ${lowTime ? "is-low" : ""}`}>
            ⏳ {remaining !== null ? formatClock(remaining) : formatClock(elapsed)}
          </div>
          <button className="me-btn me-btn-primary me-btn-sm" onClick={() => setConfirmSubmit(true)}>Nộp bài</button>
        </div>

        <div className="me-exam">
          <div className="me-qcard" key={cur}>
            <div className="me-qhead">
              <span className="me-qnum">Câu {cur + 1}<small>/{total}</small></span>
              <span className="me-tag">Ch {q.chapter} · {chapterName(q.chapter)}</span>
              <span className="me-tag me-tag-soft">{q.level}</span>
            </div>

            <QuestionBody question={q} />

            <div className="me-options">
              {item.perm.map((orig, d) => {
                const selected = chosen === orig
                let cls = "me-option"
                if (selected) cls += " is-selected"
                if (locked && orig === correctOrig) cls += " is-correct"
                if (locked && selected && orig !== correctOrig) cls += " is-incorrect"
                return (
                  <button key={d} className={cls} onClick={() => choose(d)} disabled={locked}>
                    <span className="me-letter">{LETTERS[d]}</span>
                    <span className="me-option-text"><Rich text={q.options[orig]} /></span>
                  </button>
                )
              })}
            </div>

            {locked && (
              <div className={`me-explain ${chosen === correctOrig ? "is-ok" : "is-bad"}`}>
                <p className="me-explain-title">
                  {chosen === correctOrig ? "Chính xác! 💗" : `Chưa đúng rồi, đáp án là ${LETTERS[item.perm.indexOf(correctOrig)]}`}
                </p>
                <p><Rich text={q.explanation} /></p>
              </div>
            )}

            <div className="me-qnav">
              <button className="me-btn me-btn-ghost" onClick={() => goTo(cur - 1)} disabled={cur === 0}>← Câu trước</button>
              <button className={`me-btn me-btn-flag ${isFlagged ? "is-on" : ""}`} onClick={toggleFlag}>
                🚩 {isFlagged ? "Bỏ đánh dấu" : "Đánh dấu"}
              </button>
              {cur < total - 1 ? (
                <button className="me-btn me-btn-primary" onClick={() => goTo(cur + 1)}>Câu sau →</button>
              ) : (
                <button className="me-btn me-btn-primary" onClick={() => setConfirmSubmit(true)}>Nộp bài 🎀</button>
              )}
            </div>
            <p className="me-hint">Phím tắt: A–D hoặc 1–4 để chọn · ← → để chuyển câu · F để đánh dấu</p>
          </div>

          <aside className={`me-side ${navOpen ? "is-open" : ""}`}>
            <div className="me-side-inner">
              <p className="me-label">Bảng câu hỏi</p>
              <div className="me-grid">{attempt.items.map((_, i) => navCell(i))}</div>
              <div className="me-legend">
                <span><i className="me-cell is-answered" /> Đã làm</span>
                <span><i className="me-cell" /> Chưa làm</span>
                <span><i className="me-cell is-flagged" /> Đánh dấu</span>
              </div>
              <button className="me-btn me-btn-primary me-side-submit" onClick={() => setConfirmSubmit(true)}>Nộp bài</button>
            </div>
          </aside>
        </div>

        <button className="me-fab" onClick={() => setNavOpen((o) => !o)}>
          🫧 {navOpen ? "Đóng" : `${answeredCount}/${total}`}
        </button>

        {confirmSubmit && (
          <div className="me-modal" role="dialog" aria-modal="true" onClick={() => setConfirmSubmit(false)}>
            <div className="me-modal-card animate-pop-in" onClick={(e) => e.stopPropagation()}>
              <span className="me-modal-icon">🎀</span>
              <h3>Nộp bài nhé?</h3>
              <p>
                Cậu đã làm <b>{answeredCount}/{total}</b> câu.
                {total - answeredCount > 0 && <> Còn <b>{total - answeredCount}</b> câu bỏ trống.</>}
                {attempt.flags.length > 0 && <> Có <b>{attempt.flags.length}</b> câu đang đánh dấu.</>}
              </p>
              <div className="me-modal-actions">
                <button className="me-btn me-btn-ghost" onClick={() => setConfirmSubmit(false)}>Làm tiếp</button>
                <button className="me-btn me-btn-primary" onClick={submit}>Nộp luôn</button>
              </div>
            </div>
          </div>
        )}
      </div>
    )
  }

  // ====== MÀN HÌNH KẾT QUẢ + XEM LẠI ======
  if (view === "result" && attempt && grade) {
    const pct = grade.total ? Math.round((grade.correct / grade.total) * 100) : 0
    const message =
      pct >= 90 ? "Xuất sắc luôn! Công chúa của đề thi đây rồi 👑" :
      pct >= 70 ? "Giỏi quá trời, thêm chút nữa là chạm 10 rồi!" :
      pct >= 50 ? "Ổn rồi đó, xem lại mấy câu sai là lên điểm liền!" :
      "Không sao hết, ôn lại rồi tụi mình làm đề mới nha 🫧"

    const wrongIdx = attempt.items
      .map((it, i) => (attempt.answers[i] !== LETTERS.indexOf(BY_ID[it.id].answer) ? i : -1))
      .filter((i) => i >= 0)

    const rows = attempt.items
      .map((it, i) => ({ it, i, q: BY_ID[it.id], ans: attempt.answers[i] }))
      .filter(({ i, q, ans }) => {
        if (reviewFilter === "wrong") return ans !== undefined && ans !== LETTERS.indexOf(q.answer)
        if (reviewFilter === "blank") return ans === undefined
        if (reviewFilter === "flag") return attempt.flags.includes(i)
        return true
      })

    return (
      <div className="animate-fade-in me-root">
        {backBar()}

        <section className="me-result">
          <div className="me-ring" style={{ background: `conic-gradient(var(--color-sunflower) ${pct * 3.6}deg, var(--color-blush-deep) 0deg)` }}>
            <div className="me-ring-inner">
              <b>{grade.score10.toFixed(2)}</b>
              <span>/ 10 điểm</span>
            </div>
          </div>
          <div className="me-result-text">
            <p className="me-eyebrow">{MODE_LABEL[attempt.mode]}</p>
            <h1>{message}</h1>
            <p>
              Đúng <b>{grade.correct}/{grade.total}</b> câu ({pct}%) · Thời gian {formatClock((attempt.finishedAt - attempt.startedAt) / 1000)}
            </p>
            <div className="me-result-actions">
              <button className="me-btn me-btn-primary" onClick={() => startExam({ mode: attempt.mode === "retry" ? "standard" : attempt.mode })}>
                Làm đề mới ✨
              </button>
              {wrongIdx.length > 0 && (
                <button
                  className="me-btn me-btn-soft"
                  onClick={() => startExam({ mode: "retry", ids: shuffle(wrongIdx.map((i) => attempt.items[i].id)) })}
                >
                  Làm lại {wrongIdx.length} câu sai / bỏ trống
                </button>
              )}
              <button className="me-btn me-btn-ghost" onClick={() => setView("setup")}>Đổi kiểu đề</button>
            </div>
          </div>
        </section>

        <div className="me-panel">
          <p className="me-label">Điểm theo chương</p>
          <div className="me-bars">
            {CHAPTERS.filter((c) => grade.byChapter[c.id]).map((c) => {
              const b = grade.byChapter[c.id]
              const p = Math.round((b.correct / b.total) * 100)
              return (
                <div key={c.id} className="me-bar">
                  <span className="me-bar-name">Ch {c.id} · {c.name}</span>
                  <span className="me-bar-track"><i style={{ width: `${p}%` }} className={p < 50 ? "is-weak" : ""} /></span>
                  <span className="me-bar-val">{b.correct}/{b.total}</span>
                </div>
              )
            })}
          </div>
        </div>

        <div className="me-review-head">
          <h2 className="me-section-title">Xem lại bài làm</h2>
          <div className="me-tabs">
            {[
              ["all", `Tất cả (${grade.total})`],
              ["wrong", "Sai"],
              ["blank", "Bỏ trống"],
              ["flag", "Đánh dấu"],
            ].map(([id, label]) => (
              <button key={id} className={reviewFilter === id ? "is-active" : ""} onClick={() => setReviewFilter(id)}>
                {label}
              </button>
            ))}
          </div>
        </div>

        {rows.length === 0 && <p className="me-empty">Không có câu nào ở mục này 🫧</p>}

        <div className="me-review">
          {rows.map(({ it, i, q: rq, ans }) => {
            const correctOrig = LETTERS.indexOf(rq.answer)
            const status = ans === undefined ? "blank" : ans === correctOrig ? "ok" : "bad"
            return (
              <article key={i} className={`me-rcard is-${status}`}>
                <div className="me-qhead">
                  <span className="me-qnum">Câu {i + 1}</span>
                  <span className={`me-badge is-${status}`}>
                    {status === "ok" ? "Đúng" : status === "bad" ? "Sai" : "Bỏ trống"}
                  </span>
                  <span className="me-tag">Ch {rq.chapter} · {chapterName(rq.chapter)}</span>
                  <span className="me-tag me-tag-soft">Đề {String(rq.exam).padStart(2, "0")} · Câu {rq.no}</span>
                  {attempt.flags.includes(i) && <span className="me-tag me-tag-soft">🚩</span>}
                </div>
                <QuestionBody question={rq} />
                <div className="me-options is-review">
                  {it.perm.map((orig, d) => {
                    let cls = "me-option"
                    if (orig === correctOrig) cls += " is-correct"
                    if (ans === orig && orig !== correctOrig) cls += " is-incorrect"
                    return (
                      <div key={d} className={cls}>
                        <span className="me-letter">{LETTERS[d]}</span>
                        <span className="me-option-text"><Rich text={rq.options[orig]} /></span>
                        {ans === orig && <span className="me-you">Cậu chọn</span>}
                      </div>
                    )
                  })}
                </div>
                <div className="me-explain">
                  <p className="me-explain-title">Lời giải</p>
                  <p><Rich text={rq.explanation} /></p>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    )
  }

  // Phòng hờ trạng thái lỗi
  return (
    <div className="me-root">
      {backBar()}
      <button className="me-btn me-btn-primary" onClick={() => { setAttempt(null); setView("setup") }}>Về trang chọn đề</button>
    </div>
  )
}
