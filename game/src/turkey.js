// The turkey: position, jump/duck/dash physics, lives and pickups.
import { CONFIG } from './config.js';

export function createTurkey() {
  return {
    x: 300,
    y: CONFIG.groundY,
    vy: 0,
    width: 86,
    height: 96,
    ducking: false,
    jumping: false,
    dashing: false,
    dashTimer: 0,
    dashCooldown: 0,
    lives: CONFIG.startLives,
    invulnerable: 0,
    runPhase: 0,
    score: 0,
    corn: 0,
    feathers: 0,
  };
}

export function turkeyJump(t) {
  if (!t.jumping && !t.ducking) {
    t.vy = CONFIG.jumpVelocity;
    t.jumping = true;
    return true;
  }
  return false;
}

export function turkeyDash(t) {
  if (t.dashCooldown <= 0 && !t.dashing) {
    t.dashing = true;
    t.dashTimer = CONFIG.dashTime;
    t.dashCooldown = CONFIG.dashCooldown;
    return true;
  }
  return false;
}

export function updateTurkey(t, dt, speed) {
  t.runPhase += dt * (speed / 28);
  if (t.dashCooldown > 0) t.dashCooldown -= dt;
  if (t.invulnerable > 0) t.invulnerable -= dt;
  if (t.dashing) {
    t.dashTimer -= dt;
    if (t.dashTimer <= 0) t.dashing = false;
  }
  if (t.jumping) {
    t.vy += CONFIG.gravity * dt;
    t.y += t.vy * dt;
    if (t.y >= CONFIG.groundY) {
      t.y = CONFIG.groundY;
      t.vy = 0;
      t.jumping = false;
    }
  }
  t.score += speed * dt * 0.01 * CONFIG.distanceScore;
}

export function turkeyBox(t) {
  // Forgiving hitbox: a little smaller than the drawn turkey.
  const h = t.ducking ? 52 : 88;
  return { x: t.x - 30, y: t.y - h, w: 64, h };
}
