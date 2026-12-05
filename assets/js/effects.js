(()=>{'use strict';
const canvas=document.querySelector('#fxLayer'),ctx=canvas.getContext('2d');
let raf=0,last=0,items=[];
function play(kind='clear',x=150,y=300,scale=1){
  if(items.length>=3)items.shift();
  items.push({x,y,age:0,duration:18,radius:18,scale});
  if(!raf)raf=requestAnimationFrame(loop);
}
function loop(t){
  raf=0;
  if(t-last<32){raf=requestAnimationFrame(loop);return}
  last=t;ctx.clearRect(0,0,300,600);
  for(let i=items.length-1;i>=0;i--){
    const p=items[i],u=p.age/p.duration;
    const radius=p.radius+u*42*p.scale,alpha=(1-u)*.42;
    ctx.save();ctx.globalAlpha=alpha;ctx.strokeStyle='#c8f5ff';ctx.lineWidth=2.2*(1-u)+.5;
    ctx.beginPath();ctx.arc(p.x,p.y,radius,0,Math.PI*2);ctx.stroke();
    ctx.restore();p.age++;
    if(p.age>=p.duration)items.splice(i,1);
  }
  if(items.length)raf=requestAnimationFrame(loop);
}
window.GameFX={play,spark(){},clear(){items.length=0;if(raf){cancelAnimationFrame(raf);raf=0}ctx.clearRect(0,0,300,600)}};
})();