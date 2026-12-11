let muted = localStorage.getItem('muted') === '1';
let ctx;

export const isMuted = () => muted;
export function setMuted(v) {
  muted = v;
  localStorage.setItem('muted', v ? '1' : '0');
}

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

function tone(freq, start, dur, type = 'sine', vol = 0.15) {
  if (muted) return;
  try {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    const t0 = ctx.currentTime + start;
    o.type = type;
    o.frequency.setValueAtTime(freq, t0);
    g.gain.setValueAtTime(vol, t0);
    g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
    o.connect(g).connect(ctx.destination);
    o.start(t0);
    o.stop(t0 + dur + 0.02);
  } catch (e) { /* audio non disponibile */ }
}

export const sound = {
  correct() { tone(660, 0, 0.12); tone(880, 0.1, 0.2); },
  wrong() { tone(200, 0, 0.25, 'sawtooth', 0.1); },
  hint() { tone(440, 0, 0.15, 'triangle'); },
  win() { [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.12, 0.25)); },
};

export function vibrate(p) {
  if (!muted && navigator.vibrate) navigator.vibrate(p);
}

export function burstStars(el) {
  if (reduced() || !el) return;
  const r = el.getBoundingClientRect();
  for (let i = 0; i < 8; i++) {
    const s = document.createElement('span');
    s.className = 'star';
    s.textContent = '⭐';
    s.style.left = r.left + r.width / 2 + 'px';
    s.style.top = r.top + r.height / 2 + 'px';
    const a = (Math.PI * 2 * i) / 8;
    s.style.setProperty('--dx', Math.cos(a) * 70 + 'px');
    s.style.setProperty('--dy', Math.sin(a) * 50 + 'px');
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 800);
  }
}

export function confetti() {
  if (reduced()) return;
  const colors = ['#f43f5e', '#f59e0b', '#22c55e', '#3b82f6', '#a855f7', '#facc15'];
  for (let i = 0; i < 70; i++) {
    const d = document.createElement('div');
    d.className = 'confetto';
    d.style.left = Math.random() * 100 + 'vw';
    d.style.background = colors[i % colors.length];
    d.style.animationDelay = Math.random() * 1.2 + 's';
    d.style.animationDuration = 2.2 + Math.random() * 1.8 + 's';
    document.body.appendChild(d);
    setTimeout(() => d.remove(), 5500);
  }
}
