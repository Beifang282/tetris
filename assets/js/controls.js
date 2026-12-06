(()=>{'use strict';
window.NAControls={bind({move,rotate,down,hardDrop,hold,pause}){
const repeatTimers=new Map();
const stopRepeat=code=>{const timer=repeatTimers.get(code);if(timer){clearInterval(timer);repeatTimers.delete(code)}};
const startRepeat=(code,fn,delay)=>{stopRepeat(code);repeatTimers.set(code,setInterval(fn,delay))};
const stopAll=()=>{for(const code of [...repeatTimers.keys()])stopRepeat(code)};
const onKeyDown=e=>{
const horizontal=e.code==='ArrowLeft'||e.code==='ArrowRight';
if(['ArrowLeft','ArrowRight','ArrowDown','ArrowUp','Space'].includes(e.code))e.preventDefault();
if(horizontal){
 if(!repeatTimers.has(e.code)){const dir=e.code==='ArrowLeft'?-1:1;move(dir);startRepeat(e.code,()=>move(dir),115)}
 return;
}
if(e.code==='ArrowDown'){
 if(!repeatTimers.has(e.code)){down();startRepeat(e.code,down,45)}
 return;
}
if(e.repeat)return;
if(e.code==='ArrowUp'||e.code==='KeyX')rotate();
else if(e.code==='KeyZ')rotate(-1);
else if(e.code==='Space')hardDrop();
else if(e.code==='KeyC'||e.code==='ShiftLeft')hold();
else if(e.code==='Escape'||e.code==='KeyP')pause();
};
const onKeyUp=e=>{if(['ArrowLeft','ArrowRight','ArrowDown'].includes(e.code))stopRepeat(e.code)};
document.addEventListener('keydown',onKeyDown);
document.addEventListener('keyup',onKeyUp);
window.addEventListener('blur',stopAll);
const onVisibility=()=>{if(document.hidden)stopAll()};
document.addEventListener('visibilitychange',onVisibility);
document.querySelectorAll('[data-act]').forEach(button=>{
const act=button.dataset.act,actions={left:()=>move(-1),right:()=>move(1),rotate,down,hard:hardDrop,hold};
const run=actions[act]||(()=>{});
const stop=()=>{clearInterval(button._repeat);button._repeat=null};
button.addEventListener('pointerdown',e=>{
e.preventDefault();button.setPointerCapture?.(e.pointerId);run();
if(act==='left'||act==='right'){const direction=act==='left'?-1:1;button._repeat=setInterval(()=>move(direction),115)}
else if(act==='down'){button._repeat=setInterval(down,45)}
});
['pointerup','pointercancel','lostpointercapture'].forEach(type=>button.addEventListener(type,stop));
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
return{destroy(){stopAll();window.removeEventListener('blur',stopAll);document.removeEventListener('keydown',onKeyDown);document.removeEventListener('keyup',onKeyUp);document.removeEventListener('visibilitychange',onVisibility);gesture=null}};
}};
})();