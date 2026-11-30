import { CHARACTERS, FLOOR } from './config.js';
export function createFighter(id, x, facing, player = 0) {
  return { id, player, x, y: FLOOR, vx: 0, vy: 0, facing, hp: 100, ghost: 100, attack: null, stun: 0, guard: false, guardFlash: 0, dash: 0, dashCooldown: 0, walk: 0, trail: [], buffer: null, dead: false, deathProgress: 0, victory: false };
}
export function startAttack(f, type) {
  f.attack = { type, time: 0, landed: [], facing: f.facing };
  f.guard = false;
}
export function updateFighter(f, enemy, input, dt, events) {
  const c = CHARACTERS[f.id];
  f.ghost = Math.max(f.hp, f.ghost - dt * 20);
  f.guardFlash = Math.max(0, f.guardFlash - dt);
  f.dashCooldown = Math.max(0, f.dashCooldown - dt);
  f.stun = Math.max(0, f.stun - dt);
  f.trail = f.trail.filter(p => (p.life -= dt) > 0);
  if (f.dead) return;
  for (const type of ['special', 'heavy', 'light']) if (input[type]) { f.buffer = { type, life: .13 }; break; }
  if (f.buffer) { f.buffer.life -= dt; if (f.buffer.life <= 0) f.buffer = null; }
  if (!f.attack && !f.dash && !f.stun) f.facing = enemy.x >= f.x ? 1 : -1;
  f.guard = !f.attack && !f.dash && (!f.stun || f.guardFlash > 0) && f.y >= FLOOR && (input.block || input.move === -f.facing);
  if (f.buffer && !f.attack && !f.stun && !f.dash && !input.block) {
    startAttack(f, f.buffer.type); events.push({ type: 'swing', fighter: f.player }); f.buffer = null;
  }
  if (input.jump && f.y === FLOOR && !f.stun && !f.attack) { f.vy = -760; f.guard = false; }
  if (input.dash && !f.dashCooldown && !f.attack && !f.stun) {
    f.dash = .14; f.dashDirection = input.move || f.facing; f.dashCooldown = .65; f.guard = false;
  }
  let speed = 0;
  if (f.attack) {
    const a = f.attack, m = c.moves[a.type]; a.time += dt;
    if (a.time >= m.startup && a.time < m.startup + m.active) speed = (m.lunge || 0) * a.facing;
    if (a.time >= m.startup + m.active + m.recovery) f.attack = null;
  } else if (f.dash > 0) { f.dash = Math.max(0, f.dash - dt); speed = f.dashDirection * 850; }
  else if (!f.stun) speed = input.move * c.speed * (input.block ? .25 : 1);
  if (Math.abs(speed) > 500) { f.trail.push({ x: f.x, y: f.y, life: .16 }); if (f.trail.length > 10) f.trail.shift(); }
  f.walk += Math.abs(speed) * dt / 55;
  f.x = Math.max(110, Math.min(1170, f.x + (speed + f.vx) * dt));
  f.vx *= Math.exp(-12 * dt);
  f.vy += 1900 * dt; f.y = Math.min(FLOOR, f.y + f.vy * dt);
  if (f.y === FLOOR) f.vy = 0;
}
