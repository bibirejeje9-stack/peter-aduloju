if(location.pathname==='/'&&location.hash){
 const old=location.hash.slice(1),map={about:'about',services:'services',projects:'projects',casestudy:'projects/esp32-iot-sensor-board',process:'process',expertise:'expertise',depth:'expertise',why:'expertise',focus:'about',contact:'contact',faq:'faq',testimonials:'testimonials',pricing:'pricing',blog:'blog'}
 if(Object.hasOwn(map,old))location.replace('/'+map[old])
}
/* ---------- scroll reveals ---------- */
if('IntersectionObserver' in window)document.documentElement.classList.add('motion')
const revealObserver=new IntersectionObserver((entries)=>{
  entries.forEach(en=>{ if(en.isIntersecting){ en.target.classList.add('in'); revealObserver.unobserve(en.target); } });
},{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>revealObserver.observe(el));

/* ---------- animated counters ---------- */
const cntObserver=new IntersectionObserver((entries)=>{
  entries.forEach(en=>{
    if(!en.isIntersecting) return;
    const el=en.target,to=+el.dataset.to,dur=1300,t0=performance.now();
    function tick(t){ const p=Math.min((t-t0)/dur,1); el.textContent=Math.round(to*(0.2+0.8*p*p)); if(p<1)requestAnimationFrame(tick); else el.textContent=to; }
    requestAnimationFrame(tick); cntObserver.unobserve(el);
  });
},{threshold:.6});
document.querySelectorAll('.cnt').forEach(el=>cntObserver.observe(el));

/* ---------- depth bars ---------- */
const depthObserver=new IntersectionObserver((entries)=>{
  entries.forEach(en=>{
    if(!en.isIntersecting) return;
    const bar=en.target.querySelector('.bar i');
    if(bar){ bar.style.width=(+en.target.dataset.lv*100)+'%'; }
    depthObserver.unobserve(en.target);
  });
},{threshold:.4});
document.querySelectorAll('.depth').forEach(el=>depthObserver.observe(el));

/* ---------- case-study timeline scroll activation ---------- */
const stages=document.querySelectorAll('#timeline .tl-stage');
const tlObserver=new IntersectionObserver((entries)=>{
  entries.forEach(en=>{
    if(en.isIntersecting){
      const idx=+en.target.dataset.step;
      stages.forEach((s,i)=>s.classList.toggle('active',i<=idx));
    }
  });
},{threshold:.55});
stages.forEach(s=>tlObserver.observe(s));

if(document.getElementById("tTrack")){
const track=document.getElementById('tTrack');
const cards=track.children, total=cards.length;
const navWrap=document.getElementById('tNav');
let tIdx=0,timer;
for(let i=0;i<total;i++){ const d=document.createElement('button'); d.className='testi-dot'+(i===0?' active':''); d.setAttribute('aria-label','Slide '+(i+1)); d.addEventListener('click',()=>goT(i)); navWrap.appendChild(d); }
const dots=navWrap.querySelectorAll('.testi-dot');
function goT(i){ tIdx=(i+total)%total; track.style.transform=`translateX(-${tIdx*100}%)`; dots.forEach((d,k)=>d.classList.toggle('active',k===tIdx)); restart(); }
function restart(){ clearInterval(timer); timer=setInterval(()=>goT(tIdx+1),7000); }
restart();

}
/* ---------- FAQ accordion ---------- */
document.querySelectorAll('.faq-item').forEach(item=>{
  const q=item.querySelector('.faq-q'),a=item.querySelector('.faq-a');
  q.addEventListener('click',()=>{
    const open=item.classList.contains('open');
    document.querySelectorAll('.faq-item.open').forEach(i=>{ i.classList.remove('open'); i.querySelector('.faq-a').style.maxHeight=null; });
    if(!open){ item.classList.add('open'); a.style.maxHeight=a.scrollHeight+'px'; }
  });
});

/* ---------- header scroll + mobile menu ---------- */
const header=document.getElementById('header');
window.addEventListener('scroll',()=>{ header.classList.toggle('scrolled',window.scrollY>30); },{passive:true});
const burger=document.getElementById('burger'),mmenu=document.getElementById('mmenu');
burger.addEventListener('click',()=>mmenu.classList.toggle('open'));
mmenu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>mmenu.classList.remove('open')));

/* ---------- hero PCB cursor parallax ---------- */
const pcb=document.getElementById('pcb3d');
const finePointer=window.matchMedia('(pointer:fine)').matches;
const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if(pcb && finePointer && !reduceMotion){
  const heroEl=document.getElementById('process');
  heroEl.addEventListener('mousemove',e=>{
    const r=pcb.getBoundingClientRect();
    const dx=(e.clientX-(r.left+r.width/2))/(r.width/2);
    const dy=(e.clientY-(r.top+r.height/2))/(r.height/2);
    const cx=Math.max(-1,Math.min(1,dx)), cy=Math.max(-1,Math.min(1,dy));
    pcb.style.transform=`rotateY(${cx*6}deg) rotateX(${-cy*6}deg)`;
  },{passive:true});
  heroEl.addEventListener('mouseleave',()=>{ pcb.style.transform='rotateY(0deg) rotateX(0deg)'; },{passive:true});
}

/* ---------- footer year ---------- */
document.getElementById('year').textContent=new Date().getFullYear();
if(document.getElementById("studioPhoto")){
(()=>{
 const photos=[[40,'in a black embroidered shirt with arms folded'],[42,'in a patterned pink shirt'],[44,'in a graphic jacket'],[38,'wearing a red tie, looking to the side'],[41,'with hands clasped'],[43,'adjusting his cuff'],[39,'with one hand in his pocket'],[37,'wearing a red tie, facing forward']];
 const img=document.getElementById('studioPhoto'), box=img.parentElement;
 let i=0;
 box.querySelectorAll('button').forEach((btn,j)=>btn.onclick=()=>{
   i=(i+(j?1:-1)+photos.length)%photos.length;
   img.src='/peter/'+photos[i][0]+'.webp';
   img.alt='Peter Aduloju '+photos[i][1];
   box.querySelector('span').textContent=String(i+1).padStart(2,'0')+' / 08';
 });
})();
}

burger.setAttribute('aria-controls','mmenu')
burger.setAttribute('aria-expanded','false')
burger.addEventListener('click',()=>burger.setAttribute('aria-expanded',String(mmenu.classList.contains('open'))))
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&mmenu.classList.contains('open'))burger.click()})
const form=document.getElementById('contactForm')
if(form){
 const field=id=>document.getElementById(id),service=new URLSearchParams(location.search).get('service')
 if(service)field('fType').value=service
 form.addEventListener('submit',event=>{
 event.preventDefault()
 const val=id=>field(id).value.trim()
 if(!val('fName')||!val('fMsg'))return alert('Please include your name and project description.')
 location.href='mailto:engrpeteraduloju@gmail.com?subject='+encodeURIComponent('Project inquiry | '+val('fType'))+'&body='+encodeURIComponent([val('fName'),val('fEmail'),val('fType'),'',val('fMsg')].join('\n'))
 })
}
const filters=document.querySelectorAll('[data-filter]')
filters.forEach(button=>button.onclick=()=>{
 filters.forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button))})
 const cards=[...document.querySelectorAll('[data-cat]')]
 cards.forEach(card=>card.hidden=button.dataset.filter!=='All'&&card.dataset.cat!==button.dataset.filter)
 const count=cards.filter(c=>!c.hidden).length
 document.getElementById('count').textContent=count+(count===1?' project':' projects')
})
