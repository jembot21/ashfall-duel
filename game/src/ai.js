import { CHARACTERS, EMPTY_INPUT } from './config.js';
export function createAI() { return { wait: 0, command: {...EMPTY_INPUT}, lastHp: 100 }; }
export function thinkAI(brain, f, enemy, rng, dt) {
  brain.wait -= dt;
  const result={...brain.command,jump:false,dash:false,light:false,heavy:false,special:false};
  if(brain.wait>0) return result;
  brain.wait=.10+rng()*.16;
  const dir=Math.sign(enemy.x-f.x)||f.facing, distance=Math.abs(enemy.x-f.x), moves=CHARACTERS[f.id].moves;
  const input={...EMPTY_INPUT};
  const threatened=enemy.attack && distance<CHARACTERS[enemy.id].moves[enemy.attack.type].range+70;
  if(threatened && rng()<.64) { input.block=true; if(rng()<.12) {input.move=-dir;input.dash=true;input.block=false;} }
  else if(!f.attack && !f.stun) {
    const r=rng();
    if(distance>moves.light.range-15) {input.move=dir;if(distance>360&&r<.18)input.dash=true;}
    if(distance<moves.light.range+15 && r<.69) input[r<.40?'light':'heavy']=true;
    else if(distance<moves.special.range+120 && r>.66) input.special=true;
    if(enemy.guard&&distance<150&&r>.87) input.jump=true;
  }
  brain.command={move:input.move,block:input.block};brain.lastHp=f.hp;return input;
}
