/* Dashboard demo: simulated telemetry, separate trend charts and virtual LED */
const log=document.getElementById('log');
const MAX=12,temps=[27.6,28.9,28.2,29.4,28.7,27.9,28.5,29.1,28.3,28.8,28.1,28.4],hums=[60,63,61,66,64,62,65,68,63,66,62,64];
function chart(id,a,min,max,color,unit){
const el=document.getElementById(id),X0=42,X1=494,H=110,P=14;
const P2=a.map((v,i)=>[X0+i*(X1-X0)/(MAX-1),H-P-(v-min)/(max-min)*(H-2*P)]);
const d=P2.map((q,i)=>(i?'L':'M')+q[0].toFixed(1)+' '+q[1].toFixed(1)).join(' ');
const mid=(min+max)/2;let g='';
[[max,P],[mid,H/2],[min,H-P]].forEach(r=>{g+='<path d="M'+X0+' '+r[1]+'H'+X1+'" stroke="'+cv('--hair')+'"/><text x="'+(X0-6)+'" y="'+(r[1]+3)+'" text-anchor="end" font-size="10" fill="'+cv('--muted')+'">'+r[0]+'</text>'});
el.innerHTML=g+'<path d="'+d+' L'+X1+' '+H+' L'+X0+' '+H+'Z" fill="'+color+'" opacity=".08"/><path d="'+d+'" fill="none" stroke="'+color+'" stroke-width="3"/>'
+P2.map((q,i)=>'<circle cx="'+q[0].toFixed(1)+'" cy="'+q[1].toFixed(1)+'" r="'+(i===P2.length-1?5:2.5)+'" fill="'+color+'"/>').join('')
+'<text x="'+P2[MAX-1][0]+'" y="'+Math.max(10,P2[MAX-1][1]-9)+'" text-anchor="end" font-size="11" font-weight="700" fill="'+color+'">'+a[MAX-1]+' '+unit+'</text>'}
const cv=n=>getComputedStyle(document.documentElement).getPropertyValue(n).trim();
function draw(){chart('trendTemp',temps,24,34,cv('--cyan'),'°C');chart('trendHum',hums,50,80,cv('--green'),'%')}
document.addEventListener('themechange',draw);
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
