import { CHARACTERS } from './config.js';
import { arena, drawFighter, polygon, line } from './render.js';
import { createFighter } from './fighter.js';
export function text(ctx,str,x,y,size=20,color='#f8e6cd',align='left',font='sans-serif') {
  ctx.fillStyle=color;ctx.font=`${font==='Georgia'?'italic ':''}700 ${size}px ${font}`;ctx.textAlign=align;ctx.fillText(str,x,y);
}
function tracked(ctx,str,x,y,size=13,color='#c4b0a8',spacing=3) {
  ctx.font=`700 ${size}px sans-serif`;ctx.fillStyle=color;ctx.textAlign='left';for(const ch of str){ctx.fillText(ch,x,y);x+=ctx.measureText(ch).width+spacing;}
}
export const buttons = [];
function button(ctx,label,x,y,w,h,action,hot=false) {
  buttons.push({x,y,w,h,action});ctx.fillStyle=hot?'#db9251':'#18222bdc';ctx.fillRect(x,y,w,h);ctx.strokeStyle=hot?'#ffe1a2':'#877464';ctx.lineWidth=1;ctx.strokeRect(x+.5,y+.5,w-1,h-1);
  text(ctx,label,x+w/2,y+h/2+7,18,hot?'#251e29':'#f9e4c7','center');
}
export function hitButton(x,y) {return [...buttons].reverse().find(b=>x>=b.x&&x<=b.x+b.w&&y>=b.y&&y<=b.y+b.h)?.action;}
export function controls(ctx,y=652) {
  line(ctx,[[64,y-26],[1216,y-26]],'#8e766a66',1);
  text(ctx,'P1',65,y,14,'#ffc07c');text(ctx,'A / D  MOVE     W  JUMP     S  GUARD',103,y,13);
  text(ctx,'F  LIGHT    G  HEAVY    H  SPECIAL    SHIFT  DASH',103,y+23,13,'#c2b4ad');
  text(ctx,'P2',663,y,14,'#74e1d2');text(ctx,'← / →  MOVE     ↑  JUMP     ↓  GUARD',702,y,13);
  text(ctx,'K  LIGHT    L  HEAVY    ; OR .  SPECIAL    /  DASH',702,y+23,13,'#c2b4ad');
  text(ctx,'HOLD AWAY TO BLOCK  /  DOUBLE-TAP TO DASH  /  ESC OR P: PAUSE  /  M: MUTE',640,y+48,11,'#a99c99','center');
}
function smallTop(ctx,sound) {tracked(ctx,'A S H F A L L   /   D U E L',44,34,12,'#e6ba8c',1);button(ctx,sound.muted?'SOUND OFF [M]':'SOUND ON [M]',1060,15,176,32,'mute');}
export function title(ctx,t,sound) {
  arena(ctx,t);buttons.length=0;
  const a=createFighter('bramm',285,1),b=createFighter('sable',1005,-1);drawFighter(ctx,a,t,1.15);drawFighter(ctx,b,t,1.15);
  const shade=ctx.createLinearGradient(340,0,940,0);shade.addColorStop(0,'#151a2800');shade.addColorStop(.25,'#151a28cc');shade.addColorStop(.75,'#151a28cc');shade.addColorStop(1,'#151a2800');ctx.fillStyle=shade;ctx.fillRect(340,115,600,490);
  smallTop(ctx,sound);tracked(ctx,'ONE PLATFORM. TWO LEGENDS.',424,187,13,'#e8b68d',3);
  text(ctx,'ASHFALL',640,286,94,'#fff0d3','center','Georgia');text(ctx,'D U E L',640,346,49,'#f2ab67','center','Georgia');
  line(ctx,[[484,370],[796,370]],'#d29865',1);
  text(ctx,'THE PIKE WARDEN  /  THE TWIN FANG',640,402,13,'#c8b6ae','center');
  button(ctx,'1P  ·  FACE THE ASH',459,439,362,55,'ai',true);button(ctx,'2P  ·  LOCAL DUEL',459,508,362,55,'local');
  text(ctx,'ENTER: SOLO     •     2: LOCAL',640,589,12,'#dec4ac','center');controls(ctx);
}
export function select(ctx,selected,mode,t,sound) {
  arena(ctx,7);ctx.fillStyle='#101b2cb8';ctx.fillRect(0,55,1280,563);buttons.length=0;smallTop(ctx,sound);
  tracked(ctx,'CHOOSE YOUR LEGEND',64,93,13,'#edb783',4);text(ctx,'A clash of reach and speed.',64,135,33,'#fff1d7','left','Georgia');
  text(ctx,mode==='ai'?'1P VS AI  /  PLAYER 1 SELECT':'LOCAL DUEL  /  PLAYER 1 SELECT',1215,103,13,'#d6e8df','right');
  for(const [i,id] of ['bramm','sable'].entries()) {
    const c=CHARACTERS[id],x=64+i*588,y=160,chosen=selected===id;
    ctx.save();if(chosen){ctx.shadowColor=c.color;ctx.shadowBlur=22;}polygon(ctx,[[x,y],[x+546,y],[x+564,y+18],[x+564,y+373],[x+18,y+373],[x,y+355]],'#142335',chosen?c.color:'#8d796a',chosen?3:1);ctx.restore();
    const wash=ctx.createLinearGradient(x,y,x+560,y+380);wash.addColorStop(0,id==='bramm'?'#a3503b88':'#296f7588');wash.addColorStop(1,'#18213322');ctx.fillStyle=wash;ctx.fillRect(x+3,y+3,558,367);
    // A dedicated art window keeps long weapons away from the move typography.
    ctx.save();ctx.beginPath();ctx.rect(x+3,y+20,239,349);ctx.clip();
    for(let j=0;j<5;j++)line(ctx,[[x+10+j*53,y+370],[x+117+j*53,y+3]],c.color+'13',13);
    const glow=ctx.createRadialGradient(x+120,y+180,5,x+120,y+180,165);glow.addColorStop(0,c.color+'36');glow.addColorStop(1,c.color+'00');ctx.fillStyle=glow;ctx.fillRect(x,y,242,373);
    const f=createFighter(id,x+119,1);f.y=526;f.portrait=true;drawFighter(ctx,f,t,id==='bramm'?1.02:1.13);ctx.restore();
    line(ctx,[[x+242,y+34],[x+242,y+349]],'#d3ae7c48',1);
    text(ctx,chosen?'◆  P1 SELECTED':'P2  /  OPPONENT',x+18,y+24,12,chosen?c.color:'#cdbba8');
    text(ctx,c.name,x+260,y+49,35,c.color,'left','Georgia');tracked(ctx,c.title,x+261,y+72,10,'#e8d3bd',1);
    line(ctx,[[x+260,y+87],[x+541,y+87]],c.color+'66',1);
    let row=y+109;for(const [j,type] of ['light','heavy','special'].entries()) {
      const m=c.moves[type];ctx.fillStyle='#0c182ac4';ctx.fillRect(x+258,row-11,288,45);text(ctx,['F / K','G / L','H / ;'][j],x+268,row+3,13,c.color);text(ctx,m.name,x+268,row+26,21,'#fff4df');row+=51;
    }
    for(let j=0;j<3;j++){text(ctx,['REACH','POWER','SPEED'][j],x+260,y+288+j*25,11,'#e2cdb4');for(let k=0;k<10;k++){ctx.fillStyle=k<c.stats[j]?c.color:'#ffffff14';ctx.fillRect(x+326+k*21,y+278+j*25,16,12);if(k<c.stats[j]){ctx.fillStyle='#ffffff55';ctx.fillRect(x+326+k*21,y+278+j*25,16,2);}}}
    buttons.push({x,y,w:564,h:373,action:id});
    if(chosen){polygon(ctx,[[x+2,y+347],[x+219,y+347],[x+239,y+372],[x+19,y+372]],c.color);text(ctx,'READY TO DUEL',x+112,y+365,12,'#112633','center');}
  }
  ctx.save();ctx.translate(640,348);ctx.rotate(-.08);ctx.lineWidth=8;ctx.strokeStyle='#152337';ctx.font='italic 900 48px Georgia';ctx.textAlign='center';ctx.strokeText('VS',0,0);ctx.fillStyle='#ffe2ac';ctx.fillText('VS',0,0);ctx.restore();
  text(ctx,'← / →  CHOOSE YOUR FIGHTER',64,568,12,'#e4ccae');button(ctx,'BACK',64,586,110,31,'menu');button(ctx,'ENTER THE ARENA  →',906,554,310,54,'start',true);controls(ctx);
}
function portrait(ctx,x,y,id){
  ctx.save();ctx.beginPath();ctx.rect(x,y,54,60);ctx.clip();const f=createFighter(id,x+27,1);f.y=y+175;drawFighter(ctx,f,12,.55);ctx.restore();ctx.strokeStyle=CHARACTERS[id].color;ctx.lineWidth=2;ctx.strokeRect(x,y,54,60);
}
export function hud(ctx,g) {
  for(let i=0;i<2;i++){
    const f=g.fighters[i],c=CHARACTERS[f.id],x=i?765:48,w=467;
    polygon(ctx,[[x-10,27],[x+w+10,27],[x+w+10,128],[x+w-9,145],[x-10,145]],'#101d30ed','#b28d70',1);
    portrait(ctx,i?x+w-59:x+5,38,f.id);
    text(ctx,c.name,i?x+w-72:x+72,61,29,c.color,i?'right':'left','Georgia');text(ctx,i?(g.mode==='local'?'PLAYER 2':'CPU'):'PLAYER 1',i?x+5:x+w-5,51,10,'#ead7be',i?'left':'right');
    const bx=i?x+5:x+72,bw=390,by=74,bh=33;
    ctx.fillStyle='#030914';ctx.fillRect(bx-3,by-3,bw+6,bh+6);
    ctx.fillStyle='#fff8ec';ctx.fillRect(i?bx+bw-f.ghost*bw/100:bx,by,f.ghost*bw/100,bh);
    const grad=ctx.createLinearGradient(0,by,0,by+bh);grad.addColorStop(0,i?'#d3fff0':'#ffe9b5');grad.addColorStop(.25,c.color);grad.addColorStop(1,i?'#399f91':'#c3753e');ctx.fillStyle=grad;ctx.fillRect(i?bx+bw-f.hp*bw/100:bx,by,f.hp*bw/100,bh);
    if(f.ghost>f.hp){const edge=i?bx+bw-f.hp*bw/100:bx+f.hp*bw/100;line(ctx,[[edge,by+2],[edge,by+bh-2]],'#ffffff',3);}
    line(ctx,[[bx,by],[bx+bw,by]],'#ffebbf',2);ctx.strokeStyle='#d9b68a';ctx.lineWidth=1;ctx.strokeRect(bx,by,bw,bh);
    for(let j=1;j<10;j++)line(ctx,[[bx+j*39,by+2],[bx+j*39,by+bh-1]],'#17213445',1);
    for(let j=0;j<2;j++){const px=i?x+w-16-j*31:x+16+j*31,won=g.wins[i]>j;polygon(ctx,[[px,115],[px+11,126],[px,137],[px-11,126]],won?c.color:'#060f20',won?'#fff3cd':'#b2977c',2);if(won)line(ctx,[[px-5,125],[px-1,129],[px+5,121]],'#fff8da',2);}
    text(ctx,`${f.hp} / 100`,i?x+5:x+w-5,134,15,'#fff0d3',i?'left':'right');
  }
  ctx.save();ctx.translate(640,76);ctx.beginPath();ctx.arc(0,0,61,0,Math.PI*2);ctx.fillStyle='#0b172bf5';ctx.fill();ctx.lineWidth=3;ctx.strokeStyle='#dfba8f';ctx.stroke();ctx.beginPath();ctx.arc(0,0,54,-2.65,2.65);ctx.strokeStyle='#ffe3ae';ctx.lineWidth=1;ctx.stroke();ctx.restore();
  text(ctx,String(Math.ceil(g.timer)).padStart(2,'0'),640,99,68,'#fff5dc','center','Georgia');
  text(ctx,`ROUND ${g.round}`,640,163,17,'#ffdab0','center');text(ctx,'FIRST TO 2',640,184,12,'#d8c6b6','center');
  text(ctx,'ASHFALL DUEL',49,171,17,'#fce2bf','left','Georgia');tracked(ctx,'THE CINDER ALTAR',50,191,9,'#c4a89a',2);
  text(ctx,'ESC / P  PAUSE   •   M  MUTE',1230,693,10,'#bdada4','right');
  for(let i=0;i<2;i++){const f=g.fighters[i];if(f.attack){const x=i?1208:72;const name=CHARACTERS[f.id].moves[f.attack.type].name;line(ctx,[[i?982:72,644],[i?1208:298,644]],CHARACTERS[f.id].color+'99',2);text(ctx,name,x,672,21,CHARACTERS[f.id].color,i?'right':'left','Georgia');}}
}
export function overlays(ctx,g,paused,sound) {
  buttons.length=0;
  if(paused) {
    ctx.fillStyle='#101727ce';ctx.fillRect(0,0,1280,720);text(ctx,'DUEL PAUSED',640,280,60,'#fff0d4','center','Georgia');
    button(ctx,'RESUME',470,325,340,52,'resume',true);button(ctx,'RETURN TO MENU',470,391,340,52,'menu');button(ctx,sound.muted?'UNMUTE':'MUTE',470,457,340,45,'mute');return;
  }
  if(g.phase==='intro') {
    ctx.fillStyle='#131a2988';ctx.fillRect(0,240,1280,166);
    text(ctx,`ROUND ${g.round}`,640,292,27,'#e7b37e','center');text(ctx,g.phaseTime>.55?'STEEL YOURSELF':'FIGHT!',640,368,66,'#fff0d3','center','Georgia');
  }
  if(g.phase==='roundEnd') {
    text(ctx,g.endReason,640,291,107,'#fff2cf','center','Georgia');
    text(ctx,g.roundWinner===null?'DRAW — RUN IT BACK':`${CHARACTERS[g.fighters[g.roundWinner].id].name} TAKES THE ROUND`,640,330,19,'#e7be91','center');
  }
  if(g.phase==='matchEnd') {
    // The finish glow sits behind the lettering, leaving its dark outline crisp.
    ctx.save();ctx.translate(760,235);ctx.scale(1,.6);ctx.globalCompositeOperation='screen';
    const glow=ctx.createRadialGradient(0,0,12,0,0,232);glow.addColorStop(0,'#fff2c7b0');glow.addColorStop(.32,'#ffc97580');glow.addColorStop(1,'#ff943900');ctx.fillStyle=glow;ctx.fillRect(-232,-232,464,464);
    for(let i=0;i<16;i++){const a=i*Math.PI/8-.055,r=154+(i%3)*22;polygon(ctx,[[Math.cos(a-.035)*62,Math.sin(a-.035)*62],[Math.cos(a)*r,Math.sin(a)*r],[Math.cos(a+.035)*62,Math.sin(a+.035)*62]],i%2?'#ffe8b74d':'#ffc07930');}
    line(ctx,[[-230,0],[-113,0]],'#ffe3a66b',2);line(ctx,[[113,0],[230,0]],'#ffe3a66b',2);ctx.restore();
    ctx.save();ctx.translate(760,274);ctx.rotate(-.055);
    polygon(ctx,[[-170,-95],[198,-95],[165,7],[-205,7]],'#101d30bc');
    ctx.font='italic 900 132px Georgia';ctx.textAlign='center';ctx.lineJoin='round';ctx.strokeStyle='#111c2f';ctx.lineWidth=12;ctx.strokeText('K.O.',0,-5);ctx.fillStyle='#ffe3a1';ctx.fillText('K.O.',0,-5);ctx.restore();
    ctx.fillStyle='#101d30d9';ctx.fillRect(585,299,350,66);
    text(ctx,`${CHARACTERS[g.fighters[g.winner].id].name} WINS`,760,329,31,'#fff1d1','center','Georgia');
    text(ctx,'THE ASH HAS CHOSEN',760,353,11,'#e9b27e','center');
    text(ctx,'ENTER: REMATCH   ESC: MENU',640,653,15,'#ffe6ba','center');
    button(ctx,'REMATCH',450,672,180,34,'rematch',true);button(ctx,'MENU',650,672,180,34,'menu');
  }
}
