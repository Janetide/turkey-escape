// Synthesised WebAudio sounds: no audio files, no network.
let ctx = null;
let muted = false;

function audio() {
  if (muted) return null;
  try {
    if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  } catch (e) {
    return null;
  }
}

function tone(freq, dur, type, vol, slideTo) {
  const ac = audio();
  if (!ac) return;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = type || 'sine';
  osc.frequency.setValueAtTime(freq, ac.currentTime);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, ac.currentTime + dur);
  gain.gain.setValueAtTime(vol || 0.12, ac.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + dur);
  osc.connect(gain);
  gain.connect(ac.destination);
  osc.start();
  osc.stop(ac.currentTime + dur);
}

export const sounds = {
  jump() { tone(320, 0.18, 'square', 0.08, 640); },
  dash() { tone(200, 0.22, 'sawtooth', 0.07, 900); },
  hit() { tone(140, 0.3, 'sawtooth', 0.16, 60); },
  pickup() { tone(880, 0.12, 'sine', 0.1, 1320); },
  gobble() {
    tone(300, 0.12, 'square', 0.09, 180);
    setTimeout(() => tone(280, 0.1, 'square', 0.09, 170), 120);
    setTimeout(() => tone(320, 0.14, 'square', 0.09, 200), 230);
  },
  stage() { tone(523, 0.15, 'triangle', 0.1); setTimeout(() => tone(659, 0.15, 'triangle', 0.1), 150); setTimeout(() => tone(784, 0.25, 'triangle', 0.1), 300); },
  win() { [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => tone(f, 0.3, 'triangle', 0.12), i * 160)); },
  lose() { [400, 320, 240, 160].forEach((f, i) => setTimeout(() => tone(f, 0.3, 'sawtooth', 0.09), i * 170)); },
  toggleMute() { muted = !muted; return muted; },
};
