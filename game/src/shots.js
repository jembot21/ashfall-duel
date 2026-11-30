import { createMatch } from './combat.js';
import { CHARACTERS } from './config.js';
import { startAttack } from './fighter.js';
export const SHOT_NAMES=['clash','select','rush','ko'];
export function stageShot(name) {
  if(!SHOT_NAMES.includes(name))return null;
  const g=createMatch('bramm','local',7031);g.phase='fight';g.elapsed=12;g.phaseTime=0;g.timer=47;
  const [b,s]=g.fighters;b.x=466;s.x=737;
  if(name==='select')return {screen:'select',selected:'sable',mode:'local',game:g,time:12};
  if(name==='clash'){
    s.hp=74;s.ghost=87;s.stun=.4;s.vx=200;b.x=435;s.x=750;g.shake=5;
    startAttack(b,'heavy');b.attack.time=CHARACTERS.bramm.moves.heavy.startup+.04;b.attack.landed=[0];g.hitstop=.09;
    g.effects=[{x:775,y:422,life:.35,maxLife:.4,damage:13,blocked:false,rays:Array.from({length:17},()=>({angle:g.rng()*Math.PI*2,length:30+g.rng()*85}))}];
  }
  if(name==='rush'){
    b.x=494;s.x=824;b.hp=63;b.ghost=63;s.hp=58;s.ghost=58;g.timer=31;b.guard=true;b.guardFlash=.2;
    startAttack(s,'special');s.attack.time=.20;s.attack.facing=-1;
    s.trail=Array.from({length:7},(_,i)=>({x:s.x+30+i*23,y:s.y,life:.16-i*.018}));
    g.effects=[{x:603,y:441,life:.36,maxLife:.4,blocked:true,damage:1,rays:Array.from({length:12},()=>({angle:g.rng()*Math.PI*2,length:25+g.rng()*55}))}];
  }
  if(name==='ko'){
    b.x=402;s.x=770;s.hp=0;s.ghost=0;b.hp=42;b.ghost=42;s.dead=true;s.deathProgress=1;b.victory=true;g.wins=[2,1];g.winner=0;g.roundWinner=0;g.round=3;g.phase='matchEnd';g.timer=18;
  }
  return {screen:'game',selected:'bramm',mode:'local',game:g,time:12};
}
