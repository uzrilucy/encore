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
<dl class="facts"><dt>연차</dt><dd>${g.year}, ${g.size}</dd><dt>소속사</dt><dd>${g.co}</dd><dt>대표곡</dt><dd>${g.song}</dd><dt>팬덤</dt><dd>${g.fan}</dd><dt>응원봉</dt><dd>${g.stick}</dd><dt>상징색</dt><dd>${g.color}</dd><dt>분위기</dt><dd>${g.mood.join(', ')}</dd><div class="bars-wrap" style="grid-column:1/-1">${bars(g.stat)}</div></dl></div>
<div class="box">${DECO[g.id]}<div class="line" style="--n:${g.m.length}" role="tablist" aria-label="${g.n} 멤버">${g.m.map((m,i)=>`<button type="button" role="tab" id="t-${m.f}" aria-controls="s-${g.id}" data-m="${g.id}.${i}"><img src="img/${m.f}-full.webp" alt="" width="700" height="1023" loading="lazy"><span>${m.n}</span></button>`).join('')}</div><div class="floor"></div></div>
<div class="sheet" id="s-${g.id}" role="tabpanel"></div><div class="house"><h3>${g.co}</h3><p>${g.place}</p><div class="bizs">${STAFF[g.id].map(p=>`<article class="biz"><h4>${p.n}</h4><p class="r">${p.r}</p><p>${p.t}</p><small>${p.a}</small></article>`).join('')}</div></div>${fits(g)}</div></section>`).join('');
const sheet=id=>{const g=GROUPS.find(x=>x.id===id),m=g.m[sel[id]];
 $$(`#${id} [role=tab]`).forEach((b,i)=>{b.setAttribute('aria-selected',i===sel[id]);b.tabIndex=i===sel[id]?0:-1});
 const s=$('#s-'+id);s.setAttribute('aria-labelledby','t-'+m.f);
 s.innerHTML=`<div class="card"><img src="img/${m.f}-profile.webp" alt="${m.n} 프로필 사진" width="640" height="935"><p>${m.n}<small>${g.en}</small></p></div>
<div><h3>${m.n}</h3><p class="k">${m.k}</p><blockquote>“${m.q}”</blockquote>
<dl class="id">${[['포지션',m.p],['나이',m.a+'세'],['키',m.h+'cm'],['생일',m.b],['MBTI',m.t]].map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>
<div class="row"><h4>성격</h4><p>${m.c}</p></div><div class="row"><h4>버릇</h4><p>${m.v}</p></div>
<div class="two"><div><h4>처음의 당신에게</h4><p>${m.u1}</p></div><div><h4>마음을 열면</h4><p>${m.u2}</p><p class="q2">“${m.q2}”</p></div></div>
<dl class="taste"><div><dt>좋아하는 것</dt><dd>${m.l}</dd></div><div><dt>싫어하는 것</dt><dd>${m.x}</dd></div><div><dt>메시지 습관</dt><dd>${m.mt}</dd></div></dl>
${veil(m.f,m.n+'의 비밀',m.s)}
<div class="row"><h4>NAI 태그</h4><div class="btns"><button type="button" data-tag="${m.n}.a">외형</button><button type="button" data-tag="${m.n}.s">외형과 무대 의상</button><button type="button" data-tag="${m.n}.o">외형과 사복</button></div></div></div>`};

/* 관계 */
const links=()=>{$('#links').innerHTML=LINKS.map((l,i)=>{const p=n=>{const m=BY[n];return `<a href="#${m.g}" data-go="${n}" style="--c:${COL[m.g]}"><img src="img/${m.f}-profile.webp" alt="" loading="lazy" width="104" height="104">${n}</a>`};
 return `<article class="tie"><div class="pair">${p(l.a)}<svg viewBox="0 0 110 40" preserveAspectRatio="none" aria-hidden="true"><path d="M0 20C28 ${i%2?-6:46} 82 ${i%2?46:-6} 110 20" fill="none" stroke="#ffd76a" stroke-width="3" stroke-dasharray="2 8" stroke-linecap="round"/></svg>${p(l.b)}</div><div><h3>${l.t}</h3><p>${l.p}</p><p class="when"><b>이야기가 터지는 때</b> ${l.w}</p>${veil('tie'+i,'두 사람의 진실',l.s)}</div></article>`}).join('')};

/* 세 팀 사이의 사람들 */
const press=()=>{$('#press').innerHTML=PRESS.map((p,i)=>`<article class="pass${p.s?' back':''}"><h4>${p.n}</h4><p class="r">${p.r}, ${p.a}</p><p>${p.t}</p>${p.s?veil('press'+i,'지금의 '+p.n,p.s):''}</article>`).join('')};

/* 일정 */
const MON=['3월','4월','5월','6월','7월','8월','9월','10월','11월','12월','2028년 1월','2월'];
const cal=()=>{$('#cal').innerHTML=`<div class="mon" aria-hidden="true">${MON.map(m=>`<span>${m}</span>`).join('')}</div>`+GROUPS.map(g=>`<div class="lane ${g.id}"><h3>${g.n}</h3><ol>${CAL[g.id].map((x,i)=>{const id=`cal.${g.id}.${i}`,hid=x.s&&!open&&!peek.has(id);
 return `<li style="--c:${Math.min(x.c,21)}">${hid?`<button type="button" data-veil="${id}" class="hid">비밀 일정<small>누르면 열립니다</small></button>`:`<b>${x.d}</b>${x.t}`}</li>`}).join('')}</ol></div>`).join('')};

/* 앙코르 */
const CC=['#f1d28a','#b9ccff','#ffd740','#8fd0ff'];
$('#crowd').innerHTML=Array.from({length:46},(_,i)=>`<i style="left:${(i+.5)/46*100}%;--c:${CC[i%4]};--d:${-(i%7)*.21}s;height:${62+i*37%74}px"></i>`).join('');
let calls=open?3:0;const enc=$('#encore');
const truth=()=>{enc.dataset.c=calls;$('#gate').hidden=open;const t=$('#truth');t.hidden=!open;
 t.innerHTML=open?`<h2>앙코르 무대</h2><p class="sub">돌아와 주셔서 고맙습니다. 지금부터는 설정집 전체의 장막이 열려 있습니다.</p>${SECRETS.map(s=>`<article class="tr ${s.g}"><h3>${s.t}</h3><p>${s.i}</p><p class="gate">결속 <b>${s.b[0]}</b>부터 한 조각씩 흘리고, <b>${s.b[1]}</b>부터 털어놓을 수 있습니다. 관련된 말로 캐물으면 그 전에도 흔들리지만, 말을 돌리는 데서 그칩니다.</p><ul>${s.l.map(([n,d])=>`<li>${BY[n]?`<img src="img/${BY[n].f}-profile.webp" alt="" loading="lazy" width="56" height="56">`:'<i class="noface"></i>'}<b>${n}</b><span>${d}</span></li>`).join('')}</ul><p class="e">${s.e}</p></article>`).join('')}<div class="last"><h3>앙코르가 울리는 조건</h3><p>한 팀의 가장 큰 상처가 아물고 결속이 85 이상이면 앙코르 무대가 열릴 수 있습니다. 조명이 꺼지고 일이 다 끝난 뒤에도 사람들이 돌아가지 않고 당신의 이름을 부르는 무대입니다. 이야기는 그다음에도 계속됩니다.</p></div><button type="button" class="again" data-lock>막 내리고 스포일러 다시 잠그기</button>`:''};
const lock=()=>{const b=$('#lock');b.setAttribute('aria-pressed',open);b.setAttribute('aria-label',open?'스포일러 열림, 누르면 다시 잠급니다':'스포일러 잠김, 앙코르 구역으로 이동합니다');$('span',b).textContent=open?'스포일러 열림':'스포일러 잠김'};
const all=()=>{GROUPS.forEach(g=>sheet(g.id));links();press();cal();truth();lock()};
const set=v=>{open=v;calls=v?3:0;if(!v)peek.clear();store.set(KEY,v?'1':'0');$('#say').textContent='';all()};
const SAY=['','한 번 더!','마지막으로 한 번만 더!'];
$('#call').addEventListener('click',()=>{calls++;enc.dataset.c=Math.min(calls,3);if(calls<3)$('#say').textContent=SAY[calls];else{$('#say').textContent='조명이 다시 켜집니다';setTimeout(()=>{set(true);enc.scrollIntoView()},900)}});
$('#lock').addEventListener('click',()=>{if(open){set(false);toast('스포일러를 다시 잠갔습니다')}else enc.scrollIntoView()});

/* 첫 장면, 상태창, 섭외, 무대 판정, 휴대폰은 한 팀과 한 벌의 수치를 함께 쓴다 */
const NAME={eclipse:'이클립스',halfmoon:'하프문',dandelion:'덴더라이온'},esc=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
let me=(store.get('encore-name')||'').slice(0,10),scn=0,app='talk',prep=15;const now={g:'eclipse',f:90,r:30,b:15};
const you=()=>esc(me.trim()||'○○○');
const fill=(t,a=[])=>t.replace(/\$(\d{1,2})/g,(_,n)=>a[n-1]??'').replace(/%face:([^%]+)%/g,(_,n)=>`img/${BY[n].f}-profile.webp`).replace(/%me%/g,you);
const face=n=>BY[n]?`<i data-n="${n}" style="background-image:url('img/${BY[n].f}-profile.webp')"></i>`:`<i data-n="${n}">${n[0]}</i>`;

/* 첫 장면 */
const scene=()=>{$('#pickers').innerHTML=SCENES.map((x,i)=>`<button type="button" role="tab" class="${x.g}" aria-selected="${i===scn}" aria-controls="scene" data-scn="${i}">${NAME[x.g]||'자유 시작'}</button>`).join('');
 const x=SCENES[scn];$('#scene').innerHTML=`<div class="opn">${fill(PLAY.open[x.g])}</div><div class="stx"><h3>${x.t}</h3><p class="w">${x.w}</p>${x.p.map(p=>`<p>${p}</p>`).join('')}<p class="end">${x.e}</p></div>`};
$('#me').value=me;$('#me').addEventListener('input',e=>{me=e.target.value;store.set('encore-name',me);scene();screen()});

/* 상태창 */
const DIAL=[['f','인지도','그룹 전체의 이름값입니다. 높을수록 큰 무대와 큰 광고가 들어옵니다.'],['b','결속','멤버들과의 호흡입니다. 무대의 완성도와 비밀이 열리는 때를 정합니다.'],['r','평판','당신 한 사람을 향한 여론입니다. 같은 유명세라도 평판에 따라 다른 전화가 걸려 옵니다.']];
$('#dials').innerHTML=DIAL.map(([k,n,d])=>`<div class="dial"><label for="d-${k}">${n} <output data-o="${k}"></output></label><input type="range" id="d-${k}" data-k="${k}" min="0" max="100"><p>${d}</p><p class="say" data-say="${k}"></p></div>`).join('');
const live=()=>{const s=STAGE[now.g];$('#live').innerHTML=fill(PLAY.stage[now.g],[s.d,s.t,s.p,now.f,now.r,now.b,s.c.map(n=>`<span class="p-c">${face(n)}${n}</span>`).join(''),...s.j,...s.k]);s.say.forEach((t,i)=>$(`[data-say=${'fbr'[i]}]`).textContent=t)};

/* 섭외 */
const map=$('#map'),QC={hh:'#e0a117',hl:'#e0427a',lh:'#17976b',ll:'#5269c9'};let lastQ='';
const cast=()=>{const{f,r}=now,q=(f>=50?'h':'l')+(r>=50?'h':'l');$('#dot').style.cssText=`left:${5+r*.9}%;top:${95-f*.9}%`;map.dataset.q=q;if(q===lastQ)return;lastQ=q;const o=OFFERS[q];
 $('#phone').style.setProperty('--c',QC[q]);$('#phone').innerHTML=`<h3>${o.t}</h3><p>${o.d}</p><ul>${o.o.map(x=>`<li>${x}</li>`).join('')}</ul>`};
const drag=e=>{const b=map.getBoundingClientRect(),c=v=>Math.round(Math.max(0,Math.min(100,v)));now.r=c(((e.clientX-b.left)/b.width*100-5)/.9);now.f=c((95-(e.clientY-b.top)/b.height*100)/.9);paint()};
map.addEventListener('pointerdown',e=>{map.setPointerCapture(e.pointerId);drag(e)});map.addEventListener('pointermove',e=>{if(map.hasPointerCapture(e.pointerId))drag(e)});

/* 무대 판정: QR '무대 판정'과 같은 계산 */
const GR=[['대성공',85],['성공',55],['무난',35],['실수',18],['사고',-1]],grade=n=>GR.find(g=>n>=g[1])[0];
const EV={eclipse:'음악방송 컴백 무대',halfmoon:'여름 페스티벌 무대',dandelion:'망원시장 삼일절 잔치'};
const RES={대성공:[5,4,3,'마지막 음이 끝나고 한 박자 늦게 함성이 터졌습니다.'],성공:[3,3,2,'연습한 만큼 보여 줬고, 객석이 그걸 알아봤습니다.'],무난:[1,0,1,'큰 실수도, 기억에 남는 순간도 없었습니다.'],실수:[0,-3,1,'대형이 한 번 무너졌고, 옆 사람이 자리를 메웠습니다.'],사고:[-2,-6,-1,'음악이 멈췄습니다. 그다음 장면은 대기실에서 이어집니다.']};
const PREP=[['철저히 준비했다',30],['할 만큼 했다',15],['거의 준비하지 못했다',0]];
$('#prep').insertAdjacentHTML('beforeend',PREP.map(([t,v])=>`<label><input type="radio" name="prep" id="prep-${v}" value="${v}"${v===prep?' checked':''}><span>${t}</span></label>`).join(''));
const odds=()=>{const n={};for(let d=0;d<50;d++){const g=grade(prep+Math.round(now.b/4)+d);n[g]=(n[g]||0)+2}
 $('#odds').innerHTML=GR.map(([g],i)=>`<div class="g${i}${n[g]?'':' no'}"><span>${g}</span><i style="--v:${n[g]||0}%"></i><b>${n[g]||0}%</b></div>`).join('')};
const sg=v=>[v>0?'+':v<0?'-':'',Math.abs(v)];
const stand=()=>{$('#jr').innerHTML=`<p class="wait">${EV[now.g]}<small>아직 막이 오르지 않았습니다</small></p>`};
$('#prep').addEventListener('change',e=>{prep=+e.target.value;odds()});
$('#go').addEventListener('click',()=>{const d=Math.floor(Math.random()*50),b=Math.round(now.b/4),n=prep+b+d,g=grade(n),[x,y,z,t]=RES[g];
 $('#jr').innerHTML=fill(PLAY.result,[EV[now.g],g,...sg(x),...sg(y),...sg(z),t,NAME[now.g]])+`<p class="sum">준비 ${prep} + 결속 ${b} + 주사위 ${d} = <b>${n}점</b></p><p class="fine">수치 변화는 예시입니다.</p>`});

/* 휴대폰 */
const APP=[['talk','단톡방','<path d="M3 5h12v8H8l-4 3.500V13H3ZM18 9h3v8h-1v3l-4-3h-5"/>'],['msg','메시지','<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.500 7 8.500 6 8.500-6"/>'],['feed','여론','<path d="M4 20V11M10 20V5M16 20v-7M21 20H3M21.500 20V8"/>']];
const screen=()=>{$('#apps').innerHTML=APP.map(([k,n,i])=>`<button type="button" role="tab" aria-selected="${k===app}" aria-controls="screen" data-app="${k}"><svg viewBox="0 0 24 24" aria-hidden="true">${i}</svg>${n}</button>`).join('');
 const p=PHONE[now.g][app],u=NAME[now.g];$('#screen').innerHTML=app==='feed'?fill(PLAY.feed,[p[0],p[1],p[2],p[3].map(([t,b,r])=>`<span class="p-po">${t}</span><span class="p-by">${b}</span>${r.map(x=>`<span class="p-re">${x}</span>`).join('')}`).join(''),u]):fill(PLAY.talk,[p[0],p[1],p[2].map(([n,t])=>n==='나'?`<span class="p-r p-me"><em>${t}</em></span>`:`<span class="p-r">${face(n)}<b>${n}</b><em>${t}</em></span>`).join(''),u])};
$('#signs').innerHTML=SIGNS.map(([t,d],i)=>`<button type="button" data-sign="${i}"><code>${t}</code><span>${d}</span></button>`).join('');

/* 한꺼번에 그리기 */
const TELL=b=>{const[x,y]=SECRETS.find(s=>s.g===now.g).b;return b>=y?'이 정도면 비밀을 털어놓을 수 있습니다.':b>=x?'비밀을 한 조각씩 흘리기 시작합니다.':`비밀은 아직 잠겨 있습니다. ${x}부터 한 조각씩 흘립니다.`};
const paint=()=>{$$('[data-k]').forEach(i=>{i.value=now[i.dataset.k];i.style.setProperty('--p',i.value+'%')});$$('[data-o]').forEach(o=>o.textContent=now[o.dataset.o]);
 const w=$('#live>div');w.style.cssText=`--f:${now.f};--r:${now.r};--b:${now.b}`;const t=(q,v)=>$$(q,w).forEach(b=>b.textContent=v);t('.p-nf b',now.f);t('.p-nb b',now.b);t('.p-rep b',now.r);$$('.p-mini b',w).forEach((b,i)=>b.textContent=[now.f,now.r,now.b][i]);
 $('[data-say=b]').textContent=STAGE[now.g].say[1]+' '+TELL(now.b);cast();odds()};
$$('[data-tabs]').forEach(t=>t.innerHTML=GROUPS.map(g=>`<button type="button" data-now="${g.id}">${g.n}</button>`).join(''));
const team=g=>{const s=GROUPS.find(x=>x.id===g).stat;Object.assign(now,{g,f:s[0],r:s[1],b:s[2]});$('#sys').dataset.g=g;$$('[data-now]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.now===g));live();paint();stand();screen()};
document.addEventListener('input',e=>{const k=e.target.dataset?.k;if(k){now[k]=+e.target.value;paint()}});

/* 복사 */
const copy=async t=>{try{await navigator.clipboard.writeText(t);return true}catch(e){}const a=document.createElement('textarea');a.value=t;a.readOnly=true;a.style.cssText='position:fixed;top:0;opacity:0';document.body.append(a);a.select();let ok=false;try{ok=document.execCommand('copy')}catch(e){}a.remove();return ok};
let tm;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tm);tm=setTimeout(()=>t.classList.remove('on'),1700)}
const pick=(n,go)=>{const m=BY[n];sel[m.g]=GROUPS.find(g=>g.id===m.g).m.findIndex(x=>x.n===n);sheet(m.g);if(go)$('#s-'+m.g).scrollIntoView({block:'start'})};

document.addEventListener('click',async e=>{const c=s=>e.target.closest(s);let b;
 if(b=c('[data-m]')){const[g,i]=b.dataset.m.split('.');sel[g]=+i;sheet(g);return}
 if(b=c('[data-go]')){e.preventDefault();pick(b.dataset.go,true);return}
 if(b=c('[data-veil]')){peek.add(b.dataset.veil);const box=b.parentElement,id=b.dataset.veil;if(id.startsWith('tie'))links();else if(id.startsWith('press'))press();else if(id.startsWith('cal'))cal();else sheet(BY[Object.keys(BY).find(n=>BY[n].f===id)].g);return}
 if(c('[data-lock]')){set(false);enc.scrollIntoView();return}
 if(b=c('[data-now]')){team(b.dataset.now);return}
 if(b=c('[data-scn]')){scn=+b.dataset.scn;scene();$$('[data-scn]')[scn].focus();return}
 if(b=c('[data-app]')){app=b.dataset.app;screen();$(`[data-app=${app}]`).focus();return}
 if(b=c('[data-sign]')){toast(await copy(SIGNS[b.dataset.sign][0])?'복사했습니다':'복사가 막혀 있습니다. 브라우저 설정을 확인해 주세요');return}
 let t,l;if(b=c('[data-tag]')){const[n,k]=b.dataset.tag.split('.'),T=TAGS[n];t=T[0]+(k==='o'?', '+T[1]:k==='s'?', '+FITS[BY[n].g].stage[T[2]]:'');l=n+' '+b.textContent}
 else if(b=c('[data-fit]')){const[g,k,s]=b.dataset.fit.split('.');t=FITS[g][k][s];l=FITS[g][k].t+' '+(s==='m'?'남':'여')}
 if(t){if(await copy(t)){toast(l+' 태그를 복사했습니다');b.classList.add('ok');setTimeout(()=>b.classList.remove('ok'),1200)}else toast('복사가 막혀 있습니다. 브라우저 설정을 확인해 주세요')}});
document.addEventListener('keydown',e=>{const b=e.target.closest?.('[data-m]');if(!b||!/^Arrow(Left|Right)$/.test(e.key))return;e.preventDefault();const[g]=b.dataset.m.split('.'),n=GROUPS.find(x=>x.id===g).m.length;sel[g]=(sel[g]+(e.key==='ArrowRight'?1:n-1))%n;sheet(g);$$(`#${g} [role=tab]`)[sel[g]].focus()});

/* 메뉴 위치 표시 */
const nav=$$('.links a'),io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting)nav.forEach(a=>{const on=a.hash==='#'+x.target.id;a.classList.toggle('on',on);if(on){const p=a.parentElement;p.scrollTo({left:a.offsetLeft-p.clientWidth/2+a.offsetWidth/2,behavior:'smooth'})}})}),{rootMargin:'-45% 0px -50%'});
nav.forEach(a=>io.observe($(a.hash)));
scene();team('eclipse');all();
if(location.hash.length>1){const t=document.getElementById(location.hash.slice(1));t&&requestAnimationFrame(()=>t.scrollIntoView())}
}
