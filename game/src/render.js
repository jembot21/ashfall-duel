import { CHARACTERS } from './config.js';
export function polygon(ctx,points,fill,stroke=null,width=2){ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();if(fill){ctx.fillStyle=fill;ctx.fill();}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.lineJoin='round';ctx.stroke();}}
export function line(ctx,points,color,width=4){ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.strokeStyle=color;ctx.lineWidth=width;ctx.lineCap='round';ctx.lineJoin='round';ctx.stroke();}
function gradient(ctx,x,y,x2,y2,stops){const g=ctx.createLinearGradient(x,y,x2,y2);stops.forEach(([p,c])=>g.addColorStop(p,c));return g;}
function halo(ctx,x,y,r,color){const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00');ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2);}
function ellipse(ctx,x,y,rx,ry,fill){ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);ctx.fillStyle=fill;ctx.fill();}
export function arena(ctx,t=0){
  ctx.fillStyle=gradient(ctx,0,0,0,720,[[0,'#111d37'],[.32,'#65415b'],[.65,'#e79875'],[1,'#272639']]);ctx.fillRect(0,0,1280,720);
  halo(ctx,789,340,340,'#ffc78470');halo(ctx,360,263,230,'#bc799424');
  ellipse(ctx,789,338,99,99,'#ffd4a0');ellipse(ctx,789,338,91,91,'#ffe0af');
  // Long, translucent cloud banks; each depth layer drifts at its own rate.
  for(let i=0;i<17;i++){const x=((i*193+t*(1+i%3))%1590)-155,y=174+(i*47)%238;ctx.save();ctx.globalAlpha=.12+(i%3)*.045;ellipse(ctx,x,y,100+i%5*28,7+i%4*3,'#e9c1b4');ellipse(ctx,x+54,y-7,78,9,'#e9c1b4');ctx.restore();}
  for(let layer=0;layer<3;layer++){
    const base=434+layer*53,col=['#76516a','#523e58','#302e45'][layer];
    for(let i=0;i<10;i++){const x=i*159-80+Math.sin(t*.035+layer)*7,h=44+((i*73+layer*41)%119);
      polygon(ctx,[[x,base],[x+8,base-h],[x+30,base-h-9],[x+35,base-h+5],[x+57,base-h+7],[x+66,base]],col);
      if(i%3===0){ctx.beginPath();ctx.arc(x+99,base-h+46,37,Math.PI,0);ctx.strokeStyle=col;ctx.lineWidth=13;ctx.stroke();line(ctx,[[x+62,base-h+44],[x+62,base+15]],col,13);line(ctx,[[x+136,base-h+44],[x+136,base+15]],col,13);}
    }
    polygon(ctx,[[0,base-4],[160,base-20],[312,base+10],[543,base-19],[813,base+7],[1040,base-20],[1280,base],[1280,720],[0,720]],col);
  }
  // Floating remnants of the ruined altar, suspended in the warm haze.
  for(const [x,y,s] of [[150,259,.8],[1067,310,1],[337,370,.5],[1190,215,.45]]){ctx.save();ctx.translate(x+Math.sin(t*.14+x)*5,y);ctx.scale(s,s);polygon(ctx,[[-60,0],[61,-5],[39,24],[4,72],[-26,27]],'#40374d');polygon(ctx,[[-60,0],[-28,-12],[41,-13],[61,-5],[16,7]],'#a3757b');polygon(ctx,[[-21,-12],[-20,-63],[-5,-66],[1,-13]],'#51445c');line(ctx,[[-51,0],[26,0]],'#dbab92',2);ctx.restore();}
  for(let i=0;i<5;i++){ctx.save();ctx.globalAlpha=.07;polygon(ctx,[[770+i*28,340],[820+i*32,340],[1040+i*75,590],[850+i*48,590]],'#ffddac');ctx.restore();}
  // Lower the sky and distant ruins so their highlights frame the fighters instead of competing.
  ctx.fillStyle=gradient(ctx,0,0,0,573,[[0,'#09112466'],[.68,'#0b122255'],[1,'#11162920']]);ctx.fillRect(0,0,1280,573);
  // Jagged basalt faces and a visibly separate, foreshortened stone fighting surface.
  polygon(ctx,[[51,603],[156,573],[1123,573],[1230,603],[1179,651],[1080,675],[998,711],[854,694],[799,752],[459,744],[363,699],[191,674],[105,646]],'#191c2c','#111828',4);
  for(let i=0;i<16;i++){const x=112+i*67,top=625+(i%3)*3;polygon(ctx,[[x,top],[x+72,top-5],[x+48,675+i%4*18],[x+14,654+i%2*27]],['#343044','#453847','#28283a','#51404a'][i%4]);line(ctx,[[x+7,top+3],[x+18,652],[x+32,659]],'#a36c5650',1);}
  polygon(ctx,[[51,603],[156,573],[1123,573],[1230,603],[1149,630],[134,630]],gradient(ctx,0,573,0,632,[[0,'#b48778'],[.45,'#7f6867'],[1,'#504856']]),'#c1957e',2);
  ctx.save();ctx.beginPath();ctx.moveTo(51,603);ctx.lineTo(156,573);ctx.lineTo(1123,573);ctx.lineTo(1230,603);ctx.lineTo(1149,630);ctx.lineTo(134,630);ctx.closePath();ctx.clip();
  for(let i=0;i<170;i++){const x=65+(i*73.27)%1150,y=576+(i*19.9)%53;line(ctx,[[x,y],[x+7+i%22,y-1]],i%3?'#e5bd9430':'#221f3840',1);}
  for(let i=0;i<17;i++){const x=102+i*66;line(ctx,[[x,575],[x+22,587],[x+10,597],[x+37,611],[x+26,632]],'#29283899',2);line(ctx,[[x+2,575],[x+25,587],[x+13,597]],'#e5bc9770',1);}
  ctx.beginPath();ctx.ellipse(640,608,225,24,0,0,Math.PI*2);ctx.strokeStyle='#e0b38a55';ctx.lineWidth=2;ctx.stroke();ctx.beginPath();ctx.ellipse(640,608,203,20,0,0,Math.PI*2);ctx.stroke();ctx.restore();
  line(ctx,[[75,610],[143,625],[1146,625],[1204,609]],'#f4ba8c',3);
  // Ornamental fire bowls frame the action without competing with the fighters.
  for(const x of [173,1107]){polygon(ctx,[[x-17,577],[x-10,547],[x+10,547],[x+17,577]],'#252c3c','#ad8670',2);polygon(ctx,[[x-30,539],[x+30,539],[x+15,553],[x-15,553]],'#292637','#cca185',2);halo(ctx,x,525,58,'#ff94393a');polygon(ctx,[[x-17,538],[x-12,517],[x-3,526],[x+5,498],[x+18,525],[x+12,540]],'#ff954f');polygon(ctx,[[x-6,539],[x+2,518],[x+9,539]],'#fff1b3');}
  for(let i=0;i<82;i++){const x=(i*167.3+Math.sin(i*7+t*.3)*22)%1280,y=690-((i*83+t*(13+i%9))%570);ctx.globalAlpha=.22+(i%5)*.13;ctx.fillStyle=i%3?'#ffb568':'#ffe4a2';ctx.fillRect(x,y,i%4===0?3:1.5,i%4===0?6:3);}ctx.globalAlpha=1;
  const vignette=ctx.createRadialGradient(640,400,310,640,400,780);vignette.addColorStop(0,'#080c1900');vignette.addColorStop(1,'#080c1977');ctx.fillStyle=vignette;ctx.fillRect(0,0,1280,720);
}
function blade(ctx,x,y,angle,large=false){ctx.save();ctx.translate(x,y);ctx.rotate(angle);
  line(ctx,[[-49,0],[large?222:82,0]],'#101b2a',large?13:10);line(ctx,[[-46,-2],[large?223:75,-2]],large?'#9a6144':'#bff4ed',large?7:5);
  if(large){line(ctx,[[-43,-3],[180,-3]],'#ddb37b',2);for(let i=0;i<5;i++)line(ctx,[[i*10,-6],[i*10,5]],'#382d30',3);
    polygon(ctx,[[174,-5],[183,-51],[226,-71],[215,-30],[225,-18],[244,-8],[218,11],[186,10]],gradient(ctx,176,-65,225,17,[[0,'#ffffdc'],[.4,'#e9e2c8'],[.48,'#8b9eae'],[1,'#e6b87d']]),'#111f31',4);
    polygon(ctx,[[183,-47],[220,-63],[203,-32],[197,-5],[180,-1]],'#f9f4cf');line(ctx,[[185,-47],[219,-63]],'#fff9df',3);polygon(ctx,[[218,-5],[266,0],[218,6]],'#fff4d2','#202d3c',2);line(ctx,[[201,-23],[232,-9],[212,4]],'#536579',2);
    line(ctx,[[209,-54],[228,-54]],'#fffbea',2);line(ctx,[[219,-64],[219,-44]],'#fffbea',2);
  }else{polygon(ctx,[[13,-9],[100,-2],[58,9],[15,8],[29,0]],gradient(ctx,20,-9,35,9,[[0,'#fff9d6'],[.48,'#baffee'],[.5,'#5e9eb0'],[1,'#d8fff1']]),'#132736',3);line(ctx,[[19,-8],[92,-2]],'#f4fff5',2);line(ctx,[[10,-14],[10,14]],'#e3ba79',5);}
  ctx.restore();}
export function drawFighter(ctx,f,t=0,scale=1){
  const c=CHARACTERS[f.id],bramm=f.id==='bramm',a=f.attack,m=a&&c.moves[a.type],active=a&&a.time>=m.startup&&a.time<m.startup+m.active,rush=active&&a.type==='special'&&!bramm;
  // Read existing trail samples only: the echoes never advance or change a fighter.
  for(const [i,p] of (f.trail||[]).entries()){ctx.save();ctx.globalAlpha=Math.min(.3,p.life*2);ctx.translate(p.x,p.y);ctx.scale(f.facing*scale,scale);
    polygon(ctx,[[-85,-15],[-104,-182],[-40,-256],[31,-215],[55,-140],[34,-25]],c.color);
    line(ctx,[[-170-i*9,-173],[16,-173]],'#aaffee',i%2?2:4);
    if(rush&&i%2===0){
      polygon(ctx,[[-39,-220],[-39,-253],[-11,-283],[21,-271],[42,-228],[18,-205]],'#70e8d3','#baffec',2);
      line(ctx,[[-27,-120],[-83,-65],[-87,-19]],'#9affdf',17);line(ctx,[[26,-119],[84,-65],[91,-19]],'#9affdf',17);
      ctx.translate(61,-105);ctx.rotate(.24);ctx.translate(0,105);
      line(ctx,[[32,-214],[61,-193],[69,-161]],'#baffec',14);
      blade(ctx,69,-161,-.05);blade(ctx,-9,-151,1.05);
    }
    ctx.restore();}
  ctx.save();ctx.translate(f.x,f.y);ctx.scale(scale,scale);halo(ctx,0,5,89,'#0b132b55');ellipse(ctx,0,4,f.dead?137:77,10,'#10152680');ellipse(ctx,7,3,f.dead?112:52,5,'#080e2377');ctx.scale(f.facing,1);
  if(f.dead){const p=f.deathProgress??1;ctx.translate(-48*p,-29*p);ctx.scale(1,1-.38*p);ctx.rotate(-1.55*p);ctx.scale(1-.08*p,1-.08*p);}
  const bob=f.dead||a||f.victory?0:Math.sin(t*2.5)*2;ctx.translate(0,bob);
  const stride=rush?45:!a&&!f.guard&&!f.victory?Math.sin(f.walk)*13:0;
  // Silhouettes first, broad lit planes second, restrained engraved detail last.
  ctx.save();ctx.shadowColor='#ffb66f';ctx.shadowBlur=17;
  polygon(ctx,bramm?[[-50,-239],[-78,-210],[-103,-65],[-65,-76],[-46,-53],[-16,-85],[35,-217]]:[[-26,-216],[-65,-217],[-123,-120],[-83,-134],[-101,-96],[-49,-114],[-16,-78],[31,-180]],bramm?'#492c42':'#163d50','#101c2c',5);
  ctx.restore();
  polygon(ctx,bramm?[[-53,-221],[-78,-92],[-56,-110],[-32,-207]]:[[-44,-208],[-99,-129],[-56,-148],[-13,-200]],bramm?'#8b4450':'#327b84');line(ctx,bramm?[[-74,-199],[-96,-76]]:[[-64,-194],[-111,-122]],bramm?'#d47d69':'#79d5c6',3);
  line(ctx,[[-27,-120],[-38-stride,-65],[-42-stride,-19]],'#101f30',bramm?46:32);line(ctx,[[26,-119],[39+stride,-65],[46+stride,-19]],'#101c2b',bramm?49:34);
  line(ctx,[[-28,-115],[-37-stride,-65],[-41-stride,-27]],bramm?'#4c4754':'#2c525e',bramm?29:20);line(ctx,[[27,-115],[39+stride,-66],[46+stride,-25]],bramm?'#76616a':'#365e67',bramm?32:20);
  for(const s of [-1,1]){const x=s<0?-stride:stride;polygon(ctx,[[s*25+x,-90],[s*52+x,-91],[s*58+x,-43],[s*28+x,-49]],bramm?'#a96342':'#376a75','#101f30',3);line(ctx,[[s*28+x,-84],[s*45+x,-85]],bramm?'#edb176':'#a6dbce',3);}
  polygon(ctx,[[-63-stride,-32],[-22-stride,-29],[-13-stride,0],[-77-stride,0]],'#202c3a','#111b2b',4);polygon(ctx,[[23+stride,-32],[60+stride,-31],[82+stride,0],[23+stride,0]],'#28333f','#111b2b',4);line(ctx,[[-72-stride,-4],[-18-stride,-4]],'#bc9a83',3);line(ctx,[[29+stride,-5],[74+stride,-5]],bramm?'#e6b57f':'#8ee2d2',3);
  ctx.save();ctx.translate(rush?61:active?18:f.stun?-30:0,0);
  if(f.stun&&!f.dead){ctx.translate(0,-100);ctx.rotate(-.29);ctx.translate(0,100);}if(rush){ctx.translate(0,-105);ctx.rotate(.24);ctx.translate(0,105);}
  polygon(ctx,bramm?[[-53,-239],[36,-240],[60,-177],[35,-109],[-43,-109],[-62,-175]]:[[-32,-209],[28,-212],[48,-161],[24,-103],[-32,-106],[-46,-162]],gradient(ctx,-65,-220,58,-130,[[0,bramm?'#ffd095':'#d0ffdf'],[.32,bramm?'#f49b56':'#58d4c0'],[.57,bramm?'#c96740':'#278d91'],[1,bramm?'#633641':'#163b51']]),'#101f30',5);
  line(ctx,bramm?[[38,-230],[55,-177],[31,-119]]:[[-36,-207],[-49,-162],[-35,-112]],'#ffd09a',4);
  if(bramm){polygon(ctx,[[-43,-227],[18,-231],[42,-190],[7,-166],[-46,-186]],'#e7a160','#252735',3);polygon(ctx,[[-37,-220],[-4,-222],[-9,-191],[-37,-196]],'#ffc17b');polygon(ctx,[[3,-222],[17,-225],[32,-193],[9,-183]],'#9f583f');line(ctx,[[-3,-221],[-8,-184]],'#ffe6a6',3);
    polygon(ctx,[[9,-164],[43,-187],[31,-128],[2,-126]],'#7c4140');for(let i=0;i<3;i++)line(ctx,[[-35,-153+i*13],[29,-148+i*12]],'#f2b36c',3);
    polygon(ctx,[[-71,-235],[-43,-255],[-16,-244],[0,-218],[-48,-196],[-82,-208]],'#df8b4e','#142333',5);polygon(ctx,[[-71,-233],[-45,-249],[-19,-239],[-45,-223]],'#ffd191');line(ctx,[[-73,-213],[-48,-205],[-11,-223]],'#a7513d',4);
    for(const [x,y] of [[-58,-222],[-34,-233],[-24,-192],[24,-195]])ellipse(ctx,x,y,3,3,'#ffe2a0');
  }else{polygon(ctx,[[-29,-207],[0,-185],[28,-210],[16,-162],[-14,-159]],'#90dfca','#275663',2);polygon(ctx,[[-3,-184],[17,-195],[9,-163],[-13,-159]],'#4daca9');line(ctx,[[-33,-185],[30,-121]],'#142d40',17);line(ctx,[[-33,-186],[30,-123]],'#d0b585',3);for(let i=0;i<3;i++)line(ctx,[[-9+i*8,-163+i*9],[-2+i*8,-170+i*9]],'#f0d7a1',4);}
  polygon(ctx,[[-43,-124],[35,-121],[40,-105],[-45,-105]],'#252b38','#101f30',3);polygon(ctx,[[-7,-124],[13,-124],[13,-105],[-7,-105]],'#e6bc78','#694d46',2);polygon(ctx,[[-3,-120],[9,-120],[9,-109],[-3,-109]],'#29333b');
  if(!bramm){polygon(ctx,[[-25,-104],[-5,-100],[-17,-65],[-34,-45],[-29,-80]],'#6edcc2','#163746',2);polygon(ctx,[[1,-102],[19,-105],[35,-69],[19,-79]],'#2d8e8e');}
  // A closed bronze visor and a teal hood retain readable faces at thumbnail size.
  if(bramm){polygon(ctx,[[-34,-280],[-12,-302],[26,-289],[35,-246],[7,-226],[-29,-245]],gradient(ctx,-30,-290,31,-242,[[0,'#eac18a'],[.36,'#8f9ca2'],[.4,'#384857'],[1,'#1c2c3c']]),'#101f30',5);polygon(ctx,[[-32,-278],[-9,-289],[27,-277],[30,-260],[-29,-259]],'#c98950');line(ctx,[[-24,-257],[25,-257]],'#0c1828',11);line(ctx,[[-17,-258],[-2,-259]],'#fff1bf',3);line(ctx,[[9,-259],[23,-258]],'#fff1bf',3);polygon(ctx,[[-2,-255],[9,-256],[12,-232],[-3,-239]],'#a5a9a1');line(ctx,[[-22,-247],[-12,-239]],'#d6b58c',2);polygon(ctx,[[-17,-297],[-13,-332],[1,-320],[10,-299],[20,-296]],'#ed9854','#142333',3);line(ctx,[[-11,-326],[2,-302]],'#ffe0a1',3);
  }else{polygon(ctx,[[-39,-220],[-39,-253],[-11,-283],[21,-271],[42,-228],[18,-205]],gradient(ctx,-39,-255,38,-211,[[0,'#8edac7'],[.19,'#387e8c'],[.6,'#17495e'],[1,'#102d42']]),'#101e2e',5);line(ctx,[[-34,-250],[-10,-276],[12,-268]],'#adebd2',3);polygon(ctx,[[-18,-251],[18,-250],[28,-222],[-15,-220]],'#d9b59a','#152d40',2);polygon(ctx,[[-18,-249],[6,-247],[10,-232],[-13,-230]],'#f2d4b2');line(ctx,[[-12,-242],[-1,-242]],'#102939',4);line(ctx,[[11,-241],[21,-240]],'#102939',4);line(ctx,[[-10,-242],[-4,-242]],'#efffec',2);line(ctx,[[12,-241],[18,-240]],'#efffec',2);polygon(ctx,[[-24,-233],[27,-231],[19,-207],[-16,-210]],'#15364a','#0f2437',2);line(ctx,[[-14,-226],[18,-223]],'#5eaba9',2);polygon(ctx,[[-27,-224],[-72,-243],[-125,-227],[-92,-219],[-109,-208],[-64,-222]],'#58bfae','#163649',3);line(ctx,[[-67,-235],[-113,-225]],'#bcf2d5',2);}
  let hx=bramm?58:46,hy=bramm?-181:-155,angle=bramm?-.78:-.45;
  if(f.portrait){hx=bramm?19:31;hy=bramm?-103:-176;angle=bramm?-1.38:-1.02;}
  if(f.guard){hx=45;hy=-188;angle=-.96;}
  if(f.victory){hx=37;hy=-242;angle=-1.05;}
  if(a){const p=Math.min(1,a.time/m.startup);if(a.type==='heavy'&&bramm){angle=active?-.055:-2.05+p*.25;hx=active?66:7;hy=active?-181:-253;}else{angle=active?-.05:-1.3+p*.5;hx=active?69:25;hy=bramm?-179:-161;}}
  const arm=(pts,color,w)=>{line(ctx,pts,'#101e2e',w+8);line(ctx,pts,color,w);line(ctx,pts.map(([x,y])=>[x-3,y-5]),bramm?'#ffd08b':'#9de4d0',3);};
  arm([[-29,-210],[-58,-170],[-9,-155]],bramm?'#7a4e48':'#2b6978',bramm?26:17);arm([[32,-214],[f.victory?61:61,f.victory?-251:-193],[hx,hy]],bramm?'#db8e54':'#479d9c',bramm?29:18);
  polygon(ctx,[[hx-18,hy-14],[hx+9,hy-17],[hx+16,hy+12],[hx-12,hy+16]],bramm?'#55606a':'#b6c9b9','#152639',3);line(ctx,[[hx-13,hy-11],[hx+5,hy-13]],bramm?'#efc588':'#eff6ce',3);
  if(f.dead){hx=23;hy=-160;angle=.25;}
  if(f.victory){ctx.save();ctx.translate(hx,hy);ctx.scale(.86,.86);blade(ctx,0,0,angle,bramm);ctx.restore();}else blade(ctx,hx,hy,angle,bramm);if(!bramm)blade(ctx,f.portrait?0:-9,f.portrait?-180:-151,f.dead?-.2:f.portrait?-2.05:active&&a.type==='heavy'?-.65:1.05);
  ctx.restore();
  if(a&&active&&!f.dead){ctx.save();ctx.globalCompositeOperation='screen';const col=bramm?'#ffc375':'#9affec';
    if(rush){for(let i=0;i<9;i++){const y=-107-i*17;line(ctx,[[-280+i*9,y],[51+i*6,y-5]],gradient(ctx,-280,0,100,0,[[0,'#7fffe900'],[.65,'#7fffe970'],[1,'#e4fff6bb']]),i%3?2:4);}polygon(ctx,[[41,-217],[239,-173],[89,-139],[175,-174]],gradient(ctx,30,0,244,0,[[0,'#7fffe900'],[1,'#c0fff3b0']]));}
    else{ctx.beginPath();ctx.ellipse(34,-192,m.range-15,156,-.13,-1.75,.65);ctx.strokeStyle=gradient(ctx,0,-330,260,-130,[[0,'#ffad6100'],[.6,'#ffb96855'],[1,'#fff4d5dc']]);ctx.lineWidth=25;ctx.stroke();ctx.lineWidth=3;ctx.strokeStyle=col;ctx.stroke();}
    ctx.restore();}
  if(f.guard||f.guardFlash>0){ctx.save();ctx.globalCompositeOperation='screen';halo(ctx,90,-165,105,'#77edf238');ctx.beginPath();ctx.ellipse(24,-165,87,127,0,-1.3,1.3);ctx.strokeStyle='#6cddd949';ctx.lineWidth=24;ctx.stroke();ctx.strokeStyle=f.guardFlash?'#effff2':'#a9f4ee';ctx.lineWidth=f.guardFlash?8:4;ctx.stroke();ctx.beginPath();ctx.ellipse(24,-165,101,141,0,-1.14,1.14);ctx.strokeStyle='#aaffeb9a';ctx.lineWidth=2;ctx.stroke();for(let i=0;i<4;i++)line(ctx,[[70,-235+i*42],[99,-215+i*34]],'#c8fff455',2);ctx.restore();}
  ctx.restore();
}
export function effects(ctx,g){for(const e of g.effects){const age=1-e.life/e.maxLife,alpha=Math.min(1,e.life*5);ctx.save();ctx.globalAlpha=alpha;ctx.translate(e.x,e.y);ctx.scale(e.blocked?1.12:1.2,e.blocked?1.12:1.2);ctx.globalCompositeOperation='screen';halo(ctx,0,0,e.blocked?125:162,e.blocked?'#a4fff58c':'#ffac3988');
  if(!e.blocked){ctx.beginPath();ctx.arc(0,0,48+age*118,0,Math.PI*2);ctx.strokeStyle='#fff0c9a0';ctx.lineWidth=4;ctx.stroke();
    // Short, evenly separated hitstop rays converge on the actual effect origin.
    for(let i=0;i<14;i++){const a=i*Math.PI*2/14+.12,x=Math.cos(a),y=Math.sin(a),r=88+(i%3)*13;
      line(ctx,[[x*r,y*r],[x*(r+22+i%3*8),y*(r+22+i%3*8)]],i%2?'#fff5d6b0':'#ffbc6970',i%3?2:3);}
  }
  for(const [i,r] of e.rays.entries()){const start=26+(i%4)*9,end=r.length*(1.28+age),x=Math.cos(r.angle),y=Math.sin(r.angle);line(ctx,[[x*start,y*start],[x*end,y*end]],e.blocked?'#d4fff5':i%3?'#ffbd63':'#fff4ca',e.blocked?(i%3?4:6):(i%3?4:6));polygon(ctx,[[x*(end+12)-3,y*(end+12)],[x*(end+22),y*(end+22)-2],[x*(end+30)+2,y*(end+30)+3]],e.blocked?'#effffb':'#fff0bd');
    if(!e.blocked&&i<8){const spark=r.length*(1.36+age*1.5),sx=Math.cos(r.angle),sy=Math.sin(r.angle);line(ctx,[[sx*spark,sy*spark],[sx*(spark+19),sy*(spark+19)]],i%2?'#ffb45c':'#fff4cf',i%2?3:4);ellipse(ctx,sx*(spark+19),sy*(spark+19),3,3,'#fff5d3');}}
  ctx.save();ctx.rotate(-.25);polygon(ctx,[[0,-93],[15,-28],[74,-48],[34,-9],[105,6],[29,21],[55,74],[9,37],[-9,91],[-21,25],[-88,51],[-36,8],[-99,-23],[-30,-19],[-44,-73],[-12,-33]],e.blocked?'#9efff0':'#ffba55ed');polygon(ctx,[[0,-60],[10,-16],[54,-5],[15,10],[8,57],[-9,16],[-56,6],[-16,-10]],'#ffffe8');ctx.restore();ctx.restore();
  if(!e.blocked){ctx.save();ctx.globalAlpha=alpha*(1-age);ctx.globalCompositeOperation='screen';halo(ctx,e.x,e.y,66,'#fff5cfcc');halo(ctx,e.x,e.y,26,'#ffffff');ellipse(ctx,e.x,e.y,10,10,'#fffff4');ctx.restore();}
  ctx.save();ctx.globalAlpha=alpha;ctx.translate(e.x+(e.blocked?29:41),e.y-(e.blocked?93:110)-age*25);ctx.rotate(-.07);ctx.textAlign='center';ctx.font=`italic 900 ${e.blocked?40:82}px Georgia`;ctx.lineJoin='round';ctx.lineWidth=e.blocked?11:14;ctx.strokeStyle='#17253b';ctx.fillStyle=e.blocked?'#e1fff8':'#fff4cd';const label=e.blocked?'GUARD':`−${e.damage}`;ctx.strokeText(label,0,0);ctx.fillText(label,0,0);ctx.restore();}}
export function world(ctx,g){arena(ctx,g.elapsed);ctx.save();ctx.translate(Math.sin(g.elapsed*137)*g.shake,Math.cos(g.elapsed*113)*g.shake*.5);
  for(const f of g.fighters){ctx.save();
    // A fixed layer separation holds through hitstop, without moving game positions.
    if(g.hitstop>0){const kick=Math.min(3,g.shake*.6);ctx.translate(f.stun?-f.facing*kick:f.facing*kick*.5,f.stun?-kick*.4:kick*.2);}
    drawFighter(ctx,f,g.elapsed,1.18);ctx.restore();}
  effects(ctx,g);
  if(g.phase==='matchEnd'){const winner=g.fighters[g.winner],cx=winner.x,cy=390;ctx.save();ctx.globalCompositeOperation='screen';halo(ctx,cx,cy,240,'#ff9e4760');for(let i=0;i<58;i++){const a=i*2.399,r=54+(i*61)%202,x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r*.78,len=8+(i%4)*4;line(ctx,[[x,y],[x+Math.cos(a)*len,y+Math.sin(a)*len]],i%3?'#ffac62':'#ffe5ad',i%4?3:5);if(i%7===0)halo(ctx,x,y,11,'#ffb85a70');}ctx.restore();}
  ctx.restore();}
