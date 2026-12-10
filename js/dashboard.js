/* Dashboard demo: simulated telemetry and virtual LED */
const log=document.getElementById('log');
if(log){
function addLog(m){const r=document.createElement('div');r.textContent='['+new Date().toLocaleTimeString()+'] '+m;log.prepend(r);while(log.children.length>8)log.lastChild.remove()}
document.getElementById('refresh').addEventListener('click',()=>{const t=(26+Math.random()*5).toFixed(1),h=Math.round(55+Math.random()*20);document.getElementById('temp').innerHTML=t+'<span class="unit"> °C</span>';document.getElementById('humidity').innerHTML=h+'<span class="unit"> %</span>';addLog('DEMO telemetry: '+t+' °C, '+h+' %')});
const sw=document.getElementById('ledswitch');sw.addEventListener('click',()=>{const on=sw.classList.toggle('on');document.getElementById('ledstate').textContent='Output is '+(on?'ON':'OFF');addLog('DEMO command: LED '+(on?'ON':'OFF'))});
}
