{
const sel='.why>div,.care>div,.visit>div,.two>div,.pkgs>.pkg,.grid3>div,.grid4>div,.gloss>div,.more>a,.tben>div,.vals>div,.law,form#qf';
const add=()=>document.querySelectorAll(sel).forEach(c=>{if(c.classList.contains('spot'))return;c.classList.add('spot');
  const mv=e=>{const r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px')};
  c.addEventListener('pointermove',mv);
  c.addEventListener('pointerdown',e=>{mv(e);c.classList.add('on')});
  c.addEventListener('pointerup',()=>setTimeout(()=>c.classList.remove('on'),700));
  c.addEventListener('pointercancel',()=>c.classList.remove('on'));});
add();setTimeout(add,300);
}
{
if(!document.querySelector('.mbar')){
 const q=location.pathname.endsWith('index.html')||/\/$/.test(location.pathname)?'#quote':'index.html#quote';
 const b=document.createElement('div');b.className='mbar';
 b.innerHTML='<a class="c" href="tel:+16693208278" aria-label="Call 669-320-8278"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>Call</a><a class="q" href="'+q+'">Get a quote</a>';
 document.body.appendChild(b);
}
}
