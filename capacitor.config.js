<!DOCTYPE html>
<html lang="zh-TW">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, user-scalable=no">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="theme-color" content="#f5f0e8">
<title>數字速讀訓練</title>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Mono:wght@300;400;500&display=swap');

:root {
  --cream: #f5f0e8;
  --ink: #1a1714;
  --warm-mid: #8a7d6b;
  --surface: #ede8de;
  --border: #cfc4af;
  --accent: #c0392b;
  --accent2: #2c7a4b;
}

* { margin:0; padding:0; box-sizing:border-box; -webkit-tap-highlight-color:transparent; }

body {
  background: var(--cream);
  color: var(--ink);
  font-family: 'DM Mono', monospace;
  min-height: 100vh; min-height: 100dvh;
  display: flex; flex-direction: column;
  align-items: center; justify-content: center;
  padding: 24px 20px;
  position: relative; overflow: hidden;
}
body::before {
  content:''; position:fixed; inset:0;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E");
  pointer-events:none; z-index:0;
}
body::after {
  content:''; position:fixed;
  top:14px; left:14px; right:14px; bottom:14px;
  border:1px solid var(--border); pointer-events:none; z-index:0; border-radius:2px;
}

.screen {
  position:relative; z-index:1;
  width:100%; max-width:400px;
  display:flex; flex-direction:column; align-items:center;
  animation: fadeUp 0.35s ease both;
}
.screen.hidden { display:none !important; }

@keyframes fadeUp {
  from { opacity:0; transform:translateY(14px); }
  to   { opacity:1; transform:translateY(0); }
}

/* ── SETUP ── */
.logo-mark {
  font-family:'DM Serif Display', serif;
  font-size: clamp(36px, 10vw, 54px);
  letter-spacing:-1px; line-height:1; text-align:center; color: var(--ink);
}
.logo-mark em { font-style:italic; color: var(--accent); }
.logo-sub { font-size:10px; letter-spacing:4px; color: var(--warm-mid); margin-top:6px; text-transform:uppercase; text-align:center; }
.divider { width:40px; height:1px; background:var(--border); margin:22px auto; }

.field-group { width:100%; display:flex; flex-direction:column; gap:14px; margin-bottom:24px; }
.field { display:flex; flex-direction:column; gap:6px; }
.field label { font-size:10px; letter-spacing:3px; color:var(--warm-mid); text-transform:uppercase; }
.field-row {
  display:flex; align-items:center;
  border:1px solid var(--border); border-radius:3px; background:white; overflow:hidden;
}
.field-row input {
  flex:1; padding:12px 14px;
  font-family:'DM Mono', monospace; font-size:22px; font-weight:500; color:var(--ink);
  border:none; outline:none; background:transparent; width:100%;
}
.field-row input:focus { background:#faf7f2; }
.field-unit { padding:0 14px; font-size:10px; letter-spacing:2px; color:var(--warm-mid); border-left:1px solid var(--border); white-space:nowrap; }

.speed-chips { display:flex; gap:8px; flex-wrap:wrap; }
.chip {
  padding:7px 13px; border:1px solid var(--border); border-radius:20px;
  font-size:10px; letter-spacing:2px; color:var(--warm-mid);
  cursor:pointer; transition:all 0.15s; user-select:none;
}
.chip.active { background:var(--ink); color:var(--cream); border-color:var(--ink); }

.start-btn {
  width:100%; padding:17px; background:var(--ink); color:var(--cream);
  border:none; border-radius:3px;
  font-family:'DM Mono', monospace; font-size:12px; letter-spacing:4px; text-transform:uppercase;
  cursor:pointer; transition:transform 0.12s, box-shadow 0.12s;
  box-shadow:0 4px 0 rgba(0,0,0,0.15);
}
.start-btn:active { transform:translateY(3px); box-shadow:none; }

/* ── GAME HEADER ── */
.game-header {
  width:100%; display:flex; justify-content:space-between; align-items:center;
  margin-bottom:18px;
}
.q-indicator { font-size:10px; letter-spacing:3px; color:var(--warm-mid); }
.q-indicator strong { color:var(--ink); }

.menu-btn {
  width:38px; height:38px; background:white; border:1px solid var(--border); border-radius:3px;
  display:flex; flex-direction:column; align-items:center; justify-content:center; gap:4px;
  cursor:pointer; transition:background 0.12s;
}
.menu-btn:active { background:var(--surface); }
.menu-btn span { display:block; width:16px; height:1.5px; background:var(--warm-mid); border-radius:2px; }

/* ── FLASH ── */
#flash-screen { text-align:center; width:100%; }

.flash-box {
  width:100%; aspect-ratio:16/9; max-height:210px;
  background:var(--ink); border-radius:4px;
  display:flex; align-items:center; justify-content:center;
  position:relative; overflow:hidden; margin-bottom:20px;
}
.flash-box::before {
  content:''; position:absolute; inset:0;
  background:radial-gradient(ellipse at center, rgba(255,255,255,0.06) 0%, transparent 70%);
}
#flash-number {
  font-family:'DM Serif Display', serif;
  font-size:clamp(38px, 12vw, 66px); letter-spacing:8px; color:white;
  user-select:none; transition:opacity 0.06s;
  text-shadow:0 2px 24px rgba(255,255,255,0.25);
}
#flash-number.hidden-num { opacity:0; }

.countdown-ring { width:56px; height:56px; margin:0 auto; position:relative; }
.countdown-ring svg { width:100%; height:100%; transform:rotate(-90deg); }
.countdown-ring circle { fill:none; stroke:var(--border); stroke-width:3; }
.countdown-ring .progress {
  stroke:var(--accent); stroke-dasharray:157; stroke-dashoffset:0;
  stroke-linecap:round; transition:stroke-dashoffset linear;
}
.countdown-ring .label {
  position:absolute; inset:0; display:flex; align-items:center; justify-content:center;
  font-size:12px; font-weight:500; color:var(--warm-mid);
}

/* ── INPUT ── */
#input-screen { text-align:center; width:100%; }
.input-prompt { font-family:'DM Serif Display', serif; font-size:clamp(17px, 5vw, 24px); color:var(--ink); margin-bottom:4px; }
.input-sub { font-size:10px; letter-spacing:3px; color:var(--warm-mid); margin-bottom:14px; }

.answer-display {
  width:100%; min-height:68px; background:white; border:1px solid var(--border); border-radius:4px;
  display:flex; align-items:center; justify-content:center;
  font-family:'DM Serif Display', serif; font-size:clamp(28px, 9vw, 50px);
  letter-spacing:6px; color:var(--ink); margin-bottom:12px;
}
.answer-display .cursor {
  width:2px; height:0.85em; background:var(--accent);
  display:inline-block; margin-left:4px;
  animation:blink 0.9s step-end infinite; vertical-align:middle;
}
@keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }

/*
  NUMPAD GRID — 3 columns:
  Row 1: [1][2][3]
  Row 2: [4][5][6]
  Row 3: [7][8][9]
  Row 4: [0][⌫ ⌫ ⌫]  ← 0=1col, del=2col
  Row 5: [確  認  確  認]  ← full 3col
*/
.numpad {
  display:grid;
  grid-template-columns:repeat(3, 1fr);
  gap:9px; width:100%;
}
.np-btn {
  height:52px; background:white; border:1px solid var(--border); border-radius:4px;
  font-family:'DM Serif Display', serif; font-size:24px; color:var(--ink);
  cursor:pointer; transition:all 0.1s;
  display:flex; align-items:center; justify-content:center;
  box-shadow:0 2px 0 var(--border); user-select:none;
}
.np-btn:active { transform:translateY(2px); box-shadow:none; background:var(--surface); }

/* 0 → col 1, del → col 2–3 */
.np-zero { grid-column:1; }
.np-del {
  grid-column:2 / span 2;
  font-family:'DM Mono', monospace; font-size:18px; color:var(--accent);
  background:#fdecea; border-color:#f5c6c0; letter-spacing:1px;
}
.np-del:active { background:#fad7d4; }

/* confirm → full row */
.np-ok {
  grid-column:1 / span 3; height:52px;
  background:var(--ink); color:var(--cream); border-color:var(--ink);
  font-family:'DM Mono', monospace; font-size:12px; letter-spacing:5px;
  box-shadow:0 4px 0 rgba(0,0,0,0.15);
}
.np-ok:active { background:#333; transform:translateY(3px); box-shadow:none; }

/* ── REVEAL ── */
#reveal-screen { text-align:center; width:100%; }
.reveal-label { font-size:10px; letter-spacing:3px; color:var(--warm-mid); margin-bottom:6px; }
.reveal-correct { font-family:'DM Serif Display', serif; font-size:clamp(38px, 12vw, 62px); letter-spacing:8px; color:var(--ink); margin-bottom:16px; }

.comparison { width:100%; display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-bottom:16px; }
.cmp-cell { background:white; border:1px solid var(--border); border-radius:4px; padding:14px 8px; text-align:center; }
.cmp-cell .cmp-lbl { font-size:9px; letter-spacing:3px; color:var(--warm-mid); }
.cmp-cell .cmp-val { font-family:'DM Serif Display', serif; font-size:22px; letter-spacing:3px; margin-top:4px; }
.cmp-cell.correct { border-color:var(--accent2); }
.cmp-cell.correct .cmp-val { color:var(--accent2); }
.cmp-cell.wrong   { border-color:var(--accent); }
.cmp-cell.wrong .cmp-val   { color:var(--accent); }
.cmp-cell.neutral .cmp-val { color:var(--ink); }

.verdict { display:inline-flex; align-items:center; gap:8px; padding:9px 18px; border-radius:3px; font-size:10px; letter-spacing:3px; margin-bottom:16px; }
.verdict.pass { background:#e8f5e9; color:var(--accent2); border:1px solid #a5d6a7; }
.verdict.fail { background:#fdecea; color:var(--accent); border:1px solid #ef9a9a; }

.next-btn {
  width:100%; padding:16px; background:var(--ink); color:var(--cream);
  border:none; border-radius:3px;
  font-family:'DM Mono', monospace; font-size:11px; letter-spacing:4px; text-transform:uppercase;
  cursor:pointer; box-shadow:0 4px 0 rgba(0,0,0,0.15);
  transition:transform 0.12s, box-shadow 0.12s;
}
.next-btn:active { transform:translateY(3px); box-shadow:none; }

/* ── STATS ── */
#stats-screen { text-align:center; width:100%; }
.stats-title { font-family:'DM Serif Display', serif; font-size:clamp(30px, 9vw, 48px); color:var(--ink); margin-bottom:2px; }
.stats-sub { font-size:10px; letter-spacing:3px; color:var(--warm-mid); margin-bottom:20px; }
.big-rate { font-family:'DM Serif Display', serif; font-size:clamp(56px, 17vw, 88px); line-height:1; color:var(--ink); }
.big-rate em { color:var(--accent); font-style:normal; }
.rate-label { font-size:10px; letter-spacing:3px; color:var(--warm-mid); margin-bottom:18px; }

.stats-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:9px; width:100%; margin-bottom:16px; }
.stat-cell { background:white; border:1px solid var(--border); border-radius:4px; padding:12px 6px; text-align:center; }
.stat-cell .sv { font-family:'DM Serif Display', serif; font-size:20px; color:var(--ink); }
.stat-cell .sl { font-size:9px; letter-spacing:2px; color:var(--warm-mid); margin-top:2px; }

.history-list { width:100%; display:flex; flex-direction:column; gap:5px; margin-bottom:18px; max-height:165px; overflow-y:auto; }
.hist-row { display:flex; justify-content:space-between; align-items:center; padding:9px 12px; background:white; border:1px solid var(--border); border-radius:3px; font-size:11px; }
.hist-row .hr-q   { color:var(--warm-mid); letter-spacing:1px; }
.hist-row .hr-ans { letter-spacing:2px; }
.hist-row .hr-badge { font-size:9px; letter-spacing:2px; padding:3px 8px; border-radius:20px; }
.hist-row .hr-badge.ok { background:#e8f5e9; color:var(--accent2); }
.hist-row .hr-badge.no { background:#fdecea; color:var(--accent); }

.btn-row { display:flex; gap:10px; width:100%; }
.btn-row .next-btn { flex:1; }
.sec-btn {
  flex:1; padding:16px; background:transparent; color:var(--ink);
  border:1px solid var(--border); border-radius:3px;
  font-family:'DM Mono', monospace; font-size:10px; letter-spacing:3px; text-transform:uppercase;
  cursor:pointer;
}

/* ══════════════════════════════
   DRAWER
══════════════════════════════ */
.drawer-overlay {
  position:fixed; inset:0; z-index:100;
  background:rgba(26,23,20,0.5);
  display:flex; align-items:flex-end; justify-content:center;
  transition:opacity 0.2s;
}
.drawer-overlay.hidden { display:none; }

.drawer {
  width:100%; max-width:440px;
  background:var(--cream); border-radius:14px 14px 0 0;
  padding:22px 20px 40px;
  animation:slideUp 0.26s cubic-bezier(0.32,0.72,0,1) both;
}
@keyframes slideUp { from{transform:translateY(100%);} to{transform:translateY(0);} }

.drawer-handle { width:36px; height:4px; background:var(--border); border-radius:4px; margin:0 auto 18px; }
.drawer-title { font-family:'DM Serif Display', serif; font-size:22px; color:var(--ink); margin-bottom:2px; }
.drawer-sub { font-size:10px; letter-spacing:3px; color:var(--warm-mid); margin-bottom:18px; }

.drawer-fields { display:flex; flex-direction:column; gap:10px; margin-bottom:18px; }

.step-field {
  display:flex; align-items:center; justify-content:space-between;
  background:white; border:1px solid var(--border); border-radius:3px; padding:12px 14px;
}
.step-label { font-size:10px; letter-spacing:2px; color:var(--warm-mid); text-transform:uppercase; }
.stepper { display:flex; align-items:center; gap:10px; }
.step-btn {
  width:34px; height:34px; background:var(--surface); border:1px solid var(--border); border-radius:3px;
  font-size:20px; color:var(--ink); display:flex; align-items:center; justify-content:center;
  cursor:pointer; user-select:none; transition:all 0.1s;
}
.step-btn:active { background:var(--border); }
.step-val { font-family:'DM Serif Display', serif; font-size:22px; min-width:46px; text-align:center; color:var(--ink); }
.step-unit { font-size:10px; letter-spacing:2px; color:var(--warm-mid); margin-left:2px; }

.speed-field {
  background:white; border:1px solid var(--border); border-radius:3px; padding:12px 14px;
  display:flex; flex-direction:column; gap:10px;
}
.speed-field .step-label { font-size:10px; letter-spacing:2px; color:var(--warm-mid); text-transform:uppercase; }
.drawer-speed { display:flex; gap:7px; flex-wrap:wrap; }

.drawer-actions { display:flex; flex-direction:column; gap:9px; }
.drawer-apply-btn {
  width:100%; padding:15px; background:var(--ink); color:var(--cream);
  border:none; border-radius:3px;
  font-family:'DM Mono', monospace; font-size:11px; letter-spacing:4px; text-transform:uppercase;
  cursor:pointer; box-shadow:0 4px 0 rgba(0,0,0,0.12);
  transition:transform 0.12s, box-shadow 0.12s;
}
.drawer-apply-btn:active { transform:translateY(3px); box-shadow:none; }

.drawer-restart-btn {
  width:100%; padding:14px; background:#fdecea; color:var(--accent);
  border:1px solid #ef9a9a; border-radius:3px;
  font-family:'DM Mono', monospace; font-size:11px; letter-spacing:3px; text-transform:uppercase;
  cursor:pointer; transition:background 0.12s;
}
.drawer-restart-btn:active { background:#fad7d4; }

.drawer-cancel-btn {
  width:100%; padding:13px; background:transparent; color:var(--warm-mid);
  border:1px solid var(--border); border-radius:3px;
  font-family:'DM Mono', monospace; font-size:10px; letter-spacing:3px; text-transform:uppercase;
  cursor:pointer;
}
</style>
</head>
<body>

<!-- ══ SETUP ══ -->
<div class="screen" id="setup-screen">
  <div class="logo-mark">數字<em>速讀</em></div>
  <div class="logo-sub">Number Flash Trainer</div>
  <div class="divider"></div>

  <div class="field-group">
    <div class="field">
      <label>數字長度</label>
      <div class="field-row">
        <input type="number" id="cfg-len" value="4" min="1" max="12" inputmode="numeric">
        <span class="field-unit">位數</span>
      </div>
    </div>
    <div class="field">
      <label>練習題數</label>
      <div class="field-row">
        <input type="number" id="cfg-count" value="10" min="1" max="50" inputmode="numeric">
        <span class="field-unit">題</span>
      </div>
    </div>
    <div class="field">
      <label>快閃速度</label>
      <div class="speed-chips" id="setup-speed-chips">
        <div class="chip" data-ms="2000">2 秒</div>
        <div class="chip active" data-ms="1000">1 秒</div>
        <div class="chip" data-ms="600">0.6 秒</div>
        <div class="chip" data-ms="400">0.4 秒</div>
        <div class="chip" data-ms="200">0.2 秒</div>
      </div>
    </div>
  </div>
  <button class="start-btn" onclick="startSession()">開始練習</button>
</div>

<!-- ══ FLASH ══ -->
<div class="screen hidden" id="flash-screen">
  <div class="game-header">
    <div class="q-indicator">第 <strong id="fl-q">1</strong> 題 / <strong id="fl-total">10</strong> 題</div>
    <div class="menu-btn" onclick="openDrawer('flash')"><span></span><span></span><span></span></div>
  </div>
  <div class="flash-box"><div id="flash-number">——</div></div>
  <div class="countdown-ring">
    <svg viewBox="0 0 60 60">
      <circle cx="30" cy="30" r="25"/>
      <circle class="progress" id="ring-progress" cx="30" cy="30" r="25"/>
    </svg>
    <div class="label" id="ring-label">—</div>
  </div>
</div>

<!-- ══ INPUT ══ -->
<div class="screen hidden" id="input-screen">
  <div class="game-header">
    <div class="q-indicator">第 <strong id="in-q">1</strong> 題 / <strong id="in-total">10</strong> 題</div>
    <div class="menu-btn" onclick="openDrawer('input')"><span></span><span></span><span></span></div>
  </div>
  <div class="input-prompt">你看到了什麼數字？</div>
  <div class="input-sub">輸入你記憶中的數字</div>

  <div class="answer-display">
    <span id="ans-digits"></span><span class="cursor"></span>
  </div>

  <div class="numpad">
    <div class="np-btn" onclick="np(1)">1</div>
    <div class="np-btn" onclick="np(2)">2</div>
    <div class="np-btn" onclick="np(3)">3</div>
    <div class="np-btn" onclick="np(4)">4</div>
    <div class="np-btn" onclick="np(5)">5</div>
    <div class="np-btn" onclick="np(6)">6</div>
    <div class="np-btn" onclick="np(7)">7</div>
    <div class="np-btn" onclick="np(8)">8</div>
    <div class="np-btn" onclick="np(9)">9</div>
    <div class="np-btn np-zero" onclick="np(0)">0</div>
    <div class="np-btn np-del"  onclick="npDel()">⌫ 退格</div>
    <div class="np-btn np-ok"   onclick="npConfirm()">確　認</div>
  </div>
</div>

<!-- ══ REVEAL ══ -->
<div class="screen hidden" id="reveal-screen">
  <div class="game-header">
    <div class="q-indicator">第 <strong id="rv-q">1</strong> 題 / <strong id="rv-total">10</strong> 題</div>
    <div class="menu-btn" onclick="openDrawer('reveal')"><span></span><span></span><span></span></div>
  </div>
  <div class="reveal-label">正確答案</div>
  <div class="reveal-correct" id="rv-correct">——</div>
  <div class="comparison">
    <div class="cmp-cell neutral">
      <div class="cmp-lbl">正確答案</div>
      <div class="cmp-val" id="rv-ans">—</div>
    </div>
    <div class="cmp-cell" id="rv-user-cell">
      <div class="cmp-lbl">你的答案</div>
      <div class="cmp-val" id="rv-user">—</div>
    </div>
  </div>
  <div class="verdict" id="rv-verdict"></div>
  <button class="next-btn" id="rv-next-btn" onclick="nextQuestion()">下一題 →</button>
</div>

<!-- ══ STATS ══ -->
<div class="screen hidden" id="stats-screen">
  <div class="stats-title">訓練結果</div>
  <div class="stats-sub">Speed Reading Summary</div>
  <div class="big-rate" id="st-rate">—</div>
  <div class="rate-label">正確率</div>
  <div class="stats-grid">
    <div class="stat-cell"><div class="sv" id="st-correct">—</div><div class="sl">答對</div></div>
    <div class="stat-cell"><div class="sv" id="st-wrong">—</div><div class="sl">答錯</div></div>
    <div class="stat-cell"><div class="sv" id="st-len">—</div><div class="sl">位數</div></div>
  </div>
  <div class="history-list" id="history-list"></div>
  <div class="btn-row">
    <button class="sec-btn" onclick="goSetup()">設定</button>
    <button class="next-btn" onclick="retrySession()">再練一次</button>
  </div>
</div>

<!-- ══ DRAWER ══ -->
<div class="drawer-overlay hidden" id="drawer-overlay" onclick="overlayClick(event)">
  <div class="drawer" id="drawer">
    <div class="drawer-handle"></div>
    <div class="drawer-title">練習中設定</div>
    <div class="drawer-sub">調整後按「套用」繼續練習</div>

    <div class="drawer-fields">
      <div class="step-field">
        <div class="step-label">數字長度</div>
        <div class="stepper">
          <div class="step-btn" onclick="step('len',-1)">−</div>
          <div class="step-val" id="d-len">4</div>
          <div class="step-btn" onclick="step('len',1)">＋</div>
          <span class="step-unit">位</span>
        </div>
      </div>
      <div class="step-field">
        <div class="step-label">剩餘題數</div>
        <div class="stepper">
          <div class="step-btn" onclick="step('count',-1)">−</div>
          <div class="step-val" id="d-count">10</div>
          <div class="step-btn" onclick="step('count',1)">＋</div>
          <span class="step-unit">題</span>
        </div>
      </div>
      <div class="speed-field">
        <div class="step-label">快閃速度</div>
        <div class="drawer-speed" id="drawer-speed-chips">
          <div class="chip" data-ms="2000">2 秒</div>
          <div class="chip" data-ms="1000">1 秒</div>
          <div class="chip" data-ms="600">0.6 秒</div>
          <div class="chip" data-ms="400">0.4 秒</div>
          <div class="chip" data-ms="200">0.2 秒</div>
        </div>
      </div>
    </div>

    <div class="drawer-actions">
      <button class="drawer-apply-btn"   onclick="applyDrawer()">套用並繼續</button>
      <button class="drawer-restart-btn" onclick="doRestart()">⟳ 中斷並重新開始</button>
      <button class="drawer-cancel-btn"  onclick="closeDrawer()">取消</button>
    </div>
  </div>
</div>

<script>
let cfg = { len:4, count:10, ms:1000 };
let session = { questions:[], current:0, userAnswer:'' };
let flashTimeout, tickInterval;
let drawerFrom = 'input'; // which screen opened the drawer
let draftLen, draftCount, draftMs;

// ── setup chips ──
document.getElementById('setup-speed-chips').addEventListener('click', e => {
  const c = e.target.closest('.chip'); if(!c) return;
  document.querySelectorAll('#setup-speed-chips .chip').forEach(x => x.classList.remove('active'));
  c.classList.add('active');
});
document.getElementById('drawer-speed-chips').addEventListener('click', e => {
  const c = e.target.closest('.chip'); if(!c) return;
  document.querySelectorAll('#drawer-speed-chips .chip').forEach(x => x.classList.remove('active'));
  c.classList.add('active');
  draftMs = parseInt(c.dataset.ms);
});

// ── screens ──
function show(id) {
  document.querySelectorAll('.screen').forEach(s => { s.classList.add('hidden'); s.style.animation=''; });
  const el = document.getElementById(id);
  el.classList.remove('hidden');
  void el.offsetWidth;
  el.style.animation = 'fadeUp 0.32s ease both';
}

function genNumber(len) {
  let s = String(Math.floor(Math.random()*9)+1);
  for(let i=1;i<len;i++) s += Math.floor(Math.random()*10);
  return s;
}

function buildSession(count) {
  session.questions = Array.from({length:count}, ()=>({correct:genNumber(cfg.len),user:'',pass:null}));
  session.current = 0; session.userAnswer = '';
}

function startSession() {
  cfg.len   = Math.min(Math.max(parseInt(document.getElementById('cfg-len').value)||4,1),12);
  cfg.count = Math.min(Math.max(parseInt(document.getElementById('cfg-count').value)||10,1),50);
  const chip = document.querySelector('#setup-speed-chips .chip.active');
  cfg.ms = chip ? parseInt(chip.dataset.ms) : 1000;
  buildSession(cfg.count);
  showFlash();
}

function retrySession() { buildSession(cfg.count); showFlash(); }
function goSetup()      { clearFlashTimers(); show('setup-screen'); }

// ── flash ──
function showFlash() {
  clearFlashTimers();
  const q = session.current, num = session.questions[q].correct;
  document.getElementById('fl-q').textContent = q+1;
  document.getElementById('fl-total').textContent = session.questions.length;

  const el = document.getElementById('flash-number');
  el.classList.remove('hidden-num');
  el.textContent = num;

  const ring = document.getElementById('ring-progress'), label = document.getElementById('ring-label');
  ring.style.transition = 'none'; ring.style.strokeDashoffset = '0'; label.textContent = (cfg.ms/1000).toFixed(1);
  void ring.offsetWidth;
  ring.style.transition = `stroke-dashoffset ${cfg.ms}ms linear`;
  ring.style.strokeDashoffset = '157';

  const startAt = Date.now();
  tickInterval = setInterval(()=>{ const r=cfg.ms-(Date.now()-startAt); label.textContent=r>0?(r/1000).toFixed(1):'0.0'; }, 50);

  show('flash-screen');
  flashTimeout = setTimeout(()=>{ clearFlashTimers(); el.classList.add('hidden-num'); setTimeout(showInput,160); }, cfg.ms);
}

function clearFlashTimers() { clearTimeout(flashTimeout); clearInterval(tickInterval); }

// ── input ──
function showInput() {
  session.userAnswer = '';
  const q = session.current;
  document.getElementById('in-q').textContent = q+1;
  document.getElementById('in-total').textContent = session.questions.length;
  document.getElementById('ans-digits').textContent = '';
  show('input-screen');
}
function np(d) {
  if(session.userAnswer.length >= cfg.len+2) return;
  session.userAnswer += String(d);
  document.getElementById('ans-digits').textContent = session.userAnswer;
}
function npDel()    { session.userAnswer=session.userAnswer.slice(0,-1); document.getElementById('ans-digits').textContent=session.userAnswer; }
function npConfirm(){ if(session.userAnswer.length===0) return; showReveal(); }

// ── reveal ──
function showReveal() {
  const q = session.questions[session.current];
  q.user = session.userAnswer; q.pass = (q.user===q.correct);
  const idx = session.current;
  document.getElementById('rv-q').textContent = idx+1;
  document.getElementById('rv-total').textContent = session.questions.length;
  document.getElementById('rv-correct').textContent = q.correct;
  document.getElementById('rv-ans').textContent = q.correct;
  document.getElementById('rv-user').textContent = q.user||'（空白）';
  document.getElementById('rv-user-cell').className = 'cmp-cell '+(q.pass?'correct':'wrong');
  const v = document.getElementById('rv-verdict');
  v.className='verdict '+(q.pass?'pass':'fail');
  v.innerHTML = q.pass?'✓ &nbsp;答對了！':'✕ &nbsp;答錯了';
  document.getElementById('rv-next-btn').textContent = (idx+1>=session.questions.length)?'查看結果 →':'下一題 →';
  show('reveal-screen');
}
function nextQuestion() {
  session.current++;
  if(session.current>=session.questions.length) showStats(); else showFlash();
}

// ── stats ──
function showStats() {
  const qs = session.questions.filter(q=>q.pass!==null);
  const correct = qs.filter(q=>q.pass).length;
  const rate = qs.length?Math.round(correct/qs.length*100):0;
  document.getElementById('st-rate').innerHTML = `${rate}<em>%</em>`;
  document.getElementById('st-correct').textContent = correct;
  document.getElementById('st-wrong').textContent = qs.length-correct;
  document.getElementById('st-len').textContent = cfg.len+' 位';
  const list = document.getElementById('history-list'); list.innerHTML='';
  qs.forEach((q,i)=>{
    const row=document.createElement('div'); row.className='hist-row';
    row.innerHTML=`<span class="hr-q">Q${i+1}</span><span class="hr-ans">${q.correct}</span><span class="hr-ans" style="color:${q.pass?'var(--accent2)':'var(--accent)'}">→ ${q.user||'?'}</span><span class="hr-badge ${q.pass?'ok':'no'}">${q.pass?'✓ 正確':'✕ 錯誤'}</span>`;
    list.appendChild(row);
  });
  show('stats-screen');
}

// ══ DRAWER ══
function openDrawer(from) {
  drawerFrom = from;
  draftLen   = cfg.len;
  draftCount = session.questions.length - session.current;
  draftMs    = cfg.ms;
  document.getElementById('d-len').textContent   = draftLen;
  document.getElementById('d-count').textContent = draftCount;
  document.querySelectorAll('#drawer-speed-chips .chip').forEach(c=>{
    c.classList.toggle('active', parseInt(c.dataset.ms)===draftMs);
  });
  document.getElementById('drawer-overlay').classList.remove('hidden');
}
function closeDrawer() { document.getElementById('drawer-overlay').classList.add('hidden'); }
function overlayClick(e){ if(e.target===document.getElementById('drawer-overlay')) closeDrawer(); }

function step(field, delta) {
  if(field==='len'){
    draftLen = Math.min(Math.max(draftLen+delta,1),12);
    document.getElementById('d-len').textContent=draftLen;
  } else {
    draftCount = Math.min(Math.max(draftCount+delta,1),50);
    document.getElementById('d-count').textContent=draftCount;
  }
}

function applyDrawer() {
  const chip = document.querySelector('#drawer-speed-chips .chip.active');
  cfg.ms  = chip ? parseInt(chip.dataset.ms) : cfg.ms;
  const lenChanged   = draftLen !== cfg.len;
  const countChanged = draftCount !== (session.questions.length - session.current);
  cfg.len = draftLen;

  if(lenChanged || countChanged) {
    const done = session.questions.slice(0, session.current);
    const remaining = Array.from({length:draftCount}, ()=>({correct:genNumber(cfg.len),user:'',pass:null}));
    session.questions = [...done, ...remaining];
  }
  // update all total indicators
  document.querySelectorAll('#fl-total,#in-total,#rv-total').forEach(el=>el.textContent=session.questions.length);

  closeDrawer();

  // if was on flash screen, restart current flash with new cfg
  if(drawerFrom==='flash') {
    // regenerate current question with possibly new length
    session.questions[session.current] = {correct:genNumber(cfg.len),user:'',pass:null};
    showFlash();
  }
  // input / reveal: just continue (new settings apply from next question)
}

function doRestart() {
  closeDrawer();
  clearFlashTimers();
  cfg.len   = draftLen;
  cfg.count = draftCount;
  const chip = document.querySelector('#drawer-speed-chips .chip.active');
  cfg.ms = chip ? parseInt(chip.dataset.ms) : cfg.ms;
  setTimeout(()=>{ buildSession(cfg.count); showFlash(); }, 220);
}
</script>
</body>
</html>
