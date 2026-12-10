/* Dropdown (hamburger) menu */
const btn=document.getElementById('menuBtn'),menu=document.getElementById('menu');
function setMenu(o){menu.classList.toggle('open',o);btn.setAttribute('aria-expanded',o);btn.setAttribute('aria-label',o?'Close menu':'Open menu')}
btn.addEventListener('click',e=>{e.stopPropagation();setMenu(!menu.classList.contains('open'))});
document.addEventListener('click',e=>{if(!menu.contains(e.target))setMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){setMenu(false);btn.focus()}});
