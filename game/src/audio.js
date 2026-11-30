export class Sound {
  constructor(){this.ctx=null;this.muted=false;this.noise=null;}
  unlock(){
    if(!this.ctx){const Context=globalThis.AudioContext||globalThis.webkitAudioContext;if(!Context)return;this.ctx=new Context();this.master=this.ctx.createGain();this.master.gain.value=.25;this.master.connect(this.ctx.destination);
      this.noise=this.ctx.createBuffer(1,this.ctx.sampleRate*.25,this.ctx.sampleRate);const d=this.noise.getChannelData(0);let n=97;for(let i=0;i<d.length;i++){n=(Math.imul(n,1664525)+1013904223)>>>0;d[i]=n/2147483648-1;}
    }if(this.ctx.state==='suspended')this.ctx.resume().catch(()=>{});
  }
  toggle(){this.muted=!this.muted;if(this.master)this.master.gain.value=this.muted?0:.25;}
  tone(freq,end,duration,wave='sine',gain=.5,delay=0){
    if(!this.ctx||this.muted)return;const t=this.ctx.currentTime+delay,o=this.ctx.createOscillator(),g=this.ctx.createGain();o.type=wave;o.frequency.setValueAtTime(freq,t);o.frequency.exponentialRampToValueAtTime(Math.max(15,end),t+duration);g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(gain,t+.006);g.gain.exponentialRampToValueAtTime(.001,t+duration);o.connect(g);g.connect(this.master);o.start(t);o.stop(t+duration+.02);
  }
  hiss(duration=.12,freq=700){if(!this.ctx||this.muted)return;const t=this.ctx.currentTime,s=this.ctx.createBufferSource(),f=this.ctx.createBiquadFilter(),g=this.ctx.createGain();s.buffer=this.noise;f.type='bandpass';f.frequency.setValueAtTime(freq,t);f.frequency.exponentialRampToValueAtTime(180,t+duration);g.gain.setValueAtTime(.35,t);g.gain.exponentialRampToValueAtTime(.001,t+duration);s.connect(f);f.connect(g);g.connect(this.master);s.start(t);s.stop(t+duration);}
  play(event){
    const type=typeof event==='string'?event:event.type;
    if(type==='ui')this.tone(660,450,.07,'triangle',.18);
    if(type==='swing')this.hiss(.13,1700);
    if(type==='hit'){this.tone(event.heavy?110:155,42,.17,'triangle',.8);this.hiss(.08,470);}
    if(type==='block'){this.tone(1050,730,.16,'triangle',.45);this.tone(1570,1280,.12,'sine',.2);}
    if(type==='ko'){this.tone(100,19,.9,'sine',1);this.hiss(.25,150);}
    if(type==='horn'){this.tone(110,108,.65,'sawtooth',.17);this.tone(165,162,.7,'triangle',.22);}
  }
}
