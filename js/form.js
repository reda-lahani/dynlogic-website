const f=document.getElementById('form'),st=document.getElementById('status');
f.addEventListener('submit',async e=>{
 e.preventDefault();st.className='status';st.textContent='';
 let bad=false;f.querySelectorAll('[required]').forEach(i=>{const v=!i.value.trim();i.classList.toggle('invalid',v);if(v)bad=true});
 if(bad){st.className='status err';st.textContent=t('e_req');return}
 if(!/^\S+@\S+\.\S+$/.test(f.email.value)){f.email.classList.add('invalid');st.className='status err';st.textContent=t('e_mail');return}
 const ep=f.dataset.endpoint;
 if(!ep){st.className='status err';st.textContent=t('e_cfg');return}
 const b=f.querySelector('button');b.disabled=true;st.textContent=t('sending');
 try{const r=await fetch(ep,{method:'POST',headers:{'Accept':'application/json'},body:new FormData(f)});
  if(!r.ok)throw 0;f.reset();st.className='status ok';st.textContent=t('ok')}
 catch(_){st.className='status err';st.textContent=t('e_net')}
 b.disabled=false;
});
