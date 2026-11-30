import assert from 'node:assert/strict';
import { CHARACTERS, EMPTY_INPUT, STEP } from '../game/src/config.js';
import { startAttack } from '../game/src/fighter.js';
import { createMatch, stepMatch, hitbox, resolveHit } from '../game/src/combat.js';
import { createAI, thinkAI } from '../game/src/ai.js';
import { stageShot, SHOT_NAMES } from '../game/src/shots.js';
const checks=[];
function test(name,fn){fn();checks.push(name);console.log(`PASS ${name}`);}
function active(f,type){startAttack(f,type);f.attack.time=CHARACTERS[f.id].moves[type].startup+.001;}
function simulate(seed){
  const g=createMatch('bramm','ai',seed),brains=[createAI(),createAI()];
  let frames=0;while(g.phase!=='matchEnd'&&frames++<120*240){
    const inputs=g.fighters.map((f,i)=>thinkAI(brains[i],f,g.fighters[1-i],g.rng,STEP));stepMatch(g,inputs,STEP);
  }
  assert.equal(g.phase,'matchEnd','AI match must finish within four minutes');assert.ok(g.winner===0||g.winner===1);assert.equal(g.wins[g.winner],2);
  assert.ok(g.fighters.some(f=>f.hp<100),'AI must actually fight');return [g.winner,g.wins,g.fighters.map(f=>f.hp),frames];
}
test('Two AI fighters complete full matches, deterministically',()=>{
  for(const seed of [1,47,83017,992]){const a=simulate(seed);assert.deepEqual(a,simulate(seed));console.log(`  seed ${seed}: winner P${a[0]+1}, rounds ${a[1].join('-')}, ${Math.round(a[3]*STEP)} seconds`);}
});
test('Guard negates normal damage; heavies and specials only chip',()=>{
  for(const id of Object.keys(CHARACTERS))for(const type of ['light','heavy','special']){
    const g=createMatch(id),[a,b]=g.fighters;b.x=a.x+90;b.guard=true;active(a,type);resolveHit(g,a,b);
    assert.equal(b.hp,type==='light'?100:99,`${id} ${type}`);assert.equal(g.events.at(-1).type,'block');
  }
});
test('Every move has exact configured reach, including mirrored hitboxes and boundary misses',()=>{
  for(const id of Object.keys(CHARACTERS))for(const [type,m] of Object.entries(CHARACTERS[id].moves))for(const facing of [-1,1]){
    const g=createMatch(id),[a,b]=g.fighters;a.x=600;a.facing=facing;active(a,type);const box=hitbox(a);
    assert.equal(box.right-box.left,m.range);assert.equal(facing===1?box.right-a.x:a.x-box.left,m.range);
    b.x=a.x+facing*(m.range+38+.01);resolveHit(g,a,b);assert.equal(b.hp,100,'outside edge misses');
    b.x=a.x+facing*(m.range+38-.01);resolveHit(g,a,b);assert.equal(b.hp,100-m.damage,'inside edge hits');
    resolveHit(g,a,b);assert.equal(b.hp,100-m.damage,'no duplicate hits per window');
  }
  assert.ok(CHARACTERS.bramm.moves.heavy.range>CHARACTERS.sable.moves.light.range);
});
test('Twin Cross resolves two distinct slashes',()=>{
  const g=createMatch('sable'),[a,b]=g.fighters;b.x=a.x+100;active(a,'heavy');resolveHit(g,a,b);
  a.attack.time+=CHARACTERS.sable.moves.heavy.active*.6;resolveHit(g,a,b);assert.equal(b.hp,90);
});
test('Held guard survives blockstun across both Twin Cross hits',()=>{
  const g=createMatch('sable');g.phase='fight';const [a,b]=g.fighters;b.x=a.x+110;active(a,'heavy');
  for(let i=0;i<90;i++)stepMatch(g,[EMPTY_INPUT,{...EMPTY_INPUT,block:true}],STEP);
  assert.equal(b.hp,98,'each slash should deal chip only');
});
test('Fang Rush crosses the opponent and exposes its recovery',()=>{
  const g=createMatch('sable');g.phase='fight';const [a,b]=g.fighters;a.x=480;b.x=650;
  stepMatch(g,[{...EMPTY_INPUT,special:true},EMPTY_INPUT],STEP);
  for(let i=0;i<60;i++)stepMatch(g,[EMPTY_INPUT,EMPTY_INPUT],STEP);
  assert.ok(a.x>b.x,'rush must pass through the opponent');assert.ok(a.attack,'rush remains committed during recovery');
  assert.equal(b.hp,88);assert.equal(a.attack.type,'special');
});
test('Timer expiry awards the higher-health fighter a round',()=>{
  const g=createMatch();g.phase='fight';g.timer=STEP/2;g.fighters[0].hp=69;g.fighters[1].hp=51;
  stepMatch(g,[EMPTY_INPUT,EMPTY_INPUT],STEP);assert.equal(g.timer,0);assert.equal(g.phase,'roundEnd');assert.deepEqual(g.wins,[1,0]);assert.equal(g.endReason,'TIME');
});
test('Tied timer replays the round; KO advances to match victory',()=>{
  const g=createMatch();g.phase='fight';g.timer=0;stepMatch(g,[EMPTY_INPUT,EMPTY_INPUT],STEP);assert.deepEqual(g.wins,[0,0]);
  for(let i=0;i<600;i++)stepMatch(g,[EMPTY_INPUT,EMPTY_INPUT],STEP);assert.equal(g.phase,'fight');
  g.wins=[1,0];g.fighters[1].hp=0;g.fighters[1].dead=true;stepMatch(g,[EMPTY_INPUT,EMPTY_INPUT],STEP);
  for(let i=0;i<400;i++)stepMatch(g,[EMPTY_INPUT,EMPTY_INPUT],STEP);assert.equal(g.phase,'matchEnd');assert.equal(g.winner,0);
});
test('All screenshot states use the real match and exact requested HUD values',()=>{
  for(const name of SHOT_NAMES)assert.ok(stageShot(name));assert.equal(stageShot('invalid'),null);
  const c=stageShot('clash').game;assert.deepEqual(c.fighters.map(f=>f.hp),[100,74]);assert.equal(c.timer,47);assert.deepEqual(c.wins,[0,0]);assert.ok(hitbox(c.fighters[0]));
  const r=stageShot('rush').game;assert.deepEqual(r.fighters.map(f=>f.hp),[63,58]);assert.equal(r.timer,31);assert.ok(r.fighters[0].guard);assert.ok(r.fighters[1].trail.length);
  const k=stageShot('ko').game;assert.deepEqual(k.wins,[2,1]);assert.equal(k.winner,0);assert.ok(k.fighters[1].dead);assert.equal(stageShot('select').selected,'sable');
});
console.log(`\n${checks.length} behavior suites passed.`);
