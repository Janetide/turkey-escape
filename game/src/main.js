// Gobble Dash — Thanksgiving Escape: game loop, states, HUD wiring, shot presets.
import { CONFIG } from './config.js';
import { createTurkey, turkeyJump, turkeyDash, updateTurkey } from './turkey.js';
import { createFarmer, updateFarmer } from './farmer.js';
import { createWorld, updateWorld, stageFor } from './world.js';
import {
  drawBackground, drawTurkey, drawFarmer, drawObstacles, drawHUD, drawTitle, drawEnd,
} from './render.js';
import { sounds } from './audio.js';
import { createInput } from './input.js';

export function createGame(seed) {
  return {
    seed: seed || 20261128,
    state: 'title', // title | play | caught | escaped
    time: 0,
    frozen: false, // set for screenshot stills and headless autoplay
    turkey: createTurkey(),
    farmer: createFarmer(),
    world: createWorld(seed || 20261128),
    lastHitAt: -99,
    muted: false,
  };
}

function resetGame(game) {
  const seed = game.seed;
  game.turkey = createTurkey();
  game.farmer = createFarmer();
  game.world = createWorld(seed);
  game.state = 'play';
  game.lastHitAt = -99;
}

function stepGame(game, dt) {
  game.time += dt;
  if (game.state !== 'play') return;
  const { turkey, farmer, world } = game;
  const cleanRunning = game.time - game.lastHitAt > 3;
  const dashed = turkey.dashing && turkey.dashTimer > CONFIG.dashTime - dt - 0.001;
  updateTurkey(turkey, dt, world.speed);
  const stageBefore = world.stage;
  const event = updateWorld(world, dt, turkey);
  if (world.stage > stageBefore) {
    // Reaching a new stage wins back one heart (max 3): narrow escapes stay fair.
    turkey.lives = Math.min(CONFIG.startLives, turkey.lives + 1);
    sounds.stage();
  }
  if (event === 'hit') {
    turkey.lives -= 1;
    turkey.invulnerable = CONFIG.invulnerableTime;
    farmer.gap = Math.max(0, farmer.gap - CONFIG.gapHitLoss);
    world.shake = 0.5;
    world.flash = 0.5;
    game.lastHitAt = game.time;
    sounds.hit();
    if (turkey.lives <= 0) {
      game.state = 'caught';
      sounds.lose();
      return;
    }
  } else if (event === 'mud') {
    farmer.gap = Math.max(0, farmer.gap - 6);
    game.lastHitAt = game.time;
  } else if (event === 'pickup') {
    sounds.pickup();
    farmer.gap = Math.min(100, farmer.gap + CONFIG.gapCornGain);
  }
  const caughtByFarmer = updateFarmer(farmer, dt, world.stage, cleanRunning, dashed);
  if (caughtByFarmer) {
    game.state = 'caught';
    sounds.lose();
    return;
  }
  if (world.distance >= CONFIG.escapeDistance) {
    game.state = 'escaped';
    sounds.win();
  }
}

function renderGame(ctx, game) {
  const { state, world } = game;
  ctx.save();
  if (world.shake > 0) {
    ctx.translate((Math.random() - 0.5) * 10 * world.shake, (Math.random() - 0.5) * 8 * world.shake);
  }
  if (state === 'title') {
    drawTitle(ctx, game.time);
  } else {
    drawBackground(ctx, world.stage, world.distance);
    drawObstacles(ctx, world);
    drawFarmer(ctx, game.farmer, game.time);
    drawTurkey(ctx, game.turkey, game.time);
    drawHUD(ctx, game);
    if (state === 'caught') drawEnd(ctx, game, false);
    else if (state === 'escaped') drawEnd(ctx, game, true);
  }
  if (world.flash > 0) {
    ctx.fillStyle = `rgba(255,40,20,${0.25 * world.flash})`;
    ctx.fillRect(0, 0, CONFIG.width, CONFIG.height);
  }
  ctx.restore();
}

// Screenshot presets: put the game in a photogenic state without playing it live.
export function applyShot(game, name) {
  resetGame(game);
  if (name === 'title') {
    game.state = 'title';
    return;
  }
  if (name === 'escaped') {
    game.state = 'escaped';
    game.turkey.score = 2840;
    game.turkey.corn = 18;
    game.turkey.feathers = 3;
    game.world.distance = 1500;
    game.world.stage = 2;
    return;
  }
  // Play shots: a mid-run moment with the farmer close and hazards ahead.
  game.state = 'play';
  game.turkey.score = name === 'kitchen' ? 1930 : 640;
  game.turkey.corn = name === 'kitchen' ? 12 : 5;
  if (name === 'kitchen') {
    game.world.distance = 1080;
    game.world.stage = 2;
    game.world.obstacles = [
      { kind: 'oven', x: 640, w: 92, h: 110, passed: false, swing: 0 },
      { kind: 'knife', x: 880, w: 26, h: 150, passed: false, swing: 0.8 },
      { kind: 'hay', x: 1080, w: 84, h: 56, passed: false, swing: 0 },
    ];
    game.world.pickups = [
      { kind: 'corn', x: 760, y: CONFIG.groundY - 120, taken: false },
      { kind: 'corn', x: 812, y: CONFIG.groundY - 120, taken: false },
      { kind: 'feather', x: 980, y: CONFIG.groundY - 160, taken: false },
    ];
    game.farmer.gap = 32;
  } else {
    game.world.distance = 186;
    game.world.stage = 0;
    game.world.obstacles = [
      { kind: 'oven', x: 620, w: 92, h: 110, passed: false, swing: 0 },
      { kind: 'knife', x: 900, w: 26, h: 150, passed: false, swing: 0.5 },
      { kind: 'hay', x: 1120, w: 84, h: 56, passed: false, swing: 0 },
    ];
    game.world.pickups = [
      { kind: 'corn', x: 740, y: CONFIG.groundY - 120, taken: false },
      { kind: 'corn', x: 792, y: CONFIG.groundY - 120, taken: false },
    ];
    game.farmer.gap = 48;
    game.turkey.jumping = true;
    game.turkey.vy = -320;
    game.turkey.y = CONFIG.groundY - 96;
  }
  game.world.nextSpawnX = 1400;
}

// Headless autoplay test: drive the real update loop with a scripted player.
// skill 'bot' plays well, 'idle' presses nothing. Returns the outcome.
export function autoplay(game, skill) {
  resetGame(game);
  const dt = 1 / 60;
  let steps = 0;
  const maxSteps = 60 * 240;
  while (game.state === 'play' && steps < maxSteps) {
    if (skill === 'bot') {
      const t = game.turkey;
      const ahead = game.world.obstacles
        .filter((o) => o.x > t.x - 70 && o.x < t.x + 320)
        .sort((a, b) => a.x - b.x);
      const nearest = ahead[0];
      const knifeNear = ahead.some((o) => o.kind === 'knife' && o.x - t.x < 230);
      if (nearest) {
        const dist = nearest.x - t.x;
        if ((nearest.kind === 'oven' || nearest.kind === 'hay') && dist < 130 && !t.jumping) turkeyJump(t);
        if (nearest.kind === 'mud' && dist < 150) turkeyDash(t);
      }
      t.ducking = knifeNear && !t.jumping;
      if (game.farmer.gap < 38) turkeyDash(t);
    }
    stepGame(game, dt);
    steps += 1;
  }
  return {
    skill,
    outcome: game.state,
    distance: Math.floor(game.world.distance),
    score: Math.floor(game.turkey.score),
    lives: game.turkey.lives,
    corn: game.turkey.corn,
    seconds: +(steps / 60).toFixed(1),
  };
}

export function startGame(canvas) {
  const ctx = canvas.getContext('2d');
  const game = createGame(20261128);
  let last = performance.now();

  const input = createInput({
    onJump() {
      if (game.state === 'play' && turkeyJump(game.turkey)) sounds.jump();
    },
    onDash() {
      if (game.state === 'play' && turkeyDash(game.turkey)) sounds.dash();
    },
    onDuck(down) {
      if (game.state === 'play') game.turkey.ducking = down;
    },
    onStart() {
      if (game.state === 'title') { resetGame(game); sounds.gobble(); }
      else if (game.state === 'caught' || game.state === 'escaped') resetGame(game);
    },
    onRestart() {
      if (game.state === 'caught' || game.state === 'escaped') resetGame(game);
    },
    onClick() {
      if (game.state === 'title') { resetGame(game); sounds.gobble(); }
      else if (game.state === 'caught' || game.state === 'escaped') resetGame(game);
      else if (game.state === 'play') { if (turkeyDash(game.turkey)) sounds.dash(); }
    },
    onMute() {
      game.muted = sounds.toggleMute();
    },
  });
  void input;

  function frame(now) {
    if (game.frozen) return;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    stepGame(game, dt);
    renderGame(ctx, game);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  // Debug handle for screenshots and the headless autoplay test.
  window.TURKEY_GAME = {
    game,
    stepGame,
    applyShot,
    autoplay,
    stageFor,
    renderOnce() { renderGame(ctx, game); },
  };
  return game;
}
