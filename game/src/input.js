// Keyboard and mouse input: jump, duck, dash, start and restart.
export function createInput(callbacks) {
  const keys = new Set();
  const state = { duckHeld: false };

  function press(action) {
    if (action === 'jump') callbacks.onJump();
    else if (action === 'dash') callbacks.onDash();
    else if (action === 'start') callbacks.onStart();
    else if (action === 'restart') callbacks.onRestart();
  }

  window.addEventListener('keydown', (e) => {
    if (e.repeat) return;
    const k = e.key.toLowerCase();
    if (k === 'arrowup' || k === 'w' || k === ' ') { e.preventDefault(); keys.add('jump'); press('jump'); }
    else if (k === 'arrowdown' || k === 's') { keys.add('duck'); state.duckHeld = true; callbacks.onDuck(true); }
    else if (k === 'shift') { press('dash'); }
    else if (k === 'enter') { press('start'); }
    else if (k === 'r') { press('restart'); }
    else if (k === 'm') { callbacks.onMute(); }
  });
  window.addEventListener('keyup', (e) => {
    const k = e.key.toLowerCase();
    if (k === 'arrowdown' || k === 's') { keys.delete('duck'); state.duckHeld = false; callbacks.onDuck(false); }
    if (k === 'arrowup' || k === 'w' || k === ' ') keys.delete('jump');
  });
  window.addEventListener('mousedown', (e) => {
    if (e.button === 0) callbacks.onClick();
  });
  return { keys, state };
}
