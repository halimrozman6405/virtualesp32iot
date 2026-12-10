/* Contact form: validate, then open the visitor's email app with the message filled in */
const form=document.getElementById('contactForm'),status=document.getElementById('formStatus');
form.addEventListener('submit',e=>{e.preventDefault();
const n=form.cname.value.trim(),m=form.cemail.value.trim(),s=form.csubject.value.trim(),b=form.cmsg.value.trim();
status.className='form-status';
if(!n||!m||!s||!b){status.textContent='Please fill in all fields.';status.classList.add('err');return}
if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m)){status.textContent='Please enter a valid email address.';status.classList.add('err');return}
const body='Name: '+n+'\nEmail: '+m+'\n\n'+b;
location.href='mailto:halimrozman6405@gmail.com?subject='+encodeURIComponent(s)+'&body='+encodeURIComponent(body);
status.textContent='Opening your email app. Press send there to deliver the message.';status.classList.add('ok')});
