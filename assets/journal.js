// Journal-specific theme, newsletter, sharing and approved pointer / scroll motion.
(() => {
  const mode = document.getElementById('mode');
  // Each editorial photograph has a matching after-dark exposure.
  // Keep the day image as the fallback for future articles without a pair.
  const nightPhotos = {
    '/images/journal-meta.webp': '/images/journal-meta-night.webp',
    '/images/journal-growth.webp': '/images/journal-growth-night.webp',
    '/images/journal-selling-v2.webp': '/images/journal-selling-night.webp',
    '/images/journal-hello.webp': '/images/journal-hello-night.webp'
  };
  const photoPairs = Array.from(document.querySelectorAll('.pic'), img => {
    const day = img.getAttribute('src');
    const night = nightPhotos[day];
    const daySrcset = img.getAttribute('srcset');
    const nightSrcset = daySrcset && night
      ? daySrcset.split(day.slice(0, -5)).join(night.slice(0, -5))
      : null;
    return { img, day, night, daySrcset, nightSrcset };
  }).filter(pair => pair.night);
  function setTheme() {
    const dark = mode.checked;
    document.documentElement.dataset.tbdSurface = dark ? 'dark' : 'paper';
    for (const { img, day, night, daySrcset, nightSrcset } of photoPairs) {
      const source = dark ? night : day;
      const srcset = dark ? nightSrcset : daySrcset;
      if (srcset && img.getAttribute('srcset') !== srcset) img.setAttribute('srcset', srcset);
      if (img.getAttribute('src') !== source) img.setAttribute('src', source);
    }
    try { localStorage.setItem('tbd-theme', dark ? 'dark' : 'paper'); } catch (_) {}
  }
  try { mode.checked = localStorage.getItem('tbd-theme') === 'dark'; } catch (_) {}
  setTheme();
  mode.addEventListener('change', setTheme);
  const form = document.getElementById('journal-subscribe');
  form.addEventListener('submit', async event => {
    event.preventDefault();
    const button = form.querySelector('button'), message = form.querySelector('.form-message');
    button.disabled = true; message.textContent = '';
    try {
      const response = await fetch('/api/subscribe', {
        method: 'POST', headers: {'Content-Type':'application/json'},
        body: JSON.stringify({email: form.elements.email.value.trim(), source: 'footer'})
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || 'Could not subscribe. Try again.');
      try { localStorage.setItem('tbd-newsletter-seen','1'); } catch (_) {}
      if (window.tbdLead) window.tbdLead('newsletter_footer');
      form.reset(); message.textContent = 'Subscribed. Check your inbox.';
    } catch (err) { message.textContent = err.message || 'Could not subscribe. Try again.'; }
    finally { button.disabled = false; }
  });
  const copy = document.querySelector('[data-copy-link]');
  if (copy) copy.addEventListener('click', async () => {
    const toast=document.getElementById('toast');
    try { await navigator.clipboard.writeText(location.href); toast.textContent='Link copied'; }
    catch (_) { toast.textContent=location.href; }
    toast.classList.add('show'); setTimeout(()=>toast.classList.remove('show'),2400);
  });
  const view = document.getElementById('view-count');
  if (view) {
    const slug=view.dataset.slug, key='tbd-viewed:'+slug;
    let method='POST';
    try { if (sessionStorage.getItem(key)) method='GET'; } catch (_) {}
    fetch('/api/views?slug='+encodeURIComponent(slug), {method}).then(r=>r.ok?r.json():null).then(d=>{
      if(!d || typeof d.count!=='number') return;
      try { sessionStorage.setItem(key,'1'); } catch (_) {}
      view.textContent=d.count.toLocaleString()+(d.count===1?' view':' views');
    }).catch(()=>{});
  }
})();

(()=>{
const root=document.documentElement, dot=document.getElementById('pointer'), fine=matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)');
let goal=0,id=0,last=0;
function stop(){cancelAnimationFrame(id);id=0;last=0}
let x=0,y=0,tx=0,ty=0,frame=0,stamp=0;
function paint(){
dot.style.transform='translate3d('+(x-17)+'px,'+(y-17)+'px,0)';
dot.style.setProperty('--dx',(tx-x)+'px');
dot.style.setProperty('--dy',(ty-y)+'px')
}
function follow(time){
const a=1-Math.exp(-Math.min(64,Math.max(0,time-stamp))/85);stamp=time;
x+=(tx-x)*a;y+=(ty-y)*a;
if(Math.hypot(tx-x,ty-y)<.15){x=tx;y=ty;frame=0}else frame=requestAnimationFrame(follow);
paint()
}
function hide(){cancelAnimationFrame(frame);frame=0;root.classList.remove('custom')}
addEventListener('pointermove',e=>{
if(!fine.matches||e.pointerType!=='mouse'||e.target.closest('input,textarea,select,[contenteditable]')){hide();return}
tx=e.clientX;ty=e.clientY;
if(!root.classList.contains('custom')){x=tx;y=ty}
paint();
if(!frame){stamp=performance.now();frame=requestAnimationFrame(follow)}
dot.classList.toggle('over',!!e.target.closest('a,label,button,.pic'));root.classList.add('custom')
});
root.addEventListener('pointerleave',hide);
function tick(t){
const dt=last?Math.min(64,t-last):16;last=t;
const y=scrollY,dist=goal-y;
if(Math.abs(dist)<1){scrollTo(0,goal);stop();return}
scrollTo(0,y+Math.sign(dist)*Math.min(Math.abs(dist),Math.max(1,Math.abs(dist)*(1-Math.exp(-dt/135)))));
id=requestAnimationFrame(tick)
}
addEventListener('wheel',e=>{
if(!fine.matches||!e.cancelable||e.ctrlKey||e.metaKey||e.shiftKey||Math.abs(e.deltaX)>Math.abs(e.deltaY)||!e.deltaY)return;
let max=root.scrollHeight-innerHeight;if(max<=0)return;
e.preventDefault();
if(!id||e.deltaY*(goal-scrollY)<0)goal=scrollY;
goal=Math.max(0,Math.min(max,goal+e.deltaY*([1,16,innerHeight][e.deltaMode]||1)));
if(!id)id=requestAnimationFrame(tick)
},{passive:false});
for(const event of ['keydown','pointerdown','hashchange','touchstart','blur','resize'])addEventListener(event,stop);
addEventListener('blur',hide);fine.addEventListener('change',()=>{stop();hide()})
})();
