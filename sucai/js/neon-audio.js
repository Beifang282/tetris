// Optional Web Audio fallback. Call after a user gesture (browser autoplay policy).
export function playNeonTone(type='move'){
  const presets={move:[440,520,.07],rotate:[620,880,.11],lock:[260,180,.14],
    clear:[660,1320,.28],level:[440,880,.38],over:[440,110,.5],select:[740,920,.09]};
  const [start,end,duration]=presets[type]||presets.move;
  const Ctx=window.AudioContext||window.webkitAudioContext;
  if(!Ctx) return;
  const ctx=new Ctx(), osc=ctx.createOscillator(), gain=ctx.createGain();
  osc.type=type==='lock'||type==='select'?'square':'sine';
  osc.frequency.setValueAtTime(start,ctx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(Math.max(1,end),ctx.currentTime+duration);
  gain.gain.setValueAtTime(.0001,ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(.22,ctx.currentTime+.012);
  gain.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+duration);
  osc.connect(gain);gain.connect(ctx.destination);osc.start();osc.stop(ctx.currentTime+duration+.02);
  osc.onended=()=>ctx.close();
}
