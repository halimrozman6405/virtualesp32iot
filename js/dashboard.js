/* Dashboard demo: simulated MQTT telemetry, charts and remote LED control */
const $=id=>document.getElementById(id);
const MAX=12,TOPIC_T='esp32/telemetry',TOPIC_C='esp32/command';
const temps=[27.6,28.9,28.2,29.4,28.7,27.9,28.5,29.1,28.3,28.8,28.1,28.4],hums=[60,63,61,66,64,62,65,68,63,66,62,64];
let connected=true,count=0,timer=null;
const cv=n=>getComputedStyle(document.documentElement).getPropertyValue(n).trim();

function chart(id,a,min,max,color,unit){
const el=$(id),X0=42,X1=494,H=110,P=14;
const P2=a.map((v,i)=>[X0+i*(X1-X0)/(MAX-1),H-P-(v-min)/(max-min)*(H-2*P)]);
const d=P2.map((q,i)=>(i?'L':'M')+q[0].toFixed(1)+' '+q[1].toFixed(1)).join(' ');
const mid=(min+max)/2;let g='';
[[max,P],[mid,H/2],[min,H-P]].forEach(r=>{g+='<path d="M'+X0+' '+r[1]+'H'+X1+'" stroke="'+cv('--hair')+'"/><text x="'+(X0-6)+'" y="'+(r[1]+3)+'" text-anchor="end" font-size="10" fill="'+cv('--muted')+'">'+r[0]+'</text>'});
el.innerHTML=g+'<path d="'+d+' L'+X1+' '+H+' L'+X0+' '+H+'Z" fill="'+color+'" opacity=".08"/><path d="'+d+'" fill="none" stroke="'+color+'" stroke-width="3"/>'
+P2.map((q,i)=>'<circle cx="'+q[0].toFixed(1)+'" cy="'+q[1].toFixed(1)+'" r="'+(i===P2.length-1?5:2.5)+'" fill="'+color+'"/>').join('')
+'<text x="'+P2[MAX-1][0]+'" y="'+Math.max(10,P2[MAX-1][1]-9)+'" text-anchor="end" font-size="11" font-weight="700" fill="'+color+'">'+a[MAX-1]+' '+unit+'</text>'}
function draw(){chart('trendTemp',temps,24,34,cv('--cyan'),'°C');chart('trendHum',hums,50,80,cv('--green'),'%')}
document.addEventListener('themechange',draw);

function stats(a,d){const mn=Math.min(...a),mx=Math.max(...a),av=a.reduce((s,v)=>s+v,0)/a.length;return 'Min '+mn.toFixed(d)+' · Avg '+av.toFixed(d)+' · Max '+mx.toFixed(d)}
function arrow(cur,prev,d,min){const x=cur-prev;return Math.abs(x)<min?'– steady':(x>0?'▲ +':'▼ ')+x.toFixed(d)}
function badge(el,text,ok){el.textContent=text;el.className='badge '+(ok?'ok':'warn')}
function render(){
const t=temps[MAX-1],h=hums[MAX-1];
$('temp').textContent=t.toFixed(1);$('hum').textContent=h;
$('tTrend').textContent=arrow(t,temps[MAX-2],1,.05);$('hTrend').textContent=arrow(h,hums[MAX-2],0,.5);
badge($('tBadge'),t>30?'High':t<26?'Low':'Normal',t>=26&&t<=30);
badge($('hBadge'),h>70?'High':h<55?'Low':'Normal',h>=55&&h<=70);
$('tStat').textContent=stats(temps,1);$('hStat').textContent=stats(hums,0);
$('lastUpdate').textContent='Last update: '+new Date().toLocaleTimeString();draw()}

function addLog(kind,text){
const log=$('log'),r=document.createElement('div'),tag=document.createElement('span');
tag.className='tag t-'+kind;tag.textContent=kind.toUpperCase();
const time=document.createElement('span');time.className='time';time.textContent=new Date().toLocaleTimeString();
r.append(time,tag,document.createTextNode(' '+text));log.prepend(r);
while(log.children.length>40)log.lastChild.remove();
if(kind!=='system'){count++;$('msgCount').textContent=count}}

function sample(){
if(!connected)return;
const t=+Math.min(33,Math.max(25,temps[MAX-1]+(Math.random()-.5)*1.8)).toFixed(1);
const h=Math.round(Math.min(80,Math.max(50,hums[MAX-1]+(Math.random()-.5)*7)));
temps.push(t);hums.push(h);temps.shift();hums.shift();render();
addLog('telemetry',TOPIC_T+' {"temp":'+t+',"hum":'+h+'}')}

function setAuto(on){
const s=$('autoSwitch');s.classList.toggle('on',on);s.setAttribute('aria-checked',on);
clearInterval(timer);timer=on?setInterval(sample,3000):null}
function setLed(on){
$('led').classList.toggle('on',on);$('ledswitch').classList.toggle('on',on);$('ledswitch').setAttribute('aria-checked',on);
$('ledstate').textContent='Output is '+(on?'ON':'OFF');addLog('command',TOPIC_C+' '+(on?'LED_ON':'LED_OFF'))}
function setConn(on){
connected=on;$('connPill').className='pill '+(on?'on':'off');
$('connText').textContent=on?'Connected to broker (simulated)':'Disconnected';
$('connBtn').textContent=on?'Disconnect':'Connect';
['refresh','autoSwitch','ledswitch'].forEach(id=>$(id).disabled=!on);
if(!on)setAuto(false);
addLog('system',on?'Connected to broker (simulated)':'Disconnected from broker')}

$('refresh').addEventListener('click',sample);
$('autoSwitch').addEventListener('click',()=>setAuto(!$('autoSwitch').classList.contains('on')));
$('ledswitch').addEventListener('click',()=>setLed(!$('led').classList.contains('on')));
$('connBtn').addEventListener('click',()=>setConn(!connected));
$('clearLog').addEventListener('click',()=>{$('log').innerHTML=''});

render();
addLog('system','Dashboard preview started');
addLog('system','Connected to broker (simulated)');
addLog('telemetry',TOPIC_T+' {"temp":'+temps[MAX-1]+',"hum":'+hums[MAX-1]+'}');
