// All drawing: hand-drawn Canvas art, one autumn palette, no image files.
import { CONFIG } from './config.js';

const SKY = ['#ffd9a0', '#f7c873', '#e8a04c'];
const HILL = ['#c98a3d', '#a96f2e', '#8a5a24'];

export function drawBackground(ctx, stage, distance) {
  const { width: W, height: H, groundY } = CONFIG;
  const sky = ctx.createLinearGradient(0, 0, 0, groundY);
  sky.addColorStop(0, SKY[stage]);
  sky.addColorStop(1, '#fbe3b0');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, groundY);

  // Sun and drifting clouds.
  ctx.fillStyle = '#fff3c4';
  ctx.beginPath();
  ctx.arc(1080, 110, 52, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  for (let i = 0; i < 3; i++) {
    const cx = ((distance * 6 + i * 520) % 1500) - 120;
    ctx.beginPath();
    ctx.ellipse(cx, 90 + i * 46, 74, 22, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // Falling leaves.
  ctx.fillStyle = '#d97b29';
  for (let i = 0; i < 9; i++) {
    const lx = ((distance * 30 + i * 173) % 1360) - 40;
    const ly = 120 + ((i * 97 + distance * 8) % 420);
    ctx.save();
    ctx.translate(lx, ly);
    ctx.rotate(Math.sin(distance + i) * 0.6);
    ctx.fillRect(-7, -4, 14, 8);
    ctx.restore();
  }
  // Hills.
  ctx.fillStyle = HILL[stage];
  ctx.beginPath();
  ctx.moveTo(0, groundY);
  for (let x = 0; x <= W; x += 40) {
    ctx.lineTo(x, groundY - 60 - Math.sin((x + distance * 12) * 0.004) * 42);
  }
  ctx.lineTo(W, groundY);
  ctx.closePath();
  ctx.fill();

  if (stage === 0) drawFarmyard(ctx, distance);
  else if (stage === 1) drawBarn(ctx, distance);
  else drawKitchen(ctx, distance);

  // Ground.
  ctx.fillStyle = stage === 2 ? '#b07a4e' : '#9c6b33';
  ctx.fillRect(0, groundY, W, H - groundY);
  ctx.fillStyle = stage === 2 ? '#c08d5e' : '#7d9b4a';
  ctx.fillRect(0, groundY, W, 14);
  ctx.fillStyle = 'rgba(0,0,0,0.12)';
  for (let i = 0; i < 14; i++) {
    const gx = ((distance * 40 + i * 97) % 1360) - 40;
    ctx.fillRect(gx, groundY + 30 + (i % 4) * 22, 26, 5);
  }
}

function drawFarmyard(ctx, distance) {
  const { groundY } = CONFIG;
  // Fence posts scrolling past.
  ctx.fillStyle = '#8a5a24';
  for (let i = 0; i < 9; i++) {
    const fx = ((distance * 40 + i * 160) % 1440) - 80;
    ctx.fillRect(fx, groundY - 66, 10, 66);
    ctx.fillRect(fx - 8, groundY - 60, 26, 8);
  }
  ctx.fillRect(0, groundY - 44, CONFIG.width, 6);
  // Pumpkin patch and a tree.
  ctx.fillStyle = '#e07b24';
  for (let i = 0; i < 4; i++) {
    const px = 180 + i * 330 - ((distance * 40) % 330);
    ctx.beginPath();
    ctx.ellipse(px, groundY - 14, 26, 18, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  const tx = 900 - ((distance * 14) % 1400);
  ctx.fillStyle = '#7a4a21';
  ctx.fillRect(tx, groundY - 190, 22, 190);
  ctx.fillStyle = '#c96a1e';
  ctx.beginPath();
  ctx.arc(tx + 11, groundY - 230, 84, 0, Math.PI * 2);
  ctx.fill();
}

function drawBarn(ctx, distance) {
  const { groundY } = CONFIG;
  // Big red barn wall with a hayloft door, scrolling slowly.
  const bx = 700 - ((distance * 10) % 1500);
  ctx.fillStyle = '#a63d2a';
  ctx.fillRect(bx, groundY - 300, 520, 300);
  ctx.fillStyle = '#7e2c1e';
  ctx.fillRect(bx, groundY - 300, 520, 18);
  ctx.fillStyle = '#5d1f14';
  ctx.fillRect(bx + 200, groundY - 250, 120, 130);
  ctx.strokeStyle = '#f7e8c8';
  ctx.lineWidth = 5;
  ctx.strokeRect(bx + 200, groundY - 250, 120, 130);
  ctx.beginPath();
  ctx.moveTo(bx + 200, groundY - 250);
  ctx.lineTo(bx + 320, groundY - 120);
  ctx.moveTo(bx + 320, groundY - 250);
  ctx.lineTo(bx + 200, groundY - 120);
  ctx.stroke();
  // Hay bales stacked.
  ctx.fillStyle = '#e3b93e';
  for (const [hx, hy] of [[bx + 40, groundY - 52], [bx + 130, groundY - 52], [bx + 85, groundY - 104]]) {
    ctx.beginPath();
    ctx.ellipse(hx, hy, 52, 26, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawKitchen(ctx, distance) {
  const { groundY } = CONFIG;
  // Tiled kitchen wall, a window and hanging pans.
  ctx.fillStyle = '#e8dcc8';
  ctx.fillRect(0, 0, CONFIG.width, groundY);
  ctx.strokeStyle = 'rgba(120,90,60,0.35)';
  ctx.lineWidth = 2;
  for (let y = 40; y < groundY; y += 64) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(CONFIG.width, y);
    ctx.stroke();
  }
  // Window with night sky outside.
  ctx.fillStyle = '#2c3e63';
  ctx.fillRect(80, 70, 220, 170);
  ctx.fillStyle = '#f7e8c8';
  ctx.fillRect(72, 62, 236, 186);
  ctx.fillStyle = '#2c3e63';
  ctx.fillRect(80, 70, 220, 170);
  ctx.fillStyle = '#fff3c4';
  ctx.beginPath();
  ctx.arc(240, 120, 22, 0, Math.PI * 2);
  ctx.fill();
  // Hanging pans and a "THANKSGIVING DINNER" poster.
  ctx.fillStyle = '#5a5a5a';
  for (let i = 0; i < 4; i++) {
    const px = 420 + i * 130;
    ctx.beginPath();
    ctx.arc(px, 130, 34, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(px - 4, 92, 8, 12);
  }
  ctx.fillStyle = '#b3402a';
  ctx.fillRect(980, 210, 240, 130);
  ctx.fillStyle = '#fff3c4';
  ctx.font = 'bold 22px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('THANKSGIVING', 1100, 255);
  ctx.fillText('DINNER 6 PM!', 1100, 288);
}

export function drawTurkey(ctx, t, time) {
  const legSwing = Math.sin(t.runPhase) * 12;
  const bob = t.jumping ? 0 : Math.abs(Math.sin(t.runPhase)) * 3;
  ctx.save();
  ctx.translate(t.x, t.y - bob);
  if (t.invulnerable > 0 && Math.floor(time * 12) % 2 === 0) ctx.globalAlpha = 0.45;
  // Tail fan.
  ctx.fillStyle = '#8a5a24';
  for (let i = -2; i <= 2; i++) {
    ctx.save();
    ctx.rotate(i * 0.42 - 0.1);
    ctx.beginPath();
    ctx.ellipse(-34, -78, 13, 46, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = i === 0 ? '#c96a1e' : '#8a5a24';
    ctx.restore();
  }
  // Legs.
  ctx.strokeStyle = '#e8a13c';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(-8, -18);
  ctx.lineTo(-8 + legSwing, 0);
  ctx.moveTo(10, -18);
  ctx.lineTo(10 - legSwing, 0);
  ctx.stroke();
  // Body.
  ctx.fillStyle = '#7a4a21';
  ctx.beginPath();
  ctx.ellipse(0, -52, 46, 40, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#a06a35';
  ctx.beginPath();
  ctx.ellipse(6, -44, 34, 26, 0, 0, Math.PI * 2);
  ctx.fill();
  // Wing.
  ctx.fillStyle = '#5d3617';
  ctx.beginPath();
  ctx.ellipse(-6, -52, 26, 18, -0.4 + (t.dashing ? -0.5 : 0), 0, Math.PI * 2);
  ctx.fill();
  // Head, beak, wattle, eye.
  ctx.fillStyle = '#7a4a21';
  ctx.beginPath();
  ctx.arc(36, -96, 20, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8a13c';
  ctx.beginPath();
  ctx.moveTo(52, -100);
  ctx.lineTo(72, -94);
  ctx.lineTo(52, -88);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#d43d2a';
  ctx.beginPath();
  ctx.ellipse(44, -80, 6, 12, 0.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.beginPath();
  ctx.arc(42, -102, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#222';
  ctx.beginPath();
  ctx.arc(44, -102, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawFarmer(ctx, f, time) {
  const x = 40 + f.gap * 1.15;
  const legSwing = Math.sin(f.runPhase) * 14;
  ctx.save();
  ctx.translate(x, CONFIG.groundY);
  // Legs and overalls.
  ctx.strokeStyle = '#3a3a6e';
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.moveTo(-6, -52);
  ctx.lineTo(-6 + legSwing, 0);
  ctx.moveTo(8, -52);
  ctx.lineTo(8 - legSwing, 0);
  ctx.stroke();
  ctx.fillStyle = '#3a5a8c';
  ctx.fillRect(-22, -108, 44, 60);
  ctx.fillStyle = '#e8d44d';
  ctx.fillRect(-22, -108, 44, 10);
  // Shirt and arms pumping.
  ctx.fillStyle = '#c94f38';
  ctx.fillRect(-26, -150, 52, 48);
  ctx.strokeStyle = '#c94f38';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(-24, -140);
  ctx.lineTo(-44, -116 + legSwing * 0.5);
  ctx.moveTo(24, -140);
  ctx.lineTo(46, -118 - legSwing * 0.5);
  ctx.stroke();
  // Pitchfork in the right hand.
  ctx.strokeStyle = '#8a6a3a';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(46, -118);
  ctx.lineTo(66, -196);
  ctx.stroke();
  ctx.strokeStyle = '#c8c8c8';
  ctx.lineWidth = 3;
  for (const dx of [-8, 0, 8]) {
    ctx.beginPath();
    ctx.moveTo(66 + dx, -196);
    ctx.lineTo(66 + dx, -214);
    ctx.stroke();
  }
  // Head, straw hat, moustache.
  ctx.fillStyle = '#f0c8a0';
  ctx.beginPath();
  ctx.arc(0, -168, 22, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e3b93e';
  ctx.beginPath();
  ctx.ellipse(0, -184, 40, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(-18, -206, 36, 24);
  ctx.fillStyle = '#5a3a1a';
  ctx.fillRect(-16, -128, 32, 8);
  ctx.fillStyle = '#222';
  ctx.beginPath();
  ctx.arc(8, -172, 3, 0, Math.PI * 2);
  ctx.arc(-8, -172, 3, 0, Math.PI * 2);
  ctx.fill();
  // Speech bubble.
  if (f.gap < 60) {
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.ellipse(x + 120, -250, 110, 30, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#222';
    ctx.font = 'bold 15px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(f.taunt, x + 120, -245);
  }
  ctx.restore();
}

export function drawObstacles(ctx, world) {
  for (const o of world.obstacles) drawObstacle(ctx, o);
  for (const p of world.pickups) drawPickup(ctx, p);
}

function drawObstacle(ctx, o) {
  const { groundY } = CONFIG;
  if (o.kind === 'oven') {
    ctx.save();
    ctx.translate(o.x, groundY);
    ctx.fillStyle = '#3a3a3a';
    ctx.fillRect(0, -110, 92, 110);
    ctx.fillStyle = '#5a5a5a';
    ctx.fillRect(6, -104, 80, 92);
    ctx.fillStyle = '#1a1a1a';
    ctx.fillRect(14, -72, 64, 56);
    ctx.fillStyle = '#ff7b1c';
    ctx.beginPath();
    ctx.moveTo(22, -20);
    ctx.quadraticCurveTo(30, -52, 46, -52);
    ctx.quadraticCurveTo(62, -52, 70, -20);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#ffd23e';
    ctx.beginPath();
    ctx.moveTo(34, -20);
    ctx.quadraticCurveTo(40, -40, 46, -40);
    ctx.quadraticCurveTo(52, -40, 58, -20);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#c8c8c8';
    ctx.fillRect(30, -96, 32, 8);
    ctx.fillStyle = '#e8e8e8';
    ctx.font = 'bold 13px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('HOT!', 46, -82);
    ctx.restore();
  } else if (o.kind === 'hay') {
    ctx.save();
    ctx.translate(o.x + 42, groundY - 28);
    ctx.fillStyle = '#e3b93e';
    ctx.beginPath();
    ctx.ellipse(0, 0, 46, 28, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#b8932a';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(0, 0, 34, 18, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  } else if (o.kind === 'knife') {
    const sway = Math.sin(o.swing) * 26;
    ctx.save();
    ctx.translate(o.x + sway, 0);
    ctx.strokeStyle = '#5a3a1a';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, groundY - 150);
    ctx.stroke();
    // Big carving knife blade.
    ctx.fillStyle = '#dfe6ea';
    ctx.beginPath();
    ctx.moveTo(-12, groundY - 150);
    ctx.lineTo(14, groundY - 150);
    ctx.lineTo(14, groundY - 30);
    ctx.quadraticCurveTo(0, groundY - 8, -12, groundY - 30);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#8a97a0';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.moveTo(-6, groundY - 146);
    ctx.lineTo(8, groundY - 146);
    ctx.lineTo(-2, groundY - 60);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#5a3a1a';
    ctx.fillRect(-14, groundY - 186, 28, 40);
    ctx.fillStyle = '#d43d2a';
    ctx.font = 'bold 13px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('DUCK!', 0, groundY - 196);
    ctx.restore();
  } else {
    // Mud puddle.
    ctx.fillStyle = '#6b4a2a';
    ctx.beginPath();
    ctx.ellipse(o.x + 65, groundY - 4, 68, 12, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#8a6a42';
    ctx.beginPath();
    ctx.ellipse(o.x + 65, groundY - 6, 46, 7, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawPickup(ctx, p) {
  ctx.save();
  ctx.translate(p.x, p.y);
  if (p.kind === 'corn') {
    ctx.fillStyle = '#f7c948';
    ctx.beginPath();
    ctx.ellipse(0, 0, 12, 20, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#5a8c3a';
    ctx.beginPath();
    ctx.moveTo(-12, -8);
    ctx.lineTo(-20, 22);
    ctx.lineTo(-4, 12);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(12, -8);
    ctx.lineTo(20, 22);
    ctx.lineTo(4, 12);
    ctx.closePath();
    ctx.fill();
  } else {
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.ellipse(0, 0, 9, 22, 0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#c8c8c8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, -20);
    ctx.lineTo(0, 20);
    ctx.stroke();
  }
  ctx.restore();
}

export function drawHUD(ctx, game) {
  const { width: W } = CONFIG;
  const { turkey, farmer, world } = game;
  ctx.save();
  // Top bar.
  ctx.fillStyle = 'rgba(40,24,8,0.72)';
  ctx.fillRect(0, 0, W, 64);
  ctx.fillStyle = '#fff3c4';
  ctx.font = 'bold 24px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText(`SCORE ${Math.floor(turkey.score)}`, 24, 42);
  ctx.fillText(`DISTANCE ${Math.floor(world.distance)}m / ${CONFIG.escapeDistance}m`, 300, 42);
  ctx.fillText(`STAGE ${world.stage + 1} · ${CONFIG.stageNames[world.stage]}`, 700, 42);
  // Hearts.
  ctx.font = '28px Georgia, serif';
  ctx.fillStyle = '#ff5a5a';
  let hearts = '';
  for (let i = 0; i < CONFIG.startLives; i++) hearts += i < turkey.lives ? '♥' : '♡';
  ctx.fillText(hearts, 1080, 42);
  // Farmer gap bar.
  ctx.fillStyle = 'rgba(40,24,8,0.72)';
  ctx.fillRect(24, 76, 300, 30);
  ctx.fillStyle = '#d43d2a';
  ctx.fillRect(28, 80, 292 * (1 - farmer.gap / 100), 22);
  ctx.fillStyle = '#7dd87d';
  ctx.fillRect(28 + 292 * (1 - farmer.gap / 100), 80, 292 * (farmer.gap / 100), 22);
  ctx.fillStyle = '#fff';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.fillText(`FARMER ${Math.floor(farmer.gap)}m BEHIND`, 30, 96);
  // Dash cooldown.
  ctx.fillStyle = 'rgba(40,24,8,0.72)';
  ctx.fillRect(W - 264, 76, 240, 30);
  ctx.fillStyle = turkey.dashCooldown <= 0 ? '#ffd23e' : '#8a8a8a';
  ctx.fillRect(W - 260, 80, 232 * (turkey.dashCooldown <= 0 ? 1 : 1 - turkey.dashCooldown / CONFIG.dashCooldown), 22);
  ctx.fillStyle = '#fff';
  ctx.font = 'bold 14px Georgia, serif';
  ctx.fillText(turkey.dashCooldown <= 0 ? 'DASH READY (Space / Click)' : 'DASH...', W - 258, 96);
  // Stage banner.
  if (world.bannerTimer > 0) {
    ctx.globalAlpha = Math.min(1, world.bannerTimer);
    ctx.fillStyle = 'rgba(40,24,8,0.8)';
    ctx.fillRect(0, 300, W, 84);
    ctx.fillStyle = '#ffd23e';
    ctx.font = 'bold 44px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(world.banner, W / 2, 356);
    ctx.globalAlpha = 1;
  }
  ctx.restore();
}

export function drawTitle(ctx, time) {
  const { width: W, height: H } = CONFIG;
  ctx.save();
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, '#f7b267');
  sky.addColorStop(1, '#e08e45');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#7d9b4a';
  ctx.fillRect(0, 620, W, H - 620);
  // Big title.
  ctx.fillStyle = '#5d2e0e';
  ctx.font = 'bold 92px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('GOBBLE DASH', W / 2, 180);
  ctx.fillStyle = '#d43d2a';
  ctx.font = 'bold 40px Georgia, serif';
  ctx.fillText('— THANKSGIVING ESCAPE —', W / 2, 236);
  ctx.fillStyle = '#fff3c4';
  ctx.font = '24px Georgia, serif';
  ctx.fillText('You are the turkey. Thanksgiving dinner is at 6 PM.', W / 2, 300);
  ctx.fillText('Outrun the farmer, jump the ovens, duck the carving knives,', W / 2, 336);
  ctx.fillText('and reach the forest gate 1500m away — or become dinner.', W / 2, 372);
  // Controls card.
  ctx.fillStyle = 'rgba(40,24,8,0.75)';
  ctx.fillRect(340, 410, 600, 130);
  ctx.fillStyle = '#fff3c4';
  ctx.font = 'bold 22px Georgia, serif';
  ctx.fillText('↑ / W / Space — JUMP      ↓ / S — DUCK', W / 2, 452);
  ctx.fillText('Shift / Click — DASH away from the farmer', W / 2, 490);
  ctx.fillText('Grab corn (+50) and feathers (+100) for score', W / 2, 522);
  // Blinking start prompt.
  if (Math.floor(time * 2) % 2 === 0) {
    ctx.fillStyle = '#ffd23e';
    ctx.font = 'bold 34px Georgia, serif';
    ctx.fillText('PRESS ENTER OR CLICK TO START', W / 2, 600);
  }
  // Decorative turkey on the title.
  ctx.save();
  ctx.translate(180, 640);
  ctx.scale(1.4, 1.4);
  drawTurkey(ctx, { x: 0, y: 0, runPhase: 0, jumping: false, ducking: false, dashing: false, invulnerable: 0 }, time);
  ctx.restore();
  ctx.restore();
}

export function drawEnd(ctx, game, escaped) {
  const { width: W, height: H } = CONFIG;
  const { turkey, world } = game;
  ctx.save();
  ctx.fillStyle = escaped ? 'rgba(30,80,40,0.88)' : 'rgba(90,20,10,0.88)';
  ctx.fillRect(0, 0, W, H);
  ctx.textAlign = 'center';
  if (escaped) {
    ctx.fillStyle = '#ffd23e';
    ctx.font = 'bold 84px Georgia, serif';
    ctx.fillText('ESCAPED!', W / 2, 220);
    ctx.fillStyle = '#fff3c4';
    ctx.font = '30px Georgia, serif';
    ctx.fillText('You made it to the forest. Thanksgiving is cancelled', W / 2, 290);
    ctx.fillText('— for you, at least. The farmer is still looking.', W / 2, 332);
  } else {
    ctx.fillStyle = '#ff8a7a';
    ctx.font = 'bold 84px Georgia, serif';
    ctx.fillText('CAUGHT!', W / 2, 220);
    ctx.fillStyle = '#fff3c4';
    ctx.font = '30px Georgia, serif';
    ctx.fillText('The farmer got you. Dinner is served at 6 PM.', W / 2, 290);
    ctx.fillText('Next year, run faster.', W / 2, 332);
  }
  ctx.fillStyle = '#fff3c4';
  ctx.font = 'bold 30px Georgia, serif';
  ctx.fillText(`SCORE ${Math.floor(turkey.score)}    DISTANCE ${Math.floor(world.distance)}m`, W / 2, 420);
  ctx.fillText(`CORN ${turkey.corn}    FEATHERS ${turkey.feathers}`, W / 2, 466);
  ctx.fillStyle = '#ffd23e';
  ctx.font = 'bold 32px Georgia, serif';
  ctx.fillText('PRESS R OR CLICK TO PLAY AGAIN', W / 2, 560);
  ctx.restore();
}
