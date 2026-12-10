/* Dashboard demo: simulated telemetry, trend chart and virtual LED */
const log=document.getElementById('log'),svg=document.getElementById('trend');
const MAX=12,temps=[27.6,28.9,28.2,29.4,28.7,27.9,28.5,29.1,28.3,28.8,28.1,28.4],hums=[60,63,61,66,64,62,65,68,63,66,62,64];
function points(a,min,max){const W=500,H=110,p=10;return a.map((v,i)=>[i*W/(MAX-1),H-p-(v-min)/(max-min)*(H-2*p)])}
function path(P){return P.map((q,i)=>(i?'L':'M')+q[0].toFixed(1)+' '+q[1].toFixed(1)).join(' ')}
function dots(P,c){return P.map((q,i)=>'<circle cx="'+q[0].toFixed(1)+'" cy="'+q[1].toFixed(1)+'" r="'+(i===P.length-1?5:2.5)+'" fill="'+c+'"/>').join('')}
function draw(){
const T=points(temps,24,34),H=points(hums,50,80);
svg.innerHTML='<g stroke="#ffffff14"><path d="M0 28H500M0 55H500M0 82H500"/></g>'
+'<path d="'+path(T)+' L500 110 L0 110Z" fill="#36d9ef" opacity=".08"/>'
+'<path d="'+path(H)+'" fill="none" stroke="#5ee0a0" stroke-width="2"/>'
+'<path d="'+path(T)+'" fill="none" stroke="#36d9ef" stroke-width="3"/>'
+dots(H,'#5ee0a0')+dots(T,'#36d9ef')}
function addLog(m){const r=document.createElement('div');r.textContent='['+new Date().toLocaleTimeString()+'] '+m;log.prepend(r);while(log.children.length>8)log.lastChild.remove()}
draw();
document.getElementById('refresh').addEventListener('click',()=>{
const t=+(26+Math.random()*5).toFixed(1),h=Math.round(55+Math.random()*20);
temps.push(t);hums.push(h);if(temps.length>MAX){temps.shift();hums.shift()}
document.getElementById('temp').innerHTML=t+'<span class="unit"> °C</span>';
document.getElementById('humidity').innerHTML=h+'<span class="unit"> %</span>';
draw();addLog('DEMO telemetry: '+t+' °C, '+h+' %')});
const sw=document.getElementById('ledswitch');
sw.addEventListener('click',()=>{const on=sw.classList.toggle('on');document.getElementById('ledstate').textContent='Output is '+(on?'ON':'OFF');addLog('DEMO command: LED '+(on?'ON':'OFF'))});
