const hd=document.getElementById('header'),bg=document.getElementById('burger'),nv=document.getElementById('nav');
addEventListener('scroll',()=>hd.classList.toggle('sc',scrollY>10),{passive:true});
function menu(o){nv.classList.toggle('open',o);bg.setAttribute('aria-expanded',o);document.body.classList.toggle('lock',o)}
bg.addEventListener('click',()=>menu(bg.getAttribute('aria-expanded')!=='true'));
nv.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>menu(false)));
addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
