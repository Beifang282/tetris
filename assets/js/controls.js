(()=>{'use strict';
window.NAControls={bind({move,rotate,down,hardDrop,hold,pause}){
const keyTimers=new Map(),touchTimers=new Map();
let gesture=null;
const stopKey=code=>{const timer=keyTimers.get(code);if(timer){clearInterval(timer);keyTimers.delete(code)}};
const stopTouch=button=>{const timer=touchTimers.get(button);if(timer){clearInterval(timer);touchTimers.delete(button)}};
const stopAll=()=>{for(const code of [...keyTimers.keys()])stopKey(code);for(const button of [...touchTimers.keys()])stopTouch(button);gesture=null};
const startKey=(code,fn,delay)=>{stopKey(code);keyTimers.set(code,setInterval(fn,delay))};
const onKeyDown=e=>{
const horizontal=e.code==='ArrowLeft'||e.code==='ArrowRight';
if(['ArrowLeft','ArrowRight','ArrowDown','ArrowUp','Space'].includes(e.code))e.preventDefault();
if(horizontal){
 if(!keyTimers.has(e.code)){const dir=e.code==='ArrowLeft'?-1:1;move(dir);startKey(e.code,()=>move(dir),115)}
 return;
}
if(e.code==='ArrowDown'){
 if(!keyTimers.has(e.code)){down();startKey(e.code,down,45)}
 return;
}
if(e.repeat)return;
if(e.code==='ArrowUp'||e.code==='KeyX')rotate();
else if(e.code==='KeyZ')rotate(-1);
else if(e.code==='Space')hardDrop();
else if(e.code==='KeyC'||e.code==='ShiftLeft')hold();
else if(e.code==='Escape'||e.code==='KeyP')pause();
};
const onKeyUp=e=>{if(['ArrowLeft','ArrowRight','ArrowDown'].includes(e.code))stopKey(e.code)};
document.addEventListener('keydown',onKeyDown);
document.addEventListener('keyup',onKeyUp);
window.addEventListener('blur',stopAll);
window.addEventListener('pagehide',stopAll);
const onVisibility=()=>{if(document.hidden)stopAll()};
document.addEventListener('visibilitychange',onVisibility);
document.querySelectorAll('[data-act]').forEach(button=>{
const act=button.dataset.act,actions={left:()=>move(-1),right:()=>move(1),rotate,down,hard:hardDrop,hold};
const run=actions[act]||(()=>{});
const repeat=(fn,delay)=>touchTimers.set(button,setInterval(fn,delay));
button.addEventListener('pointerdown',e=>{
if(e.pointerType==='mouse'&&e.button!==0)return;
e.preventDefault();
try{button.setPointerCapture?.(e.pointerId)}catch(error){}
stopTouch(button);
run();
if(act==='left'||act==='right'){const direction=act==='left'?-1:1;repeat(()=>move(direction),115)}
else if(act==='down')repeat(down,45);
});
const stop=()=>stopTouch(button);
['pointerup','pointercancel','lostpointercapture'].forEach(type=>button.addEventListener(type,stop));
button.addEventListener('click',e=>{if(e.detail===0){e.preventDefault();run()}});
});
const surface=document.querySelector('#board');
if(surface){
surface.style.touchAction='none';
surface.addEventListener('pointerdown',e=>{
if(e.pointerType==='mouse'||!e.isPrimary)return;
e.preventDefault();gesture={id:e.pointerId,x:e.clientX,y:e.clientY};
try{surface.setPointerCapture?.(e.pointerId)}catch(error){}
});
surface.addEventListener('pointerup',e=>{
if(!gesture||gesture.id!==e.pointerId)return;
e.preventDefault();
const dx=e.clientX-gesture.x,dy=e.clientY-gesture.y,ax=Math.abs(dx),ay=Math.abs(dy);
if(Math.max(ax,ay)<18)rotate();
else if(ax>ay){const count=Math.max(1,Math.round(ax/34));for(let i=0;i<count;i++)move(dx>0?1:-1)}
else if(dy>0){if(dy>95)hardDrop();else{const count=Math.max(1,Math.round(dy/34));for(let i=0;i<count;i++)down()}}
gesture=null;
});
const clearGesture=()=>{gesture=null};
surface.addEventListener('pointercancel',clearGesture);
surface.addEventListener('lostpointercapture',clearGesture);
}
return{destroy(){stopAll();window.removeEventListener('blur',stopAll);window.removeEventListener('pagehide',stopAll);document.removeEventListener('keydown',onKeyDown);document.removeEventListener('keyup',onKeyUp);document.removeEventListener('visibilitychange',onVisibility);}};
}};
})();