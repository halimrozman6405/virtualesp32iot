/* Dropdown (hamburger) menu */
const btn=document.getElementById('menuBtn'),menu=document.getElementById('menu');
function setMenu(o){menu.classList.toggle('open',o);btn.setAttribute('aria-expanded',o);btn.setAttribute('aria-label',o?'Close menu':'Open menu')}
btn.addEventListener('click',e=>{e.stopPropagation();setMenu(!menu.classList.contains('open'))});
document.addEventListener('click',e=>{if(!menu.contains(e.target))setMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){setMenu(false);btn.focus()}});

/* Light / dark theme toggle (saved in the browser) */
const themeBtn=document.getElementById('themeBtn');
function applyTheme(t,save){
document.documentElement.dataset.theme=t;
themeBtn.firstElementChild.textContent=t==='dark'?'☀':'☾';
themeBtn.setAttribute('aria-label',t==='dark'?'Switch to light mode':'Switch to dark mode');
if(save){try{localStorage.setItem('theme',t)}catch(e){}}
document.dispatchEvent(new Event('themechange'))}
applyTheme(document.documentElement.dataset.theme||'dark',false);
themeBtn.addEventListener('click',()=>applyTheme(document.documentElement.dataset.theme==='dark'?'light':'dark',true));
