import { STEP } from './config.js';
import { createMatch, stepMatch } from './combat.js';
import { Input } from './input.js';
import { createAI, thinkAI } from './ai.js';
import { Sound } from './audio.js';
import { world } from './render.js';
import { title, select, hud, overlays, hitButton } from './ui.js';
import { stageShot } from './shots.js';
const canvas=document.querySelector('#game'),ctx=canvas.getContext('2d');
const sound=new Sound();let screen='title',mode='ai',selected='bramm',game=null,paused=false,brain=createAI(),clock=0,accumulator=0,last=null;
const staged=stageShot(new URLSearchParams(location.search).get('shot'));
if(staged){({screen,mode,selected,game}=staged);clock=staged.time;}
function begin(){game=createMatch(selected,mode);brain=createAI();screen='game';paused=false;input.clear();sound.play('horn');}
function action(value){
  sound.unlock();if(value==='mute'){sound.toggle();return;}
  if(staged)return;
  if(!value)return;sound.play('ui');
  if(value==='ai'||value==='local'){mode=value;screen='select';}
  if(value==='bramm'||value==='sable')selected=value;
  if(value==='start'||value==='rematch')begin();
  if(value==='menu'){screen='title';paused=false;input.clear();}
  if(value==='resume'){paused=false;input.clear();}
}
const input=new Input(canvas,code=>{
  sound.unlock();if(code==='KeyM'){action('mute');return;}if(staged)return;
  if(code==='blur'){if(screen==='game')paused=true;return;}
  if(screen==='title'){if(code==='Enter'||code==='Digit1')action('ai');if(code==='Digit2')action('local');}
  else if(screen==='select'){
    if(['KeyA','ArrowLeft'].includes(code))selected='bramm';if(['KeyD','ArrowRight'].includes(code))selected='sable';
    if(code==='Enter')action('start');if(code==='Escape')action('menu');
  }else if(game.phase==='matchEnd'){if(code==='Enter')action('rematch');if(code==='Escape')action('menu');}
  else if(['Escape','KeyP'].includes(code)){paused=!paused;input.clear();}
},(x,y)=>action(hitButton(x,y)));
function update(dt){
  clock+=dt;input.tick(dt);
  if(screen!=='game'||paused)return;
  const accepting=game.phase==='fight'&&game.hitstop<=0;
  const p1=accepting?input.player(0):undefined,p2=accepting?(mode==='ai'?thinkAI(brain,game.fighters[1],game.fighters[0],game.rng,dt):input.player(1)):undefined;
  stepMatch(game,[p1,p2],dt);for(const e of game.events)sound.play(e);
}
function draw(){
  ctx.clearRect(0,0,1280,720);
  if(screen==='title')title(ctx,clock,sound);
  else if(screen==='select')select(ctx,selected,mode,clock,sound);
  else {world(ctx,game);hud(ctx,game);overlays(ctx,game,paused,sound);}
  if(staged)document.documentElement.dataset.shotReady='true';
}
function frame(timestamp){
  if(last===null)last=timestamp;const delta=Math.min(.1,(timestamp-last)/1000);last=timestamp;
  if(!staged){accumulator+=delta;while(accumulator>=STEP){update(STEP);accumulator-=STEP;}}
  draw();requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
