(function(){
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}},set=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const root=document.documentElement,tb=$('#theme');
const icon=()=>tb.textContent=root.dataset.theme==='dark'?'☀️':'🌙';icon();
tb.onclick=()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';set('theme',root.dataset.theme);icon()};
const menu=$('#menu'),nav=$('#nav');
const toggle=o=>{nav.classList.toggle('open',o);menu.setAttribute('aria-expanded',o)};
menu.onclick=()=>toggle(!nav.classList.contains('open'));
nav.onclick=e=>{if(e.target.closest('a'))toggle(false)};
addEventListener('scroll',()=>{$('#progress').style.width=scrollY/Math.max(1,root.scrollHeight-innerHeight)*100+'%'},{passive:true});
if('IntersectionObserver'in window){
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -30px'});
 $$('.reveal').forEach(e=>io.observe(e));
}else $$('.reveal').forEach(e=>e.classList.add('in'));
const s=$('#search');
if(s)s.oninput=()=>{const v=s.value.trim().toLowerCase();let n=0;$$('.card').forEach(c=>{const ok=c.dataset.s.toLowerCase().includes(v);c.hidden=!ok;if(ok){n++;c.classList.add('in')}});$('#none').hidden=n>0};
const toc=$('#toc');
if(toc){
 if(innerWidth>900)toc.open=true;
 $$('a',toc).forEach(a=>a.onclick=()=>{if(innerWidth<=900)toc.open=false});
 addEventListener('scroll',()=>{let cur;$$('.lesson').forEach(l=>{if(l.getBoundingClientRect().top<160)cur=l.id});$$('a',toc).forEach(a=>{const on=a.hash==='#'+cur;if(on&&!a.classList.contains('on')){const n=a.parentNode,r=a.getBoundingClientRect(),p=n.getBoundingClientRect();n.scrollLeft+=r.left+r.width/2-p.left-p.width/2}a.classList.toggle('on',on)})},{passive:true});
}
$$('.copy').forEach(b=>b.onclick=()=>{const t=$('code',b.closest('.code')).textContent;if(navigator.clipboard)navigator.clipboard.writeText(t).then(()=>{b.textContent='Copied ✔';setTimeout(()=>b.textContent='Copy',1500)})});
// تجارب تفاعلية
let seed=3;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const gauss=()=>Math.sqrt(-2*Math.log(rnd()))*Math.cos(6.283*rnd());
const cir=(x,y,c,r=5)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
$$('[data-demo]').forEach(d=>{
 const k=d.dataset.demo,inp=$('input',d),out=$('.out',d),sv=$('svg',d);let run;
 if(k==='mean')run=()=>{const a=[5,6,7,8,+inp.value],m=a.reduce((x,y)=>x+y)/5,md=[...a].sort((x,y)=>x-y)[2];$('.data',d).textContent=a.join(' , ');out.textContent=`المتوسط: ${m.toFixed(1)}  |  الوسيط: ${md}`};
 if(k==='hist'){const data=Array.from({length:300},(_,i)=>i%3?65+gauss()*8:40+gauss()*6);
  run=()=>{const n=+inp.value,h=Array(n).fill(0);data.forEach(v=>h[Math.max(0,Math.min(n-1,Math.floor((v-20)/80*n)))]++);const m=Math.max(...h);out.textContent='عدد الفترات: '+n;sv.innerHTML=h.map((c,i)=>`<rect x="${i*600/n}" y="${180-c/m*170}" width="${600/n-2}" height="${c/m*170}" fill="#0a84ff" rx="3"/>`).join('')}}
 if(k==='corr'){const p=Array.from({length:90},()=>[gauss(),gauss()]);
  run=()=>{const r=inp.value/100;out.textContent='r = '+r.toFixed(2);sv.innerHTML=p.map(([a,b])=>cir(300+a*95,130-(r*a+Math.sqrt(1-r*r)*b)*45,r<0?'#f43f5e':'#0a84ff')).join('')}}
 if(k==='km'){const col=['#0a84ff','#ff9500','#10b981'];let pts,cs,lab,st;
  const init=()=>{seed=11;pts=[];[[130,90],[450,100],[300,230]].forEach(([x,y])=>{for(let i=0;i<25;i++)pts.push([x+gauss()*40,y+gauss()*28])});cs=[[60,250],[120,270],[540,260]];lab=pts.map(()=>-1);st=0;draw('البداية: ثلاثة مراكز ابتدائية')};
  const draw=m=>{out.textContent=m;sv.innerHTML=pts.map((p,i)=>cir(p[0],p[1],col[lab[i]]||'#8a97b8')).join('')+cs.map((c,i)=>`<rect x="${c[0]-9}" y="${c[1]-9}" width="18" height="18" fill="${col[i]}" stroke="#fff" stroke-width="3" transform="rotate(45 ${c[0]} ${c[1]})"/>`).join('')};
  $('.step',d).onclick=()=>{if(st++%2===0){const old=lab.join();lab=pts.map(p=>{const q=cs.map(c=>Math.hypot(p[0]-c[0],p[1]-c[1]));return q.indexOf(Math.min(...q))});draw(old===lab.join()?'استقرت المجموعات ✔':'إلحاق كل نقطة بأقرب مركز')}
   else{cs=cs.map((c,j)=>{const g=pts.filter((_,i)=>lab[i]===j);return g.length?[0,1].map(a=>g.reduce((s,p)=>s+p[a],0)/g.length):c});draw('تحديث المراكز إلى متوسط نقاطها')}};
  $('.reset',d).onclick=init;init()}
 if(k==='sup'){const tx=['125','24','23','124','13','23','13','1235','123'],all=[];
  for(let m=1;m<32;m++){const set=[1,2,3,4,5].filter((_,i)=>m>>i&1),n=tx.filter(t=>set.every(x=>t.includes(x))).length;all.push([set,n])}
  all.sort((a,b)=>a[0].length-b[0].length);
  run=()=>{const min=+inp.value,f=all.filter(x=>x[1]>=min);out.textContent=`min_sup = ${min}  |  عدد المجموعات المتكررة: ${f.length}`;$('.sets',d).innerHTML=f.map(([s,n])=>`<span>{${s.map(x=>'I'+x).join(',')}} : ${n}</span>`).join('')}}
 if(k==='gd'){const X=w=>300+(w-3)*60,Y=w=>225-(w-3)**2*20;
  run=()=>{const lr=inp.value/100,p=[0];for(let i=0;i<12;i++){const w=p[i];p.push(w-lr*2*(w-3))}
   let c='';for(let w=-.3;w<=6.3;w+=.1)c+=`${c?'L':'M'}${X(w)} ${Y(w)}`;
   const q=p.map(w=>[X(w),Y(w)]);out.textContent=`معدل التعلم: ${lr.toFixed(2)}  |  القيمة بعد 12 خطوة: ${Math.abs(p[12])>99?'تباعد':p[12].toFixed(3)}`;
   sv.innerHTML=`<path d="${c}" fill="none" stroke="#0a84ff" stroke-width="4"/><polyline points="${q.join(' ')}" fill="none" stroke="#ff9500" stroke-width="2" stroke-dasharray="5"/>`+q.map(([x,y],i)=>cir(x,y,i?'#ff9500':'#f43f5e',i?5:9)).join('')}}
 const C=['#4f46e5','#ff8a00','#06b6d4','#a855f7','#16a34a','#fb4d6d'];
 const R=(x,y,w,h,f)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${f}"/>`;
 const picker=draw=>{$$('.picks button',d).forEach(b=>b.onclick=()=>{$$('.picks button',d).forEach(x=>x.classList.toggle('on',x===b));draw(b.dataset.v)});draw($('.picks button',d).dataset.v)};
 if(k==='chooser')picker(v=>{let h='',m='';
  if(v==='bar'){m='للمقارنة: Bar Chart';h=[200,160,130,90,60].map((n,i)=>R(60+i*105,230-n,70,n,C[i])).join('')}
  if(v==='line'){m='للاتجاه عبر الزمن: Line Chart';h=`<polyline points="30,200 110,160 190,175 270,110 350,130 430,70 510,85 570,25" fill="none" stroke="${C[0]}" stroke-width="6" stroke-linejoin="round"/>`}
  if(v==='pie'){m='لأجزاء من كل: Pie أو Donut بشرائح قليلة';const L=2*Math.PI*75;let o=0;h=[.5,.3,.2].map((p,i)=>{const t=`<circle cx="300" cy="120" r="75" fill="none" stroke="${C[i]}" stroke-width="55" stroke-dasharray="${p*L} ${L}" stroke-dashoffset="${-o*L}"/>`;o+=p;return t}).join('')}
  if(v==='hist'){m='للتوزيع: Histogram';h=[15,40,85,150,205,170,105,55,25].map((n,i)=>R(70+i*52,230-n,50,n,C[3])).join('')}
  if(v==='scatter'){m='للعلاقة بين متغيرين: Scatter Plot';h=Array.from({length:45},(_,i)=>cir(40+i*11.8,210-i*3.8+Math.sin(i*7)*28,C[2],7)).join('')}
  out.textContent=m;sv.innerHTML=h});
 if(k==='pal')picker(v=>{const P={cat:[C,'ألوان متمايزة لفئات بلا ترتيب'],seq:[['#dbeafe','#a5c8fd','#6ea2f8','#3b73e8','#2450bd','#172f7a'],'تدرج من الفاتح إلى الداكن للقيم المرتبة'],div:[['#b91c1c','#f87171','#fecaca','#bfdbfe','#60a5fa','#1d4ed8'],'طرفان متقابلان حول نقطة وسط']}[v];
  out.textContent=P[1];sv.innerHTML=P[0].map((c,i)=>R(i*100+4,10,92,50,c)+R(i*100+22,180-(40+i*13),56,40+i*13,c)).join('')});
 if(k==='axis')run=()=>{const b=+inp.value,h=v=>(v-b)/(56-b)*200,lf=((h(55)/h(50)-1)/.1);out.textContent=`بداية المحور: ${b} | معامل الكذب: ${lf.toFixed(1)}`;
  sv.innerHTML=R(170,230-h(50),100,h(50),C[0])+R(330,230-h(55),100,h(55),C[1])};
 if(run){inp.oninput=run;run()}
});
})();
