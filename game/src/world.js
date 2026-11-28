// The world: stages, obstacle and pickup spawning, movement and collisions.
import { CONFIG } from './config.js';
import { makeRandom } from './random.js';

// Obstacle kinds: oven (jump it), hay (jump it), knife (duck under it), mud (dash or slow).
export function createWorld(seed) {
  return {
    rand: makeRandom(seed),
    distance: 0,
    speed: CONFIG.runSpeedStage[0],
    stage: 0,
    obstacles: [],
    pickups: [],
    nextSpawnX: 900,
    banner: '',
    bannerTimer: 0,
    shake: 0,
    flash: 0,
  };
}

export function stageFor(distance) {
  if (distance >= CONFIG.stageAt[2]) return 2;
  if (distance >= CONFIG.stageAt[1]) return 1;
  return 0;
}

function spawnObstacle(w) {
  const r = w.rand;
  const stage = w.stage;
  const roll = r();
  let kind;
  if (stage === 0) kind = roll < 0.5 ? 'oven' : roll < 0.8 ? 'hay' : 'mud';
  else if (stage === 1) kind = roll < 0.35 ? 'oven' : roll < 0.6 ? 'hay' : roll < 0.85 ? 'knife' : 'mud';
  else kind = roll < 0.3 ? 'oven' : roll < 0.5 ? 'knife' : roll < 0.75 ? 'hay' : 'mud';
  const x = CONFIG.width + 80 + r() * 120;
  const base = { kind, x, passed: false, swing: r() * Math.PI * 2 };
  if (kind === 'oven') Object.assign(base, { w: 92, h: 110 });
  else if (kind === 'hay') Object.assign(base, { w: 84, h: 56 });
  else if (kind === 'knife') Object.assign(base, { w: 26, h: 150 });
  else Object.assign(base, { w: 130, h: 18 });
  w.obstacles.push(base);
  // Sometimes a corn trail floats just past the obstacle.
  if (r() < 0.55) {
    const n = 2 + Math.floor(r() * 2);
    for (let i = 0; i < n; i++) {
      w.pickups.push({
        kind: r() < 0.18 ? 'feather' : 'corn',
        x: x + 140 + i * 52,
        y: CONFIG.groundY - (kind === 'knife' ? 46 : 120) - r() * 40,
        taken: false,
      });
    }
  }
}

function boxesOverlap(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

export function obstacleBox(o) {
  if (o.kind === 'knife') {
    // The blade hangs and swings; its tip stops above a ducking turkey's head,
    // so ducking clears it while standing (or a low jump) does not.
    const sway = Math.sin(o.swing) * 26;
    return { x: o.x + sway - 12, y: CONFIG.groundY - 132, w: 30, h: 76 };
  }
  return { x: o.x, y: CONFIG.groundY - o.h, w: o.w, h: o.h };
}

export function updateWorld(w, dt, turkey) {
  const speed = CONFIG.runSpeedStage[w.stage] + (turkey.dashing ? CONFIG.dashSpeed : 0);
  w.speed = speed;
  w.distance += (speed * dt) / 10;
  const newStage = stageFor(w.distance);
  if (newStage !== w.stage) {
    w.stage = newStage;
    w.banner = CONFIG.stageNames[newStage];
    w.bannerTimer = 2.2;
  }
  if (w.bannerTimer > 0) w.bannerTimer -= dt;
  if (w.shake > 0) w.shake -= dt * 3;
  if (w.flash > 0) w.flash -= dt * 3;

  const dx = speed * dt;
  for (const o of w.obstacles) {
    o.x -= dx;
    o.swing += dt * 2.4;
  }
  for (const p of w.pickups) p.x -= dx;
  w.obstacles = w.obstacles.filter((o) => o.x > -220);
  w.pickups = w.pickups.filter((p) => p.x > -60 && !p.taken);

  // Spawn ahead, keeping a fair gap that shrinks as stages get harder.
  const lastX = w.obstacles.length ? Math.max(...w.obstacles.map((o) => o.x)) : 0;
  const minGap = Math.max(240, CONFIG.spawnMinGap - w.stage * 30);
  if (lastX < CONFIG.width - minGap) spawnObstacle(w);

  // Collisions. Returns 'hit' | 'mud' | null.
  const tb = { x: turkey.x - 30, y: turkey.y - (turkey.ducking ? 52 : 88), w: 64, h: turkey.ducking ? 52 : 88 };
  let result = null;
  for (const o of w.obstacles) {
    if (o.passed) continue;
    const ob = obstacleBox(o);
    if (boxesOverlap(tb, ob)) {
      if (o.kind === 'mud') {
        o.passed = true;
        result = 'mud';
      } else if (turkey.invulnerable <= 0) {
        o.passed = true;
        result = 'hit';
      }
    } else if (o.x + o.w < turkey.x - 40) {
      o.passed = true;
    }
  }
  // Pickups.
  for (const p of w.pickups) {
    if (!p.taken && Math.abs(p.x - turkey.x) < 52 && Math.abs(p.y - (turkey.y - 52)) < 64) {
      p.taken = true;
      if (p.kind === 'corn') {
        turkey.corn += 1;
        turkey.score += CONFIG.cornScore;
      } else {
        turkey.feathers += 1;
        turkey.score += CONFIG.featherScore;
      }
      return result || 'pickup';
    }
  }
  return result;
}
