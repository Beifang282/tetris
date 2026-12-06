(()=>{'use strict';
window.NAControls={bind({move,rotate,down,hardDrop,hold,pause}){
const keys={};
document.addEventListener('keydown',e=>{
if(['ArrowLeft','ArrowRight','ArrowDown','ArrowUp','Space'].includes(e.code))e.preventDefault();
if(e.repeat&&e.code!=='ArrowLeft'&&e.code!=='ArrowRight')return;
if(e.code==='ArrowLeft'||e.code==='ArrowRight'){keys[e.code]=true;move(e.code==='ArrowLeft'?-1:1)}
else if(e.code==='ArrowUp'||e.code==='KeyX')rotate();
else if(e.code==='KeyZ')rotate(-1);
else if(e.code==='ArrowDown')down();
else if(e.code==='Space')hardDrop();
else if(e.code==='KeyC'||e.code==='ShiftLeft')hold();
else if(e.code==='Escape'||e.code==='KeyP')pause();
});
document.addEventListener('keyup',e=>{keys[e.code]=false});
document.querySelectorAll('[data-act]').forEach(button=>{
const act=button.dataset.act,actions={left:()=>move(-1),right:()=>move(1),rotate,down,hard:hardDrop,hold};
const run=actions[act]||(()=>{});
button.addEventListener('pointerdown',e=>{
e.preventDefault();button.setPointerCapture?.(e.pointerId);run();
if(act==='left'||act==='right'){const direction=act==='left'?-1:1;button._repeat=setInterval(()=>move(direction),115)}
});
['pointerup','pointercancel','lostpointercapture'].forEach(type=>button.addEventListener(type,()=>{clearInterval(button._repeat);button._repeat=null}));
});
const surface=document.querySelector('#board');let gesture=null;
surface.style.touchAction='none';
surface.addEventListener('pointerdown',e=>{
if(e.pointerType==='mouse')return;e.preventDefault();gesture={x:e.clientX,y:e.clientY};surface.setPointerCapture?.(e.pointerId);
});
surface.addEventListener('pointerup',e=>{
if(!gesture)return;e.preventDefault();
const dx=e.clientX-gesture.x,dy=e.clientY-gesture.y,ax=Math.abs(dx),ay=Math.abs(dy);
if(Math.max(ax,ay)<18)rotate();
else if(ax>ay){const count=Math.max(1,Math.round(ax/34));for(let i=0;i<count;i++)move(dx>0?1:-1)}
else if(dy>0){if(dy>95)hardDrop();else{const count=Math.max(1,Math.round(dy/34));for(let i=0;i<count;i++)down()}}
gesture=null;
});
surface.addEventListener('pointercancel',()=>gesture=null);
return{destroy(){gesture=null;document.removeEventListener('keydown',()=>{});document.removeEventListener('keyup',()=>{})}};
}};
})();