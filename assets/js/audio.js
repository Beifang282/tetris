(()=>{'use strict';
const presets={
  tap:{hits:[{f:142,d:.07,v:.10}]},
  move:{hits:[{f:108,d:.055,v:.075}],cooldown:115},
  rotate:{hits:[{f:132,d:.085,v:.11}],cooldown:105},
  confirm:{hits:[{f:138,d:.09,v:.12},{f:104,d:.085,v:.075,delay:.055}]},
  cancel:{hits:[{f:102,d:.10,v:.10}]},
  error:{hits:[{f:82,d:.13,v:.13},{f:68,d:.15,v:.10,delay:.09}]},
  toggle:{hits:[{f:122,d:.07,v:.095}]},
  level:{hits:[{f:105,d:.12,v:.10},{f:132,d:.12,v:.11,delay:.075},{f:155,d:.14,v:.12,delay:.15}]},
  achievement:{hits:[{f:98,d:.14,v:.12},{f:124,d:.14,v:.12,delay:.08},{f:148,d:.17,v:.13,delay:.16}]},
  notify:{hits:[{f:126,d:.09,v:.10}]},
  place:{hits:[{f:86,d:.13,v:.15}]},
  start:{hits:[{f:112,d:.10,v:.11},{f:142,d:.12,v:.12,delay:.07}]},
  music0:{hits:[{f:98,d:.13,v:.065}]},
  music1:{hits:[{f:110,d:.13,v:.065}]},
  music2:{hits:[{f:123,d:.14,v:.065}]},
  music3:{hits:[{f:139,d:.15,v:.065}]}
};
let enabled=true,context=null,master=null;
const lastPlay=new Map();
function getContext(){
  if(context)return context;
  const AudioContextClass=window.AudioContext||window.webkitAudioContext;
  if(!AudioContextClass)return null;
  context=new AudioContextClass();
  master=context.createGain();
  master.gain.value=.72;
  master.connect(context.destination);
  return context;
}
function woodHit(frequency,duration,volume,when){
  const ctx=getContext();
  if(!ctx||!master)return;
  const filter=ctx.createBiquadFilter();
  filter.type='lowpass';
  filter.frequency.setValueAtTime(480,when);
  filter.Q.setValueAtTime(.7,when);
  const body=ctx.createOscillator();
  const bodyGain=ctx.createGain();
  body.type='sine';
  body.frequency.setValueAtTime(frequency*1.13,when);
  body.frequency.exponentialRampToValueAtTime(frequency,when+Math.min(.035,duration*.4));
  bodyGain.gain.setValueAtTime(.0001,when);
  bodyGain.gain.linearRampToValueAtTime(volume,when+.004);
  bodyGain.gain.exponentialRampToValueAtTime(.0001,when+duration);
  body.connect(bodyGain);
  bodyGain.connect(filter);
  filter.connect(master);
  body.start(when);
  body.stop(when+duration+.01);

  const overtone=ctx.createOscillator();
  const overtoneGain=ctx.createGain();
  overtone.type='sine';
  overtone.frequency.setValueAtTime(Math.min(360,frequency*2.12),when);
  overtoneGain.gain.setValueAtTime(.0001,when);
  overtoneGain.gain.linearRampToValueAtTime(volume*.17,when+.003);
  overtoneGain.gain.exponentialRampToValueAtTime(.0001,when+Math.min(.055,duration*.55));
  overtone.connect(overtoneGain);
  overtoneGain.connect(filter);
  overtone.start(when);
  overtone.stop(when+Math.min(.06,duration)+.01);

  const noiseLength=Math.max(1,Math.floor(ctx.sampleRate*.022));
  const noiseBuffer=ctx.createBuffer(1,noiseLength,ctx.sampleRate);
  const data=noiseBuffer.getChannelData(0);
  for(let i=0;i<noiseLength;i++)data[i]=(Math.random()*2-1)*(1-i/noiseLength);
  const noise=ctx.createBufferSource();
  const noiseFilter=ctx.createBiquadFilter();
  const noiseGain=ctx.createGain();
  noise.buffer=noiseBuffer;
  noiseFilter.type='lowpass';
  noiseFilter.frequency.setValueAtTime(520,when);
  noiseGain.gain.setValueAtTime(volume*.12,when);
  noiseGain.gain.exponentialRampToValueAtTime(.0001,when+.022);
  noise.connect(noiseFilter);
  noiseFilter.connect(noiseGain);
  noiseGain.connect(master);
  noise.start(when);
  noise.stop(when+.024);
}
function play(name){
  if(!enabled)return;
  const key=presets[name]?name:'tap';
  const preset=presets[key];
  const now=performance.now();
  if(preset.cooldown&&now-(lastPlay.get(key)||0)<preset.cooldown)return;
  lastPlay.set(key,now);
  const ctx=getContext();
  if(!ctx)return;
  if(ctx.state==='suspended')ctx.resume().catch(()=>{});
  const base=ctx.currentTime+.008;
  for(const hit of preset.hits)woodHit(hit.f,hit.d,hit.v,base+(hit.delay||0));
}
window.GameAudio={
  play,
  setEnabled(value){enabled=!!value},
  get enabled(){return enabled}
};
})();