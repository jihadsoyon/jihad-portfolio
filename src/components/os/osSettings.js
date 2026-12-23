export const OS_THEMES = [
  { id: "midnight", label: "Midnight Aurora" },
  { id: "cyberpunk", label: "Cyberpunk" },
  { id: "ember", label: "Ember Graphite" },
];

const THEME_KEY = "os-theme";
const SOUND_KEY = "os-sound";

export function getTheme() {
  if (typeof window === "undefined") return "midnight";
  return localStorage.getItem(THEME_KEY) || "midnight";
}

export function applyTheme(id) {
  document.documentElement.setAttribute("data-os-theme", id);
}

export function setTheme(id) {
  localStorage.setItem(THEME_KEY, id);
  applyTheme(id);
}

export function getSound() {
  if (typeof window === "undefined") return false;
  return localStorage.getItem(SOUND_KEY) === "on";
}

export function setSound(on) {
  localStorage.setItem(SOUND_KEY, on ? "on" : "off");
}

let audioCtx = null;

// Dock click-এ হালকা sound। Sound OFF থাকলে কিছুই করবে না।
export function playClick() {
  if (!getSound()) return;
  try {
    audioCtx ??= new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(880, now);
    osc.frequency.exponentialRampToValueAtTime(440, now + 0.08);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.08, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.1);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.12);
  } catch {
    // Browser audio বন্ধ থাকলে নীরবে skip
  }
}