
/* ─── PARTICLES ─── */
(()=>{
  const p=document.getElementById('particles');
  for(let i=0;i<20;i++){
    const d=document.createElement('div');
    const sz=1+Math.random()*2.5;
    d.className='dot';
    d.style.cssText=`left:${Math.random()*100}%;bottom:${Math.random()*40}%;width:${sz}px;height:${sz}px;background:${Math.random()>.5?'#00e5a0':'#5b8fff'};animation-duration:${5+Math.random()*7}s;animation-delay:${Math.random()*6}s;`;
    p.appendChild(d);
  }
})();

/* ─── COUNTER ANIMATION ─── */
function animCount(el,target){
  let v=0;
  const dur=1500,steps=target,delay=dur/steps;
  const iv=setInterval(()=>{
    v++;el.textContent=v;
    if(v>=target)clearInterval(iv);
  },delay);
}
const heroObs=new IntersectionObserver(entries=>{
  if(entries[0].isIntersecting){
    ['c1','c2','c3','c4'].forEach(id=>{
      const el=document.getElementById(id);
      animCount(el,+el.dataset.target);
    });
    heroObs.disconnect();
  }
},{threshold:.3});
heroObs.observe(document.querySelector('.hero-stats'));

/* ─── SCROLL PROGRESS + BACK TO TOP ─── */
window.addEventListener('scroll',()=>{
  const d=document.documentElement;
  const pct=d.scrollTop/(d.scrollHeight-d.clientHeight)*100;
  document.getElementById('scroll-bar').style.width=pct+'%';
  document.getElementById('btt').classList.toggle('show',d.scrollTop>500);
  updateNav();
});

/* ─── NAV HIGHLIGHT ─── */
const navBtns=[...document.querySelectorAll('.nav-link')];
function updateNav(){
  const ids=['s1','s2','s3','s4','s5','s6','s7'];
  let active='';
  ids.forEach(id=>{
    const el=document.getElementById(id);
    if(el&&el.getBoundingClientRect().top<120) active=id;
  });
  navBtns.forEach(btn=>btn.classList.toggle('active',btn.dataset.target===active));
}
navBtns.forEach(btn=>btn.addEventListener('click',()=>{
  document.getElementById(btn.dataset.target)?.scrollIntoView({behavior:'smooth',block:'start'});
}));

/* ─── STEP REVEAL ─── */
const stepObs=new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible');});
},{threshold:.07});
document.querySelectorAll('.step').forEach(s=>stepObs.observe(s));

/* ─── KEYWORD COPY ─── */
function cpkw(el){
  navigator.clipboard.writeText(el.textContent.trim()).then(()=>{
    el.classList.add('hit');
    toast('Copied: '+el.textContent.trim());
    setTimeout(()=>el.classList.remove('hit'),1300);
  });
}
function copyCat(id){
  const txt=[...document.getElementById(id).querySelectorAll('.kw')].map(k=>k.textContent.trim()).join(', ');
  navigator.clipboard.writeText(txt).then(()=>toast('All keywords in category copied!'));
}

/* ─── CODE BLOCK COPY ─── */
function copyBlock(id){
  const el=document.getElementById(id);
  const btn=el.querySelector('.cb-copy');
  // get inner text minus the button text
  const tmp=el.cloneNode(true);
  tmp.querySelector('.cb-copy')?.remove();
  navigator.clipboard.writeText(tmp.innerText.trim()).then(()=>{
    btn.textContent='✓ copied';btn.classList.add('done');
    setTimeout(()=>{btn.textContent='copy';btn.classList.remove('done');},2000);
  });
}

/* ─── ATS SIMULATOR ─── */
const ATS_POOL=['java','oop','oops','collections','multithreading','exception handling','streams api','lambda','generics','design patterns','data structures','spring boot','spring mvc','spring security','rest api','rest apis','hibernate','jpa','jdbc','maven','gradle','mysql','postgresql','mongodb','sql','git','github','docker','postman','linux','junit','mockito','unit testing','agile','scrum','tdd','jira','intellij'];

function runATS(){
  const raw=document.getElementById('atsTa').value.toLowerCase();
  if(!raw.trim()){toast('Paste resume text first');return;}
  const found=[],missing=[];
  ATS_POOL.forEach(k=>(raw.includes(k)?found:missing).push(k));
  const pct=Math.round(found.length/ATS_POOL.length*100);

  // ring
  const circ=document.getElementById('ringCircle');
  const r=42,full=2*Math.PI*r;
  circ.style.strokeDashoffset=full-(full*pct/100);
  circ.style.stroke=pct>=70?'#00e5a0':pct>=45?'#f5c842':'#ff6b6b';
  document.getElementById('atsNum').textContent=pct;
  document.getElementById('atsNum').style.color=pct>=70?'var(--accent)':pct>=45?'var(--accent4)':'var(--accent3)';
  document.getElementById('navScore').textContent=pct+'%';

  const msg=pct>=70?'🟢 Strong match — great ATS resume!':pct>=45?'🟡 Decent. Add more keywords from Step 4.':'🔴 Low match — add keywords urgently.';
  document.getElementById('atsMsg').textContent=msg;

  let html='';
  if(found.length) html+=`<div class="ats-section-title">✓ FOUND (${found.length})</div><div class="kw-found">${found.map(k=>`<span class="kw-tag f">${k}</span>`).join('')}</div>`;
  const top=missing.slice(0,12);
  if(top.length) html+=`<div class="ats-section-title">✗ MISSING — top ${top.length}</div><div class="kw-miss">${top.map(k=>`<span class="kw-tag m">${k}</span>`).join('')}</div>`;
  document.getElementById('atsResult').innerHTML=html;
}

/* ─── BULLET GENERATOR ─── */
const impacts=['reduced response time','improved performance','cut manual effort','increased efficiency','boosted test reliability','lowered query time','reduced error rate','improved data throughput'];
let typingIv=null;

function generateBullet(){
  const verb=document.getElementById('gVerb').value;
  const proj=document.getElementById('gProj').value.trim()||'task management system';
  const t1=document.getElementById('gT1').value;
  const t2=document.getElementById('gT2').value;
  const extra=document.getElementById('gExtra').value;
  const pct=document.getElementById('gImpact').value||'40';
  const impact=impacts[Math.floor(Math.random()*impacts.length)];
  const bullet=`• ${verb} a ${proj} using ${t1} and ${t2}, integrated with ${extra}; ${impact} by ${pct}% through optimized backend logic and clean Java code practices.`;

  const out=document.getElementById('genOut');
  const cpBtn=document.getElementById('genCp');
  cpBtn.style.display='none';
  if(typingIv) clearInterval(typingIv);
  out.innerHTML='<span id="typedText"></span><span class="cursor">|</span>';
  let i=0;
  const typed=out.querySelector('#typedText');
  typingIv=setInterval(()=>{
    typed.textContent+=bullet[i];
    i++;
    if(i>=bullet.length){
      clearInterval(typingIv);
      out.querySelector('.cursor')?.remove();
      cpBtn.style.display='block';
      cpBtn.onclick=()=>navigator.clipboard.writeText(bullet).then(()=>toast('Bullet point copied!'));
    }
  },20);
}

/* ─── CHECKLIST ─── */
function tick(el){
  el.classList.toggle('done');
  el.parentElement.classList.toggle('striked');
  const total=document.querySelectorAll('.chk').length;
  const done=document.querySelectorAll('.chk.done').length;
  const pct=Math.round(done/total*100);
  document.getElementById('chkFill').style.width=pct+'%';
  document.getElementById('chkLabel').textContent=`${done} / ${total} complete`;
  document.getElementById('navScore').textContent=pct+'%';
  if(done===total) setTimeout(()=>toast('🎉 Resume is ATS-ready! Go get that job!'),300);
}

/* ─── LIGHT / DARK TOGGLE ─── */
document.getElementById('themeBtn').addEventListener('click',function(){
  document.body.classList.toggle('light');
  this.textContent=document.body.classList.contains('light')?'🌙 Dark':'☀ Light';
});

/* ─── TOAST ─── */
let toastTid;
function toast(msg){
  const t=document.getElementById('toast');
  t.textContent=msg;t.classList.add('on');
  clearTimeout(toastTid);
  toastTid=setTimeout(()=>t.classList.remove('on'),2200);
}
