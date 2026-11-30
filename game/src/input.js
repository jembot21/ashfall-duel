const BINDINGS=[{left:'KeyA',right:'KeyD',jump:'KeyW',block:'KeyS',light:'KeyF',heavy:'KeyG',special:['KeyH'],dash:['ShiftLeft','ShiftRight']},{left:'ArrowLeft',right:'ArrowRight',jump:'ArrowUp',block:'ArrowDown',light:'KeyK',heavy:'KeyL',special:['Semicolon','Period'],dash:['Slash']}];
export class Input {
  constructor(canvas,onCommand,onClick) {
    this.held=new Set();this.pressed=new Set();this.buffers=new Map();this.time=0;this.taps=[{},{}];this.double=[false,false];
    const captured=new Set([...BINDINGS.flatMap(b=>Object.values(b).flat()),'Enter','Escape','KeyP','KeyM','Digit1','Digit2','Space']);
    window.addEventListener('keydown',e=>{
      if(captured.has(e.code))e.preventDefault();if(e.repeat)return;
      this.held.add(e.code);this.pressed.add(e.code);this.buffers.set(e.code,.14);
      for(let i=0;i<2;i++)for(const code of [BINDINGS[i].left,BINDINGS[i].right])if(code===e.code){if(this.time-(this.taps[i][code]??-9)<.24)this.double[i]=true;this.taps[i][code]=this.time;}
      onCommand(e.code);
    });
    window.addEventListener('keyup',e=>this.held.delete(e.code));
    window.addEventListener('blur',()=>{this.clear();onCommand('blur');});
    canvas.addEventListener('pointerdown',e=>{const r=canvas.getBoundingClientRect();canvas.focus();onClick((e.clientX-r.left)*1280/r.width,(e.clientY-r.top)*720/r.height);});
  }
  clear(){this.held.clear();this.pressed.clear();this.buffers.clear();this.double=[false,false];}
  tick(dt){this.time+=dt;for(const [key,life] of this.buffers){if(life<=dt)this.buffers.delete(key);else this.buffers.set(key,life-dt);}}
  player(i){
    const b=BINDINGS[i],held=k=>this.held.has(k),take=k=>{if(!this.buffers.has(k))return false;this.buffers.delete(k);return true;};
    const input={move:Number(held(b.right))-Number(held(b.left)),block:held(b.block),jump:take(b.jump),light:take(b.light),heavy:take(b.heavy),special:b.special.map(take).some(Boolean),dash:b.dash.map(take).some(Boolean)||this.double[i]};
    this.double[i]=false;return input;
  }
}
