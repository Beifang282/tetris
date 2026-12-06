(()=>{'use strict';
window.NARenderer={create({boardCanvas,holdCanvas,nextCanvas,getState,shapes,colors,types,blockImage,cells,collide}){
const ctx=boardCanvas?.getContext('2d'),hold=holdCanvas?.getContext('2d'),next=nextCanvas?.getContext('2d'),W=10,H=20;
if(!ctx||!hold||!next)throw new Error('NEON ARENA: canvas context unavailable');
const grid=document.createElement('canvas');grid.width=300;grid.height=600;
const g=grid.getContext('2d');g.fillStyle='rgba(10,35,62,.58)';g.fillRect(0,0,300,600);
g.strokeStyle='#a9c5ff12';g.lineWidth=1;
for(let x=0;x<=W;x++){g.beginPath();g.moveTo(x*30,0);g.lineTo(x*30,600);g.stroke()}
for(let y=0;y<=H;y++){g.beginPath();g.moveTo(0,y*30);g.lineTo(300,y*30);g.stroke()}
let refreshFrame=0;
function refresh(){if(refreshFrame)return;refreshFrame=requestAnimationFrame(()=>{refreshFrame=0;render();drawQueue();drawHold()})}
function cell(c,x,y,size,ghost=false){
const type=typeof c==='number'?types[c-1]:c,index=types.indexOf(type),color=colors[index+1]||colors[1],img=blockImage(type),px=x*size,py=y*size;
if(ghost){ctx.globalAlpha=.22;ctx.fillStyle=color;ctx.fillRect(px+3,py+3,size-6,size-6);ctx.strokeStyle=color;ctx.lineWidth=1.5;ctx.strokeRect(px+2.5,py+2.5,size-5,size-5);ctx.globalAlpha=1;return}
if(img){ctx.save();ctx.imageSmoothingEnabled=true;ctx.drawImage(img,px,py,size,size);ctx.restore();return}
ctx.fillStyle=color;ctx.fillRect(px+1,py+1,size-2,size-2);ctx.fillStyle='#ffffff55';ctx.fillRect(px+2,py+2,size-4,Math.max(2,size*.13));ctx.fillStyle='#0005';ctx.fillRect(px+2,py+size*.78,size-4,size*.13);
}
function preview(c,p){
c.clearRect(0,0,c.canvas.width,c.canvas.height);if(!p)return;
const a=shapes[p.type];if(!a)return;
const xs=a.map(v=>v[0]),ys=a.map(v=>v[1]),minx=Math.min(...xs),maxx=Math.max(...xs),miny=Math.min(...ys),maxy=Math.max(...ys),cols=maxx-minx+1,rows=maxy-miny+1,pad=12,size=Math.min((c.canvas.width-pad*2)/cols,(c.canvas.height-pad*2)/rows),ox=(c.canvas.width-cols*size)/2-minx*size,oy=(c.canvas.height-rows*size)/2-miny*size,img=blockImage(p.type),color=colors[types.indexOf(p.type)+1]||colors[1];
for(const[x,y]of a){const px=ox+x*size,py=oy+y*size;if(img){c.drawImage(img,px,py,size,size)}else{c.fillStyle=color;c.fillRect(px+1,py+1,size-2,size-2);c.fillStyle='#ffffff55';c.fillRect(px+2,py+2,size-4,Math.max(2,size*.12))}}
}
function render(){
const s=getState();if(!s||!s.board)return;
ctx.clearRect(0,0,300,600);ctx.drawImage(grid,0,0);
for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(s.board[y][x])cell(s.board[y][x],x,y,30);
if(s.active&&s.playing){
let gy=s.active.y;while(!collide(s.active,0,gy-s.active.y+1))gy++;
const canFallOneCell=!collide(s.active,0,1);
const progress=canFallOneCell?Math.max(0,Math.min(1,s.fallProgress||0)):0;
const visualY=s.active.y+progress;
for(const[x,y]of cells(s.active)){cell(types.indexOf(s.active.type)+1,s.active.x+x,gy+y,30,true);cell(types.indexOf(s.active.type)+1,s.active.x+x,visualY+y,30)}
}
for(const p of s.particles||[]){ctx.globalAlpha=Math.max(0,p.life/35);ctx.fillStyle=p.color;ctx.fillRect(p.x,p.y,4,4)}
ctx.globalAlpha=1;
if(s.flash){ctx.fillStyle='rgba(80,240,255,'+(s.flash*.12)+')';ctx.fillRect(0,0,300,600);s.setFlash(s.flash*.84<.02?0:s.flash*.84)}
}
function drawQueue(){const s=getState();next.clearRect(0,0,next.canvas.width,next.canvas.height);if(s?.queue?.length)preview(next,s.queue[0])}
function drawHold(){preview(hold,getState()?.held)}
window.addEventListener('resize',refresh,{passive:true});
window.addEventListener('orientationchange',()=>setTimeout(refresh,80),{passive:true});
if(window.visualViewport)window.visualViewport.addEventListener('resize',refresh,{passive:true});
if(typeof ResizeObserver!=='undefined'){const observer=new ResizeObserver(refresh);observer.observe(boardCanvas.parentElement)}
return{render,drawQueue,drawHold,refresh};
}};})();