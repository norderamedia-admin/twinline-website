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
