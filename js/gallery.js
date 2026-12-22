const items=[...document.querySelectorAll('#masonry a')],lb=document.getElementById('lb'),lbi=lb.querySelector('img');let cur=0,vis=items;
document.querySelectorAll('.filters button').forEach(b=>b.addEventListener('click',()=>{
 document.querySelectorAll('.filters button').forEach(x=>x.classList.toggle('on',x===b));
 items.forEach(a=>a.classList.toggle('hide',b.dataset.f!=='all'&&a.dataset.cat!==b.dataset.f));
 vis=items.filter(a=>!a.classList.contains('hide'));}));
function show(i){cur=(i+vis.length)%vis.length;lbi.src=vis[cur].href;lbi.alt=vis[cur].querySelector('img').alt}
items.forEach(a=>a.addEventListener('click',e=>{e.preventDefault();show(vis.indexOf(a));lb.hidden=false;document.body.classList.add('lock');lb.querySelector('.lb-x').focus()}));
const close=()=>{lb.hidden=true;document.body.classList.remove('lock')};
lb.querySelector('.lb-x').onclick=close;lb.querySelector('.lb-p').onclick=()=>show(cur-1);lb.querySelector('.lb-n').onclick=()=>show(cur+1);
lb.addEventListener('click',e=>{if(e.target===lb)close()});
addEventListener('keydown',e=>{if(lb.hidden)return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(cur-1);if(e.key==='ArrowRight')show(cur+1)});
let x0=0;lb.addEventListener('touchstart',e=>x0=e.touches[0].clientX,{passive:true});
lb.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>50)show(cur+(d<0?1:-1))});
