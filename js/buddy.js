/* Andy the AND gate: the lock-in buddy (came over from the DE Lock-In site).
   He only outputs a 1 when you AND the page are both done.

   What he does (and why):
   - reacts the moment a question is ticked done      → an immediate small reward for every unit of work
   - XP bar and levels                                → progress you can see
   - a sprint timer you can see (15 / 25 / 50 min)    → time made visible, with a break that is protected
   - "park a thought" box                             → write the stray thought down, go back to the page
   He is docked under the contents list, so he never covers a question.
   The page tells him about progress with a 'lockin-progress' event. He never changes the page. */
(function(){
'use strict';
var KEY='eeen-buddy-v1', S={end:0,mode:'',len:0,hidden:false,mute:false,thoughts:[],open:false};
try{var o=JSON.parse(localStorage.getItem(KEY)||'{}');for(var k in o)S[k]=o[k]}catch(e){}
function keep(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
var LV=[0,6,15,30,50,75,105,140], NAMES=['Resistor','Divider','Phasor','Diode','Op-amp','Transfer function','Locked in','Exam ready'];
var last=null, xp=0, TITLE=document.title, actx=null, said={};
function level(x){var l=0;for(var i=0;i<LV.length;i++)if(x>=LV[i])l=i;return l}
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
function pick(a){return a[Math.floor(Math.random()*a.length)]}

var css=''
+'.bud{position:fixed;left:0;bottom:0;width:310px;z-index:19;background:#fff;border-top:1px solid #111;border-right:1px solid #111;padding:6px 14px 6px 12px;font:15px/1.35 KaTeX_Main,Georgia,serif;color:#111;display:flex;align-items:flex-end;gap:8px;box-sizing:border-box}'
+'.bud .guy{width:54px;height:58px;cursor:pointer;flex:none;animation:budbob 3.2s ease-in-out infinite}'
+'.bud .guy svg{width:100%;height:100%;display:block}'
+'.bud.cheer .guy{animation:budjump .7s ease-out 2}'
+'.bud.nap .guy{animation:none;opacity:.75}'
+'@keyframes budbob{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}'
+'@keyframes budjump{0%,100%{transform:translateY(0) rotate(0)}40%{transform:translateY(-14px) rotate(-6deg)}70%{transform:translateY(-4px) rotate(4deg)}}'
+'.bud .eye{transform-origin:center;transform-box:fill-box;animation:budblink 4.5s infinite}'
+'@keyframes budblink{0%,94%,100%{transform:scaleY(1)}97%{transform:scaleY(.1)}}'
+'.bud .col{display:flex;flex-direction:column;gap:5px;align-items:flex-start;flex:1;min-width:0;margin-bottom:2px}'
+'.bud .say{background:#fff;border:1px solid #111;padding:4px 9px;position:relative;display:none;font-size:14.5px}'
+'.bud .say.on{display:block}'
+'.bud .chip{font-size:13.5px;display:flex;flex-wrap:wrap;gap:3px 8px;align-items:center;color:#444}'
+'.bud .xpbar{width:56px;height:4px;background:#e4e4e4}.bud .xpbar i{display:block;height:100%;background:#1b7f45}'
+'.bud .clock{font-variant-numeric:tabular-nums;font-weight:700;color:#1f4fbf;font-size:15px}'
+'.bud .clock.brk{color:#1b7f45}'
+'.bud button{font:inherit;font-size:13.5px;color:#1f4fbf;background:none;border:0;padding:0;cursor:pointer}'
+'.bud button:hover{text-decoration:underline}'
+'.bud .panel{background:#fff;border:1px solid #111;padding:8px 12px;width:100%;box-sizing:border-box;display:none;font-size:14px}'
+'.bud .panel.on{display:block}'
+'.bud .panel b{display:block;margin:6px 0 2px}.bud .panel b:first-child{margin-top:0}'
+'.bud .panel .go{display:flex;gap:10px}.bud .panel .go button{border:1px solid #1f4fbf;padding:1px 9px}'
+'.bud .panel input{width:100%;box-sizing:border-box;font:inherit;font-size:14px;border:1px solid #d6d6d6;padding:3px 6px;margin-top:2px}'
+'.bud .panel ul{margin:4px 0 0;padding-left:1.1em;max-height:90px;overflow:auto}'
+'.bud .foot{display:flex;gap:12px;margin-top:8px;border-top:1px solid #e4e4e4;padding-top:5px}'
+'.budback{position:fixed;left:0;bottom:0;z-index:19;background:#fff;border:1px solid #d6d6d6;color:#1f4fbf;font:13.5px KaTeX_Main,Georgia,serif;padding:2px 10px;cursor:pointer;display:none}'
+'@media (max-width:860px){.bud{width:auto;max-width:calc(100vw - 132px);border:1px solid #d6d6d6;border-left:0;border-bottom:0;padding:4px 8px 4px 6px;z-index:4}.bud .guy{width:40px;height:43px}.bud .lv,.bud .xpbar{display:none}.bud .panel{width:230px}}';
document.head.appendChild(el('style','',css));

function guy(lv){
  var acc='';
  if(lv>=1)acc+='<line x1="34" y1="18" x2="34" y2="8" stroke="#111" stroke-width="2"/><circle cx="34" cy="6" r="3.5" fill="#f5b301" stroke="#111" stroke-width="1.5"/>';
  if(lv>=2)acc+='<path d="M16,25 H50 A22,22 0 0 1 55,28 H16 Z" fill="#c4262e"/><path d="M16,26 l-8,-3 M16,27 l-7,3" stroke="#c4262e" stroke-width="2.5" stroke-linecap="round"/>';
  if(lv>=5)acc+='<path d="M22,18 l2,-9 l6,6 l5,-8 l5,8 l6,-6 l2,9 Z" fill="#f5b301" stroke="#111" stroke-width="1.5" stroke-linejoin="round"/>';
  var eyes=lv>=3?'<rect x="22" y="30" width="14" height="9" rx="3" fill="#111"/><rect x="38" y="30" width="14" height="9" rx="3" fill="#111"/><line x1="36" y1="33" x2="38" y2="33" stroke="#111" stroke-width="2"/>'
    :'<g class="eye"><circle cx="29" cy="35" r="6" fill="#fff"/><circle cx="30.5" cy="36" r="2.6" fill="#111"/></g><g class="eye"><circle cx="45" cy="35" r="6" fill="#fff"/><circle cx="46.5" cy="36" r="2.6" fill="#111"/></g>';
  return '<svg viewBox="0 0 80 84" role="img" aria-label="Andy the AND gate">'
    +'<line x1="4" y1="34" x2="16" y2="34" stroke="#111" stroke-width="2.5" stroke-linecap="round"/><line x1="4" y1="52" x2="16" y2="52" stroke="#111" stroke-width="2.5" stroke-linecap="round"/>'
    +'<line x1="62" y1="43" x2="76" y2="43" stroke="#111" stroke-width="2.5" stroke-linecap="round"/>'
    +'<line x1="26" y1="66" x2="26" y2="78" stroke="#111" stroke-width="2.5" stroke-linecap="round"/><line x1="40" y1="66" x2="40" y2="78" stroke="#111" stroke-width="2.5" stroke-linecap="round"/>'
    +'<path d="M16,20 H40 A23,23 0 0 1 40,66 H16 Z" fill="#1f4fbf" stroke="#111" stroke-width="2"/>'
    +eyes+'<path d="M30,50 Q37,57 45,50" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>'+acc+'</svg>';
}

var box=el('div','bud'), g=el('div','guy'), col=el('div','col'), say=el('div','say'), chip=el('div','chip'), panel=el('div','panel'), back=el('button','budback','Andy');
box.appendChild(g);col.appendChild(panel);col.appendChild(say);col.appendChild(chip);box.appendChild(col);
document.body.appendChild(box);document.body.appendChild(back);
g.title='Andy the AND gate. Click him for the timer.';
var sayT=0;
function speak(t,ms){say.textContent=t;say.className='say on';clearTimeout(sayT);if(ms!==0)sayT=setTimeout(function(){say.className='say'},ms||4500)}
function cheer(){box.classList.remove('cheer');void box.offsetWidth;box.classList.add('cheer');setTimeout(function(){box.classList.remove('cheer')},1500)}
function beep(){if(S.mute)return;try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();[0,.22].forEach(function(d){var o=actx.createOscillator(),v=actx.createGain();o.frequency.value=660;v.gain.value=.06;o.connect(v);v.connect(actx.destination);o.start(actx.currentTime+d);o.stop(actx.currentTime+d+.14)})}catch(e){}}
function mmss(ms){var s=Math.max(0,Math.ceil(ms/1000));return Math.floor(s/60)+':'+('0'+s%60).slice(-2)}

function drawChip(){
  var lv=level(xp), nx=LV[lv+1], pr=nx?100*(xp-LV[lv])/(nx-LV[lv]):100, left=S.end-Date.now();
  chip.innerHTML='<span class="lv">Lv '+(lv+1)+' · '+NAMES[lv]+'</span><span class="xpbar"><i style="width:'+pr+'%"></i></span><span>'+xp+' XP</span>'
    +(S.mode?'<span class="clock'+(S.mode==='break'?' brk':'')+'">'+(S.mode==='break'?'break ':'')+mmss(left)+'</span>':'');
}
function drawPanel(){
  var h='<b>Sprint timer</b>';
  if(S.mode)h+='<div class="go"><button data-a="stop">Stop the timer</button></div>';
  else h+='<div class="go"><button data-a="15">15 min</button><button data-a="25">25 min</button><button data-a="50">50 min</button></div>';
  h+='<b>Stray thought? Park it and go back.</b><input id="budin" placeholder="type it, press Enter" maxlength="120">';
  if(S.thoughts.length)h+='<ul>'+S.thoughts.map(function(t){return '<li>'+String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;')+'</li>'}).join('')+'</ul>';
  h+='<div class="foot">'+(S.thoughts.length?'<button data-a="clear">Clear list</button>':'')+'<button data-a="mute">'+(S.mute?'Sound on':'Sound off')+'</button><button data-a="hide">Hide Andy</button></div>';
  panel.innerHTML=h;panel.className='panel'+(S.open?' on':'');
  var inp=panel.querySelector('#budin');
  if(inp)inp.onkeydown=function(e){e.stopPropagation();if(e.key==='Enter'&&inp.value.trim()){S.thoughts.push(inp.value.trim());if(S.thoughts.length>20)S.thoughts.shift();keep();drawPanel();speak('Parked. Back to the page.');var i2=panel.querySelector('#budin');if(i2)i2.blur()}};
}
function show(){box.style.display=S.hidden?'none':'flex';back.style.display=S.hidden?'block':'none'}
function start(min){S.mode='work';S.len=min;S.end=Date.now()+min*60000;said={};S.open=false;keep();try{actx=actx||new (window.AudioContext||window.webkitAudioContext)()}catch(e){}speak(min+' minutes. This page only.');drawPanel();tick()}
function stop(){S.mode='';S.end=0;keep();document.title=TITLE;box.classList.remove('nap');drawPanel();drawChip()}
panel.onclick=function(e){var a=e.target.getAttribute&&e.target.getAttribute('data-a');if(!a)return;
  if(a==='stop')stop();else if(a==='clear'){S.thoughts=[];keep();drawPanel()}else if(a==='mute'){S.mute=!S.mute;keep();drawPanel()}
  else if(a==='hide'){S.hidden=true;S.open=false;keep();show()}else start(+a)};
g.onclick=function(){S.open=!S.open;keep();drawPanel();if(S.open&&!S.mode)speak('Pick a sprint. I will tell you when to stop.')};
back.onclick=function(){S.hidden=false;keep();show()};

function tick(){
  if(!S.mode){drawChip();return}
  var left=S.end-Date.now();
  if(left<=0){
    if(S.mode==='work'){var b=S.len>=50?10:5;S.mode='break';S.end=Date.now()+b*60000;keep();beep();cheer();box.classList.add('nap');speak('Time. Stand up, water, '+b+' minutes away from the screen.',0)}
    else{S.mode='';S.end=0;keep();beep();box.classList.remove('nap');document.title=TITLE;S.open=true;drawPanel();speak('Break over. Pick the next sprint. Next line only.',0)}
    drawChip();return}
  if(S.mode==='work'){
    var half=S.len*30000;
    if(left<=half&&!said.h){said.h=1;speak('Half-way. '+Math.round(left/60000)+' minutes left.')}
    if(left<=300000&&S.len>10&&!said.f){said.f=1;speak('5 minutes left. Finish the line you are on.')}
  }
  document.title=(S.mode==='break'?'Break ':'')+mmss(left)+' · EEEN Lock-In';
  drawChip();
}
setInterval(tick,1000);

document.addEventListener('lockin-progress',function(e){
  var d=e.detail;xp=d.pd*3+d.sd;
  if(last){
    var l0=level(last.pd*3+last.sd), l1=level(xp);
    if(l1>l0){g.innerHTML=guy(l1);cheer();speak('Level up: '+NAMES[l1]+'.',6000)}
    else if(d.pd>last.pd){cheer();speak(d.pd===d.pg?'Every type done. Go and do the mocks.':pick(['Type banked. +3 XP. '+(d.pg-d.pd)+' to go.','You can spot that one now. +3.','That type is exam marks. Next page.']),5000)}
    else if(d.sd>last.sd){cheer();var n=d.simOnPage, m=d.simDoneOnPage;speak(m&&n?(m>=n?m+' of '+n+'. Page done.':m+' of '+n+'. '+(n-m===1?'One more, on your own.':'Next one alone.')):'+1 XP.')}
  }else{g.innerHTML=guy(level(xp))}
  last={pd:d.pd,sd:d.sd};drawChip();
});
g.innerHTML=guy(0);drawPanel();drawChip();show();
if(S.mode)box.classList.toggle('nap',S.mode==='break');
})();
