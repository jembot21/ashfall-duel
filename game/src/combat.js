import { CHARACTERS, EMPTY_INPUT, seededRandom } from './config.js';
import { createFighter, updateFighter } from './fighter.js';
export function hitbox(f) {
  if (!f.attack) return null;
  const a = f.attack, m = CHARACTERS[f.id].moves[a.type];
  if (a.time < m.startup || a.time >= m.startup + m.active) return null;
  return { left: f.x + (a.facing < 0 ? -m.range : 0), right: f.x + (a.facing > 0 ? m.range : 0), top: f.y - 245, bottom: f.y - 45, range: m.range };
}
export function resolveHit(game, attacker, defender) {
  const box = hitbox(attacker); if (!box || defender.dead) return;
  const a = attacker.attack, m = CHARACTERS[attacker.id].moves[a.type];
  const slice = m.hits ? Math.min(m.hits - 1, Math.floor((a.time - m.startup) / (m.active / m.hits))) : 0;
  if (a.landed.includes(slice)) return;
  if (box.right < defender.x - 38 || box.left > defender.x + 38 || box.bottom < defender.y - CHARACTERS[defender.id].height || box.top > defender.y - 15) return;
  a.landed.push(slice);
  const blocked = defender.guard && defender.facing === -a.facing;
  const damage = blocked ? (a.type === 'light' ? 0 : 1) : m.damage;
  defender.hp = Math.max(0, defender.hp - damage);
  defender.guardFlash = blocked ? .22 : 0;
  defender.stun = blocked ? .10 : m.stun;
  if (!blocked) { defender.attack = null; defender.buffer = null; defender.vx = a.facing * (a.type === 'light' ? 110 : 240); }
  game.hitstop = Math.max(game.hitstop, blocked ? .035 : a.type === 'light' ? .06 : .09);
  game.shake = blocked ? 2 : a.type === 'light' ? 2 : 7;
  const x = defender.x - a.facing * 35, y = defender.y - 155;
  game.effects.push({ x, y, life: .40, maxLife: .40, blocked, damage, rays: Array.from({length: 13}, () => ({ angle: game.rng() * Math.PI * 2, length: 25 + game.rng() * 65 })) });
  game.events.push({ type: blocked ? 'block' : 'hit', heavy: a.type !== 'light' });
  if (!defender.hp) { defender.dead = true; defender.guard = false; game.hitstop = .15; game.events.push({ type: 'ko' }); }
}
export function createMatch(p1 = 'bramm', mode = 'ai', seed = 83017) {
  const game = { mode, p1, rng: seededRandom(seed), wins: [0,0], round: 1, phase: 'intro', phaseTime: 1.8, timer: 60, elapsed: 0, fighters: [], effects: [], events: [], hitstop: 0, shake: 0, winner: null, roundWinner: null };
  resetFighters(game); return game;
}
function resetFighters(g) {
  g.fighters = [createFighter(g.p1, 395, 1, 0), createFighter(g.p1 === 'bramm' ? 'sable' : 'bramm', 885, -1, 1)];
  g.timer = 60; g.hitstop = 0; g.effects = []; g.shake = 0;
}
export function finishRound(g) {
  if (g.phase !== 'fight') return;
  const [a,b] = g.fighters;
  g.roundWinner = a.hp === b.hp ? null : a.hp > b.hp ? 0 : 1;
  if (g.roundWinner !== null) g.wins[g.roundWinner]++;
  g.phase = 'roundEnd'; g.phaseTime = 2.6;
  g.endReason = a.hp <= 0 || b.hp <= 0 ? 'K.O.' : 'TIME';
  if (g.roundWinner !== null) g.fighters[g.roundWinner].victory = true;
}
export function stepMatch(g, inputs = [EMPTY_INPUT,EMPTY_INPUT], dt) {
  g.events = []; g.elapsed += dt;
  g.effects = g.effects.filter(e => (e.life -= dt) > 0); g.shake *= Math.exp(-12 * dt);
  if (g.phase === 'matchEnd') return;
  if (g.phase === 'intro') { g.phaseTime -= dt; if (g.phaseTime <= 0) { g.phase = 'fight'; g.events.push({type:'horn'}); } return; }
  if (g.phase === 'roundEnd') {
    if (g.hitstop > 0) { g.hitstop = Math.max(0, g.hitstop - dt); return; }
    // The first half-second of the collapse plays at quarter speed.
    const cinematicDt = dt * (g.phaseTime > 2.1 ? .25 : 1);
    for (const f of g.fighters) if (f.dead) f.deathProgress = Math.min(1, f.deathProgress + cinematicDt / .45);
    g.phaseTime -= dt;
    if (g.phaseTime <= 0) {
      if (g.wins.some(n => n >= 2)) { g.winner = g.wins[0] >= 2 ? 0 : 1; g.phase = 'matchEnd'; for (const f of g.fighters) f.attack = null; }
      else { g.round++; resetFighters(g); g.phase = 'intro'; g.phaseTime = 1.8; }
    } return;
  }
  if (g.hitstop > 0) { g.hitstop = Math.max(0,g.hitstop-dt); return; }
  g.timer = Math.max(0, g.timer - dt);
  const [a,b] = g.fighters;
  updateFighter(a,b,inputs[0],dt,g.events); updateFighter(b,a,inputs[1],dt,g.events);
  const passing = g.fighters.some(f => f.attack && CHARACTERS[f.id].moves[f.attack.type].pass && hitbox(f));
  if (!passing && Math.abs(a.x-b.x) < 80 && Math.abs(a.y-b.y) < 150) {
    const d = a.x <= b.x ? 1 : -1, push = (80 - Math.abs(a.x-b.x))/2;
    a.x = Math.max(110,Math.min(1170,a.x-d*push)); b.x = Math.max(110,Math.min(1170,b.x+d*push));
  }
  resolveHit(g,a,b); resolveHit(g,b,a);
  if (!a.hp || !b.hp || g.timer === 0) finishRound(g);
}
