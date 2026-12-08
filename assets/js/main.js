(()=>{'use strict';
const FORM_ENDPOINT='';/* set to an approved form service URL (e.g. Formspree) to enable direct delivery */
const EMAIL='admin@pettravelagencyug.net',WA='https://wa.me/256203091023';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const root=document.documentElement;
$$('[data-theme-toggle]').forEach(b=>b.addEventListener('click',()=>{const d=root.classList.toggle('dark');try{localStorage.setItem('vp-theme',d?'dark':'light')}catch(e){}}));
const mb=$('[data-menu-btn]'),mn=$('#mnav');
mb&&mb.addEventListener('click',()=>{const o=mn.classList.toggle('hidden');mb.setAttribute('aria-expanded',String(!o))});
const closeDD=()=>$$('[data-dd]').forEach(d=>{$('.dd-panel',d).classList.add('hidden');$('[data-dd-btn]',d).setAttribute('aria-expanded','false')});
$$('[data-dd-btn]').forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();const p=b.nextElementSibling,o=p.classList.contains('hidden');closeDD();if(o){p.classList.remove('hidden');b.setAttribute('aria-expanded','true')}}));
document.addEventListener('click',closeDD);document.addEventListener('keydown',e=>{if(e.key==='Escape')closeDD()});
const here=location.pathname.split('/').pop()||'index.html';
$$('header nav a').forEach(a=>{if(a.getAttribute('href').split('/').pop()===here)a.classList.add('active')});
$$('[data-year]').forEach(y=>y.textContent=new Date().getFullYear());
const tt=$('#totop');if(tt){addEventListener('scroll',()=>tt.classList.toggle('hidden',scrollY<600),{passive:true});tt.addEventListener('click',()=>scrollTo({top:0}))}
const io='IntersectionObserver'in window&&!matchMedia('(prefers-reduced-motion:reduce)').matches?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.08}):null;
$$('[data-reveal]').forEach(el=>io?io.observe(el):el.classList.add('in'));
$$('[data-filter]').forEach(c=>{const q=$('[data-q]',c),items=$$('[data-item]',c),none=$('[data-none]',c);let cat='all';
const run=()=>{const t=q?q.value.trim().toLowerCase():'';let n=0;items.forEach(i=>{const ok=(cat==='all'||i.dataset.cat===cat)&&i.textContent.toLowerCase().includes(t);i.hidden=!ok;if(ok)n++});none&&none.classList.toggle('hidden',n>0)};
q&&q.addEventListener('input',run);
$$('[data-f]',c).forEach(b=>b.addEventListener('click',()=>{cat=b.dataset.f;$$('[data-f]',c).forEach(x=>x.classList.toggle('chip-on',x===b));run()}))});
$$('[data-form]').forEach(f=>{const sv=f.elements.service;
const vis=el=>!el.closest('[data-for].hidden');
const cond=()=>$$('[data-for]',f).forEach(g=>{const v=sv&&sv.value;g.classList.toggle('hidden',!(v&&g.dataset.for.split(' ').includes(v)))});
sv&&sv.addEventListener('change',cond);cond();
const err=(el,m)=>{const e=$('#e-'+el.name,f);if(!e)return;e.textContent=m;e.hidden=!m;el.setAttribute('aria-invalid',m?'true':'false')};
const chk=el=>{let m='';if(!vis(el))return true;if(el.required&&(el.type==='checkbox'?!el.checked:!el.value.trim()))m=el.type==='checkbox'?'Please accept to continue.':'This field is required.';else if(el.type==='email'&&el.value&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value))m='Enter a valid email address.';else if(el.type==='tel'&&el.value&&!/^[+\d][\d\s()-]{6,}$/.test(el.value))m='Enter a valid telephone number.';err(el,m);return!m};
f.addEventListener('submit',async ev=>{ev.preventDefault();const els=[...f.elements].filter(e=>e.name);const bad=els.filter(e=>!chk(e));if(bad.length){bad[0].focus();return}
const out=$('[data-result]',f);out.classList.remove('hidden');out.textContent='';
const data=els.filter(e=>vis(e)&&e.name!=='consent'&&e.value).map(e=>e.name+': '+e.value).join('\n');
if(FORM_ENDPOINT){try{const r=await fetch(FORM_ENDPOINT,{method:'POST',body:new FormData(f),headers:{Accept:'application/json'}});out.className='mt-4 rounded-lg bg-emerald-50 p-3 text-emerald-900';out.textContent=r.ok?'Thank you. Your enquiry was sent.':'Sorry, sending failed. Please call or email us instead.'}catch(e){out.className='mt-4 rounded-lg bg-rose-50 p-3 text-rose-900';out.textContent='Sorry, sending failed. Please call or email us instead.'}return}
out.className='mt-4 rounded-lg border border-violet-300 bg-violet-50 p-4 text-violet-950 dark:bg-violet-950/40 dark:text-violet-100';
const p=document.createElement('p');p.textContent='Your enquiry has not been sent yet. This website does not store or transmit forms. Send your details using one of the options below:';
const row=document.createElement('div');row.className='mt-3 flex flex-wrap gap-3';
const mk=(h,t)=>{const a=document.createElement('a');a.href=h;a.className='btn btn-primary';a.textContent=t;a.target='_blank';a.rel='noopener';return a};
row.append(mk('mailto:'+EMAIL+'?subject='+encodeURIComponent('Website enquiry')+'&body='+encodeURIComponent(data),'Send by email'),mk(WA+'?text='+encodeURIComponent(data),'Send by WhatsApp'));
out.append(p,row);out.setAttribute('tabindex','-1');out.focus()});
f.addEventListener('blur',e=>e.target.name&&chk(e.target),true)});
if(window.lucide)lucide.createIcons();
})();
