/* 앙코르는 너와 함께 설정집 동작 */
{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const store={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
const KEY='encore-spoiler',BY={};
GROUPS.forEach(g=>g.m.forEach(m=>BY[m.n]={...m,g:g.id}));
const COL={eclipse:'#f1d28a',halfmoon:'#dbe6ff',dandelion:'#ffd740'},ST=['인지도','평판','결속'];
let open=store.get(KEY)==='1';const peek=new Set(),sel={eclipse:0,halfmoon:0,dandelion:0};
/* 실제로 있는 의상 그림 */
const HAVE={eclipse:['m-stage','m-formal','m-practice','f-stage','f-formal','f-practice'],halfmoon:['m-stage','m-formal','m-practice','f-stage','f-formal','f-practice'],dandelion:['m-stage','m-formal','m-practice','f-stage','f-formal','f-practice']};
const bars=s=>`<div class="bars">${ST.map((t,i)=>`<span>${t}</span><i style="--v:${s[i]}%"></i><b>${s[i]}</b>`).join('')}</div>`;
const EYE='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3l18 18M10.6 5.1A10 10 0 0 1 22 12a14 14 0 0 1-3 3.900M6.500 6.600A14 14 0 0 0 2 12s3.500 7 10 7a10 10 0 0 0 4.500-1M9.900 9.900a3 3 0 0 0 4.200 4.200"/></svg>';
const veil=(id,label,body)=>open||peek.has(id)?`<div class="open"><h4>${label}</h4><p>${body}</p></div>`:`<button type="button" class="veil" data-veil="${id}">${EYE}<span>${label}<small>스포일러입니다. 누르면 이 부분만 열립니다</small></span></button>`;

/* 세 무대 */
const FACE={eclipse:'seo-ihyeon',halfmoon:'nam-jian',dandelion:'do-ideun'};
$('#trio').innerHTML=GROUPS.map(g=>`<a class="st ${g.id}" href="#${g.id}"><img class="pic" src="img/${FACE[g.id]}-profile.webp" alt="" width="640" height="935"><span class="tier">${g.tier}</span><h3>${g.n}</h3><p>${g.goal}</p>${bars(g.stat)}</a>`).join('');

/* 그룹 */
const seed=(x,y,s,r,dx,dy)=>`<g style="--dx:${dx}px;--dy:${dy}px;transform-box:fill-box;transform-origin:center"><g transform="translate(${x} ${y}) rotate(${r}) scale(${s})" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"><path d="M0 40V0"/>${[-64,-42,-21,0,21,42,64].map(a=>`<path transform="rotate(${a})" d="M0 0V-26m0 0l-4-5m4 5l4-5"/>`).join('')}<path d="M0 40v9" stroke="#8a6410" stroke-width="5"/></g></g>`;
const BACK={eclipse:'',halfmoon:'<div class="half" aria-hidden="true"></div>',dandelion:'<div class="skyb" aria-hidden="true"></div>'};
const DECO={eclipse:'<div class="sun" aria-hidden="true"></div>',halfmoon:'<div class="moon" aria-hidden="true"></div>',
 dandelion:`<svg class="seedsky" viewBox="0 0 1200 760" preserveAspectRatio="xMidYMin meet" aria-hidden="true">${[[70,250,1.7,20,30,-24],[235,90,1.2,-14,22,18],[440,30,1.5,24,-26,-20],[640,70,1.1,12,18,26],[820,24,1.6,34,-30,20],[1010,130,1.3,28,24,-20],[1130,330,1.8,40,-20,-26],[40,540,1.2,-20,26,24]].map(a=>seed(...a)).join('')}</svg>`};
const fits=g=>`<div class="fits"><h3>${g.n}의 옷장</h3><p>얼굴과 머리 태그가 없어서 새 멤버인 당신에게도 그대로 입힐 수 있습니다.</p><div class="fr">${Object.entries(FITS[g.id]).map(([k,f])=>`<article class="fit"><header><h4>${f.t}</h4><p>${f.d}</p></header>${['m','f'].map(s=>{const l=s==='m'?'남':'여';return `<div>${HAVE[g.id].includes(s+'-'+k)?`<img src="img/fit-${g.id}-${s}-${k}.webp" alt="${g.n} ${f.t} ${l}" loading="lazy">`:''}<button type="button" data-fit="${g.id}.${k}.${s}">${l} 태그 복사</button></div>`}).join('')}</article>`).join('')}</div></div>`;
$('#groups').innerHTML=GROUPS.map(g=>`<section class="grp ${g.id}" id="${g.id}">${BACK[g.id]}<div class="in"><div class="head"><div><h2>${g.n}</h2><p class="ln">${g.line}</p><p class="tx">${g.text}</p><p class="goal">${g.goal}</p></div>
<dl class="facts"><dt>연차</dt><dd>${g.year}, ${g.size}</dd><dt>팬덤</dt><dd>${g.fan}</dd><dt>상징색</dt><dd>${g.color}</dd><dt>분위기</dt><dd>${g.mood.join(', ')}</dd><div class="bars-wrap" style="grid-column:1/-1">${bars(g.stat)}</div></dl></div>
<div class="box">${DECO[g.id]}<div class="line" style="--n:${g.m.length}" role="tablist" aria-label="${g.n} 멤버">${g.m.map((m,i)=>`<button type="button" role="tab" id="t-${m.f}" aria-controls="s-${g.id}" data-m="${g.id}.${i}"><img src="img/${m.f}-full.webp" alt="" width="700" height="1023" loading="lazy"><span>${m.n}</span></button>`).join('')}</div><div class="floor"></div></div>
<div class="sheet" id="s-${g.id}" role="tabpanel"></div>${fits(g)}</div></section>`).join('');
const sheet=id=>{const g=GROUPS.find(x=>x.id===id),m=g.m[sel[id]];
 $$(`#${id} [role=tab]`).forEach((b,i)=>{b.setAttribute('aria-selected',i===sel[id]);b.tabIndex=i===sel[id]?0:-1});
 const s=$('#s-'+id);s.setAttribute('aria-labelledby','t-'+m.f);
 s.innerHTML=`<div class="card"><img src="img/${m.f}-profile.webp" alt="${m.n} 프로필 사진" width="640" height="935"><p>${m.n}<small>${g.en}</small></p></div>
<div><h3>${m.n}</h3><p class="k">${m.k}</p><blockquote>“${m.q}”</blockquote>
<dl class="id">${[['포지션',m.p],['나이',m.a+'세'],['키',m.h+'cm'],['생일',m.b],['MBTI',m.t]].map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>
<div class="row"><h4>성격</h4><p>${m.c}</p></div><div class="row"><h4>버릇</h4><p>${m.v}</p></div>
<div class="two"><div><h4>처음의 당신에게</h4><p>${m.u1}</p></div><div><h4>마음을 열면</h4><p>${m.u2}</p></div></div>
${veil(m.f,m.n+'의 비밀',m.s)}
<div class="row"><h4>NAI 태그</h4><div class="btns"><button type="button" data-tag="${m.n}.a">외형</button><button type="button" data-tag="${m.n}.s">외형과 무대 의상</button><button type="button" data-tag="${m.n}.o">외형과 사복</button></div></div></div>`};

/* 관계 */
const links=()=>{$('#links').innerHTML=LINKS.map((l,i)=>{const p=n=>{const m=BY[n];return `<a href="#${m.g}" data-go="${n}" style="--c:${COL[m.g]}"><img src="img/${m.f}-profile.webp" alt="" loading="lazy" width="104" height="104">${n}</a>`};
 return `<article class="tie"><div class="pair">${p(l.a)}<svg viewBox="0 0 110 40" preserveAspectRatio="none" aria-hidden="true"><path d="M0 20C28 ${i%2?-6:46} 82 ${i%2?46:-6} 110 20" fill="none" stroke="#ffd76a" stroke-width="3" stroke-dasharray="2 8" stroke-linecap="round"/></svg>${p(l.b)}</div><div><h3>${l.t}</h3><p>${l.p}</p><p class="when"><b>이야기가 터지는 때</b> ${l.w}</p>${veil('tie'+i,'두 사람의 진실',l.s)}</div></article>`}).join('')};

/* 앙코르 */
const CC=['#f1d28a','#b9ccff','#ffd740','#8fd0ff'];
$('#crowd').innerHTML=Array.from({length:46},(_,i)=>`<i style="left:${(i+.5)/46*100}%;--c:${CC[i%4]};--d:${-(i%7)*.21}s;height:${62+i*37%74}px"></i>`).join('');
let calls=open?3:0;const enc=$('#encore');
const truth=()=>{enc.dataset.c=calls;$('#gate').hidden=open;const t=$('#truth');t.hidden=!open;
 t.innerHTML=open?`<h2>앙코르 무대</h2><p class="sub">돌아와 주셔서 고맙습니다. 지금부터는 설정집 전체의 장막이 열려 있습니다.</p>${SECRETS.map(s=>`<article class="tr ${s.g}"><h3>${s.t}</h3><p>${s.i}</p><ul>${s.l.map(([n,d])=>`<li><img src="img/${BY[n].f}-profile.webp" alt="" loading="lazy" width="56" height="56"><b>${n}</b><span>${d}</span></li>`).join('')}</ul><p class="e">${s.e}</p></article>`).join('')}<button type="button" class="again" data-lock>막 내리고 스포일러 다시 잠그기</button>`:''};
const lock=()=>{const b=$('#lock');b.setAttribute('aria-pressed',open);b.setAttribute('aria-label',open?'스포일러 열림, 누르면 다시 잠급니다':'스포일러 잠김, 앙코르 구역으로 이동합니다');$('span',b).textContent=open?'스포일러 열림':'스포일러 잠김'};
const all=()=>{GROUPS.forEach(g=>sheet(g.id));links();truth();lock()};
const set=v=>{open=v;calls=v?3:0;if(!v)peek.clear();store.set(KEY,v?'1':'0');$('#say').textContent='';all()};
const SAY=['','한 번 더!','마지막으로 한 번만 더!'];
$('#call').addEventListener('click',()=>{calls++;enc.dataset.c=Math.min(calls,3);if(calls<3)$('#say').textContent=SAY[calls];else{$('#say').textContent='조명이 다시 켜집니다';setTimeout(()=>{set(true);enc.scrollIntoView()},900)}});
$('#lock').addEventListener('click',()=>{if(open){set(false);toast('스포일러를 다시 잠갔습니다')}else enc.scrollIntoView()});

/* 섭외 */
const map=$('#map'),F=$('#fame'),R=$('#rep'),QC={hh:'#e0a117',hl:'#e0427a',lh:'#17976b',ll:'#5269c9'};let lastQ='';
const cast=()=>{const f=+F.value,r=+R.value,q=(f>=50?'h':'l')+(r>=50?'h':'l');$('#fameO').textContent=f;$('#repO').textContent=r;F.style.setProperty('--p',f+'%');R.style.setProperty('--p',r+'%');
 $('#dot').style.cssText=`left:${5+r*.9}%;top:${95-f*.9}%`;map.dataset.q=q;if(q===lastQ)return;lastQ=q;const o=OFFERS[q];
 $('#phone').style.setProperty('--c',QC[q]);$('#phone').innerHTML=`<h3>${o.t}</h3><p>${o.d}</p><ul>${o.o.map(x=>`<li>${x}</li>`).join('')}</ul>`};
$('#presets').innerHTML=GROUPS.map(g=>`<button type="button" data-set="${g.stat[0]},${g.stat[1]}">${g.n}의 시작</button>`).join('');
[F,R].forEach(i=>i.addEventListener('input',cast));
const drag=e=>{const b=map.getBoundingClientRect(),c=v=>Math.round(Math.max(0,Math.min(100,v)));R.value=c(((e.clientX-b.left)/b.width*100-5)/.9);F.value=c((95-(e.clientY-b.top)/b.height*100)/.9);cast()};
map.addEventListener('pointerdown',e=>{map.setPointerCapture(e.pointerId);drag(e)});map.addEventListener('pointermove',e=>{if(map.hasPointerCapture(e.pointerId))drag(e)});

/* 복사 */
const copy=async t=>{try{await navigator.clipboard.writeText(t);return true}catch(e){}const a=document.createElement('textarea');a.value=t;a.readOnly=true;a.style.cssText='position:fixed;top:0;opacity:0';document.body.append(a);a.select();let ok=false;try{ok=document.execCommand('copy')}catch(e){}a.remove();return ok};
let tm;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tm);tm=setTimeout(()=>t.classList.remove('on'),1700)}
const pick=(n,go)=>{const m=BY[n];sel[m.g]=GROUPS.find(g=>g.id===m.g).m.findIndex(x=>x.n===n);sheet(m.g);if(go)$('#s-'+m.g).scrollIntoView({block:'start'})};

document.addEventListener('click',async e=>{const c=s=>e.target.closest(s);let b;
 if(b=c('[data-m]')){const[g,i]=b.dataset.m.split('.');sel[g]=+i;sheet(g);return}
 if(b=c('[data-go]')){e.preventDefault();pick(b.dataset.go,true);return}
 if(b=c('[data-veil]')){peek.add(b.dataset.veil);const box=b.parentElement,id=b.dataset.veil;if(id.startsWith('tie'))links();else sheet(BY[Object.keys(BY).find(n=>BY[n].f===id)].g);return}
 if(c('[data-lock]')){set(false);enc.scrollIntoView();return}
 if(b=c('[data-set]')){[F.value,R.value]=b.dataset.set.split(',');cast();return}
 let t,l;if(b=c('[data-tag]')){const[n,k]=b.dataset.tag.split('.'),T=TAGS[n];t=T[0]+(k==='o'?', '+T[1]:k==='s'?', '+FITS[BY[n].g].stage[T[2]]:'');l=n+' '+b.textContent}
 else if(b=c('[data-fit]')){const[g,k,s]=b.dataset.fit.split('.');t=FITS[g][k][s];l=FITS[g][k].t+' '+(s==='m'?'남':'여')}
 if(t){if(await copy(t)){toast(l+' 태그를 복사했습니다');b.classList.add('ok');setTimeout(()=>b.classList.remove('ok'),1200)}else toast('복사가 막혀 있습니다. 브라우저 설정을 확인해 주세요')}});
document.addEventListener('keydown',e=>{const b=e.target.closest?.('[role=tab]');if(!b||!/^Arrow(Left|Right)$/.test(e.key))return;e.preventDefault();const[g]=b.dataset.m.split('.'),n=GROUPS.find(x=>x.id===g).m.length;sel[g]=(sel[g]+(e.key==='ArrowRight'?1:n-1))%n;sheet(g);$$(`#${g} [role=tab]`)[sel[g]].focus()});

/* 메뉴 위치 표시 */
const nav=$$('.links a'),io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting)nav.forEach(a=>{const on=a.hash==='#'+x.target.id;a.classList.toggle('on',on);if(on){const p=a.parentElement;p.scrollTo({left:a.offsetLeft-p.clientWidth/2+a.offsetWidth/2,behavior:'smooth'})}})}),{rootMargin:'-45% 0px -50%'});
nav.forEach(a=>io.observe($(a.hash)));
F.value=45;R.value=50;[F.value,R.value]=GROUPS[0].stat;cast();all();
if(location.hash.length>1){const t=document.getElementById(location.hash.slice(1));t&&requestAnimationFrame(()=>t.scrollIntoView())}
}
