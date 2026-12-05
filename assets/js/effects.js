(()=>{'use strict';
const canvas=document.querySelector('#fxLayer'),ctx=canvas.getContext('2d');
const sprite=new Image();
let loaded=false,raf=0,last=0,active=[];
sprite.onload=()=>{loaded=true};
function play(kind='clear',x=150,y=300,scale=1){
  if(!loaded&&!sprite.src)sprite.src='./assets/CrispJuice/Sheets/Impacts/ring_shockwave_white.png';
  if(active.length>=2)active.shift();
  active.push({x,y,frame:0,scale:Math.min(scale,1.15)});
  if(!raf)raf=requestAnimationFrame(loop);
}
function loop(t){
  raf=0;
  if(t-last<32){raf=requestAnimationFrame(loop);return}
  last=t;ctx.clearRect(0,0,300,600);
  if(loaded){
    for(let i=active.length-1;i>=0;i--){
      const a=active[i],frame=Math.floor(a.frame),size=112*a.scale;
      ctx.globalAlpha=Math.max(0,1-a.frame/16)*.72;
      ctx.drawImage(sprite,(frame%8)*192,Math.floor(frame/8)*192,192,192,a.x-size/2,a.y-size/2,size,size);
      a.frame+=1;
      if(a.frame>=16)active.splice(i,1);
    }
  }else if(active.length){active.length=0}
  ctx.globalAlpha=1;
  if(active.length)raf=requestAnimationFrame(loop);
}
window.GameFX={
  play,
  spark(){},
  clear(){active.length=0;if(raf){cancelAnimationFrame(raf);raf=0}ctx.clearRect(0,0,300,600)}
};
})();