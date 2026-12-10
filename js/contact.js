/* Contact Us page: copy email button */
const cp=document.getElementById('copyEmail');
if(cp){cp.addEventListener('click',()=>{const e='halimrozman6405@gmail.com';
const done=()=>{cp.textContent='Copied ✓';setTimeout(()=>cp.textContent='Copy email',2000)};
if(navigator.clipboard)navigator.clipboard.writeText(e).then(done,()=>prompt('Copy this email:',e));else prompt('Copy this email:',e)})}
