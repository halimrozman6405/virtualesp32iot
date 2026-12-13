/* Contact Us page: copy email button */
const cp=document.getElementById('copyEmail');
if(cp){const label=cp.querySelector('span');
cp.addEventListener('click',()=>{const e='halimrozman6405@gmail.com';
const done=()=>{label.textContent='Copied ✓';setTimeout(()=>label.textContent='Copy email',2000)};
if(navigator.clipboard)navigator.clipboard.writeText(e).then(done,()=>prompt('Copy this email:',e));else prompt('Copy this email:',e)})}
