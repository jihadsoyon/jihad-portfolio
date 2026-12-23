// Splash-এর সব style HTML-এর head-এ থাকবে, তাই globals.css লোড হওয়ার অপেক্ষা নেই।
const css = `
@property --splash-pct { syntax: "<integer>"; initial-value: 0; inherits: false; }

.splash-overlay {
  position: fixed;
  inset: 0;
  z-index: 100;
  overflow: hidden;
  pointer-events: none;
  animation: splash-gone 0s linear 3.7s forwards;
}
html.splash-skip .splash-overlay { display: none !important; }
html.lang-en .lang-bn, html.lang-bn .lang-en { display: none !important; }

/* Reduced motion পছন্দ করা user-দের জন্য splash দেখাবে না */
@media (prefers-reduced-motion: reduce) {
  .splash-overlay { display: none !important; }
}

/* ---------- দুই অর্ধেক (split curtain) ---------- */
.splash-half {
  position: absolute;
  inset: 0;
  color: #8a9bb0;
  background: radial-gradient(ellipse 60% 50% at 50% 50%, rgba(20,184,166,0.11), transparent 75%), #080e16;
}
.splash-half-top {
  clip-path: inset(0 0 50% 0);
  animation: splash-up 1s cubic-bezier(0.76, 0, 0.24, 1) 2.7s forwards;
}
.splash-half-bottom {
  clip-path: inset(50% 0 0 0);
  animation: splash-down 1s cubic-bezier(0.76, 0, 0.24, 1) 2.7s forwards;
}

/* ---------- Telemetry ---------- */
.splash-meta {
  position: absolute;
  left: 2.25rem;
  font-family: var(--font-jetbrains-mono), ui-monospace, monospace;
  font-size: 0.8125rem;
  line-height: 1.6;
  animation: splash-fade 0.4s ease both;
}
.splash-meta-top { top: calc(2.25rem + env(safe-area-inset-top, 0px)); }
.splash-meta-bottom { bottom: calc(2.25rem + env(safe-area-inset-bottom, 0px)); }
.splash-ok { color: #34d399; margin-left: 0.6em; }
.splash-m { display: none; }

/* একই জায়গায় একটার পর একটা লেখা */
.splash-stack { display: grid; }
.splash-stack > span { grid-area: 1 / 1; }
.splash-stage-1 { animation: splash-fade 0s linear 0.9s reverse both; }
.splash-stage-2 {
  animation:
    splash-fade 0s linear 0.9s backwards,
    splash-hide 0s linear 2.4s forwards;
}
.splash-stage-3 { animation: splash-fade 0s linear 2.4s both; }
.splash-busy { animation: splash-hide 0s linear 2.4s forwards; }

/* ---------- Name ---------- */
.splash-name {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.22em;
  color: #f1f5f9;
  font-size: min(13.5vw, 36vh);
  line-height: 1;
  text-transform: uppercase;
  white-space: nowrap;
  scale: 0.84 1.28; /* reference-এর মতো লম্বা ও চাপা অক্ষর */
  animation: splash-name-in 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) 0.1s both;
}

/* ---------- Percentage ---------- */
.splash-percent {
  position: absolute;
  right: 2.25rem;
  bottom: calc(2rem + env(safe-area-inset-bottom, 0px));
  font-family: var(--font-geist-sans), system-ui, sans-serif;
  font-size: 3.5rem;
  font-weight: 200;
  line-height: 1;
  color: #f1f5f9;
  font-variant-numeric: tabular-nums;
}
.splash-count::before {
  counter-reset: pct var(--splash-pct);
  content: counter(pct);
  animation: splash-count 2.2s cubic-bezier(0.4, 0, 0.2, 1) 0.2s forwards;
}
.splash-sign { color: #06b6d4; }

/* ---------- Slice line ---------- */
.splash-line {
  position: absolute;
  left: 0;
  right: 0;
  top: calc(50% - 1px);
  height: 2px;
  background: #06b6d4;
  box-shadow: 0 0 18px 2px rgba(6,182,212,0.55);
  animation:
    splash-line-in 1s cubic-bezier(0.76, 0, 0.24, 1) 0.3s both,
    splash-line-out 0.6s ease 2.8s forwards;
}

/* ---------- Mobile ---------- */
@media (max-width: 767px) {
  .splash-d { display: none; }
  .splash-m { display: inline; }
  .splash-meta { left: 1.25rem; font-size: 0.6875rem; }
  .splash-meta-top { top: calc(1.5rem + env(safe-area-inset-top, 0px)); }
  .splash-meta-bottom { bottom: calc(1.5rem + env(safe-area-inset-bottom, 0px)); }
  .splash-name {
    flex-direction: column;
    gap: 0.14em;
    font-size: min(19.5vw, 17vh);
    scale: 1;
  }
  .splash-percent {
    right: 1.25rem;
    bottom: calc(1.35rem + env(safe-area-inset-bottom, 0px));
    font-size: 2.5rem;
  }
}

/* ---------- Keyframes ---------- */
@keyframes splash-count { to { --splash-pct: 100; } }
@keyframes splash-fade { from { opacity: 0; } to { opacity: 1; } }
@keyframes splash-hide { to { opacity: 0; } }
@keyframes splash-name-in { from { opacity: 0; transform: scale(1.06); } to { opacity: 1; transform: none; } }
@keyframes splash-line-in { from { transform: scaleX(0); } to { transform: scaleX(1); } }
@keyframes splash-line-out { to { opacity: 0; } }
@keyframes splash-up { to { transform: translateY(-50%); } }
@keyframes splash-down { to { transform: translateY(50%); } }
@keyframes splash-gone { to { visibility: hidden; } }
`;

export default function SplashStyles() {
  return <style dangerouslySetInnerHTML={{ __html: css }} />;
}