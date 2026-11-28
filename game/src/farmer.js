// The farmer: he chases from behind. The gap is a 0..100 meter; 0 means caught.
import { CONFIG } from './config.js';

export function createFarmer() {
  return {
    gap: CONFIG.startGap,
    mood: 'chasing', // chasing | searching | closing-in
    taunt: 'Come back here, dinner!',
    tauntTimer: 0,
    runPhase: 0,
  };
}

export function updateFarmer(f, dt, stage, cleanRunning, dashed) {
  f.runPhase += dt * 9;
  f.tauntTimer -= dt;
  if (f.tauntTimer <= 0) {
    f.tauntTimer = 4 + Math.random() * 3;
    const lines = [
      'Come back here, dinner!',
      'You can\'t hide from Thanksgiving!',
      'That turkey is MINE!',
      'Gobble gobble... gotcha soon!',
      'The oven is already hot!',
    ];
    f.taunt = lines[Math.floor(Math.random() * lines.length)];
  }
  // The farmer slowly closes in; clean running buys a little back; a dash buys more.
  let delta = -CONFIG.gapDrain[stage] * dt;
  if (cleanRunning) delta += CONFIG.gapRegen * dt;
  if (dashed) delta += CONFIG.gapDashGain;
  f.gap = Math.max(0, Math.min(100, f.gap + delta));
  f.mood = f.gap > 55 ? 'chasing' : f.gap > 25 ? 'closing-in' : 'searching';
  return f.gap <= 0;
}
