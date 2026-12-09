/* ============ MINI-JEUX ============ */
const prog=sh=>(d,n)=>{const lp=$('.lp',sh.stage);if(lp)lp.textContent=`Chargement… ${d}/${n} artistes`};
const loadImg1=url=>new Promise(res=>{if(!url)return res(null);const i=new Image();const t=setTimeout(()=>res(null),7000);i.onload=()=>{clearTimeout(t);res(i)};i.onerror=()=>{clearTimeout(t);res(null)};i.src=url});
const IMGS=new Map();
const loadImg=url=>{if(!url)return Promise.resolve(null);if(IMGS.has(url))return IMGS.get(url);
  const p=(async()=>{for(const u of [url,url.replace('/600x600bb.','/300x300bb.'),url.replace(/\/\d+x\d+bb\./,'/100x100bb.')]){const i=await loadImg1(u);if(i)return i}return null})();IMGS.set(url,p);return p};
const ptsOf=(ok,rem)=>ok?Math.round(50+50*rem):0;
const reveal=(img,title,sub)=>`<div class="reveal">${img?`<img src="${esc(img)}" alt="">`:''}<div><b>${esc(title)}</b><span>${esc(sub)}</span></div></div>`;
const fb=(pts,okTxt,koTxt)=>`<div class="feedback ${pts?'ok':'ko'}">${pts?(okTxt||say('ok'))+' +'+pts:(koTxt||say('ko'))}</div>`;
const line=(img,title,sub,pts)=>({img,html:`<b>${esc(title)}</b>${sub?`<br><small style="color:var(--mute)">${esc(sub)}</small>`:''}`,k:pts?'+'+pts:'raté',ok:pts>0});
const cleanNames=()=>ALL_ARTISTS.map(a=>a.n).filter(n=>!/\d/.test(n)&&!/[\/.]/.test(n));
const lettersOf=s=>s.toUpperCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
function clickWait(root,sel){return new Promise(res=>{root.addEventListener('click',function h(e){const b=e.target.closest(sel);if(!b||b.disabled)return;root.removeEventListener('click',h);res(b)})})}

const lyricLines=txt=>txt.split('\n').map(l=>l.trim()).filter(l=>l&&!/^[\[(].*[\])]$/.test(l)).filter(l=>{const w=l.split(/\s+/).length;return w>=4&&w<=16});
/* leurres crédibles : même structure (premier mot de même nature), longueur proche, et qui riment
   avec la bonne fin ; parfois la bonne fin avec seulement le dernier mot remplacé par un mot du morceau */
const LY_FUNC=new Set('le la les l un une des de du d au aux a à en dans sur sous pour par avec sans chez vers que qu qui quoi dont où ou et mais donc car ni je j tu il elle on nous vous ils elles me m te t se s moi toi lui eux mon ma mes ton ta tes son sa ses notre nos votre vos leur leurs ce c cet cette ces ça y ne n pas plus tout tous toute toutes comme si quand the a an my your i you we they it to of in on and'.split(' '));
const lyKey=w=>{w=norm(w).replace(/[^a-z]/g,'');w=w.replace(/(e?s|x)$/,'');if(w.length>3)w=w.replace(/e$/,'');
  return w.replace(/(r)[dt]$/,'$1').replace(/rr$/,'r').replace(/eau|au/g,'o').replace(/ai|ei/g,'e').replace(/(er|ez|et)$/,'e').replace(/[td]$/,'')};
const lyLast=x=>lyKey(norm(x).split(' ').pop()||'');
const lySuf=(a,b)=>{let n=0;while(n<a.length&&n<b.length&&a[a.length-1-n]===b[b.length-1-n])n++;return n};
const lyKind=w=>{w=norm(w).split(' ')[0]||'';return LY_FUNC.has(w)?w:'*'};
function lyricDecoys(end,L,i,k){
  const ce=norm(end),cl=lyLast(end),ck=lyKind(end),len=end.length,cands=new Map();
  const add=(txt,sc)=>{const n=norm(txt);if(!n||n===ce||!/[a-z]/.test(n))return;if(!cands.has(n)||cands.get(n).sc<sc)cands.set(n,{txt,sc})};
  /* fins d'autres lignes du morceau */
  L.forEach((l,j)=>{if(j===i)return;const w=l.split(/\s+/);if(w.length<k+1)return;const e=w.slice(-k).join(' ');
    add(e,3*Math.min(3,lySuf(lyLast(e),cl))+(lyKind(e)===ck?4:0)+Math.max(0,2-Math.abs(e.length-len)/6)+Math.random()*1.5)});
  /* la bonne fin, dernier mot remplacé par un mot du morceau qui rime */
  const words=[...new Set(L.join(' ').split(/\s+/).map(x=>x.replace(/[^\p{L}\p{N}'’-]/gu,'')).filter(x=>x.length>=3))];
  const ew=end.split(/\s+/),lastRaw=ew[ew.length-1];
  for(const w of words){if(/['’]/.test(w))continue;const n=lyKey(w);if(n===cl||ew.some(x=>lyKey(x)===n))continue;const r=lySuf(n,cl);if(r<2||Math.abs(w.length-lastRaw.length)>4)continue;
    add([...ew.slice(0,-1),w].join(' '),3*Math.min(3,r)+3+Math.random()*1.5)}
  const all=[...cands.values()].sort((a,b)=>b.sc-a.sc);const out=[];let swaps=0;
  for(const c of all){if(out.length===3)break;const sw=norm(c.txt).split(' ').slice(0,-1).join(' ')===ce.split(' ').slice(0,-1).join(' ');
    if(sw&&swaps>=2)continue;if(sw)swaps++;out.push(c.txt)}
  return out.length===3?out:null}
function lyricQuestion(txt){const L=lyricLines(txt);if(L.length<8)return null;
  const cnt={};L.forEach(l=>{const k=norm(l);cnt[k]=(cnt[k]||0)+1});
  const ok=L.map((l,i)=>i).filter(i=>i>0&&L[i].split(/\s+/).length>=5);
  for(const i of shuffle(ok)){const words=L[i].split(/\s+/);const k=words.length>=9?3:2;const end=words.slice(-k).join(' ');const head=words.slice(0,-k).join(' ');
    const wrong=lyricDecoys(end,L,i,k);if(wrong)return{prev:L[i-1],head,end,wrong,chorus:cnt[norm(L[i])]>=2}}
  return null}

/* sélecteur : artistes puis albums (facultatif), avec suggestions */
function artistPicker(root,gid){
  const raw=store.get('pick:'+gid,{mode:'rand',sel:[],albums:[]});
  const st={mode:raw.mode||'rand',sel:(raw.sel||[]).map(x=>typeof x==='string'?x:x.n),albums:raw.albums||[]};
  const box=el(`<div class="pick"><div class="opts-row" id="pm"><button class="seg" data-p="rand">Aléatoire</button><button class="seg" data-p="choix">Choisir artistes et albums</button></div>
    <div class="pick-box">
      <p class="pick-step"><b>1</b>Artiste</p><div class="pick-chips" id="ca"></div>
      <div class="ac"><input type="text" id="ia" autocomplete="off" spellcheck="false" placeholder="Tape un nom : Lomepal, Booba, Céline Dion…" aria-label="Chercher un artiste"><ul class="sugg"></ul></div>
      <div id="alb" hidden><p class="pick-step"><b>2</b>Album <span>facultatif · sans album, toute la discographie compte</span></p><div class="pick-chips" id="cb"></div>
      <div class="ac"><input type="text" id="ib" autocomplete="off" spellcheck="false" placeholder="Tape un titre d’album…" aria-label="Chercher un album"><ul class="sugg"></ul></div></div>
      <p class="pick-hint">Entrée valide aussi un nom d’artiste qui n’est pas dans la liste.</p></div></div>`);
  root.replaceWith(box);
  const pb=$('.pick-box',box),ca=$('#ca',box),cb=$('#cb',box),ia=$('#ia',box),ib=$('#ib',box),ua=$('.sugg',ia.parentNode),ubl=$('.sugg',ib.parentNode),albBox=$('#alb',box);
  const save=()=>store.set('pick:'+gid,st);
  const hl=(n,q)=>{const i=norm(n).indexOf(q);if(!q||i<0||norm(n).length!==n.length)return esc(n);return esc(n.slice(0,i))+'<mark>'+esc(n.slice(i,i+q.length))+'</mark>'+esc(n.slice(i+q.length))};
  const paint=()=>{$$('#pm .seg',box).forEach(b=>b.classList.toggle('on',b.dataset.p===st.mode));pb.hidden=st.mode!=='choix';
    ca.innerHTML=st.sel.map((n,i)=>`<span class="pchip">${esc(n)}<button data-ra="${i}" aria-label="Retirer ${esc(n)}">×</button></span>`).join('');
    st.albums=st.albums.filter(a=>st.sel.some(n=>norm(n)===norm(a.artist)));
    cb.innerHTML=st.albums.map((a,i)=>`<span class="pchip alb">${a.art?`<img src="${esc(a.art)}" alt="">`:''}${esc(a.name)}<small>${esc(a.artist)}</small><button data-rb="${i}" aria-label="Retirer ${esc(a.name)}">×</button></span>`).join('');
    albBox.hidden=!st.sel.length};
  /* suggestions génériques */
  function auto(inp,ul,source,onPick,fallback){let items=[],act=-1;
    const show=async()=>{const q=norm(inp.value);const list=await source(q);if(norm(inp.value)!==q)return;items=list.slice(0,8);act=items.length?0:-1;
      ul.innerHTML=items.length?items.map((it,i)=>`<li data-i="${i}" class="${i===act?'on':''}">${it.img?`<img src="${esc(it.img)}" alt="">`:''}<span>${hl(it.label,q)}</span><small>${esc(it.sub||'')}</small></li>`).join(''):(q&&fallback?`<li class="none">${fallback(inp.value.trim())}</li>`:'');
      ul.classList.add('open')};
    const close=()=>ul.classList.remove('open');
    const pickI=i=>{onPick(items[i]);inp.value='';close()};
    inp.addEventListener('input',show);inp.addEventListener('click',show);inp.addEventListener('blur',()=>setTimeout(close,140));
    ul.addEventListener('mousedown',e=>{const li=e.target.closest('li[data-i]');if(li){e.preventDefault();pickI(+li.dataset.i)}});
    inp.addEventListener('keydown',e=>{if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(!items.length)return;act=(act+(e.key==='ArrowDown'?1:-1)+items.length)%items.length;$$('li[data-i]',ul).forEach((l,i)=>l.classList.toggle('on',i===act))}
      else if(e.key==='Enter'){e.preventDefault();if(act>=0&&items[act]&&ul.classList.contains('open'))pickI(act);else if(fallback&&inp.value.trim()){onPick({label:inp.value.trim(),raw:true});inp.value='';close()}}
      else if(e.key==='Escape')close()})}
  const rank=(k,q)=>k.startsWith(q)?0:k.split(' ').some(w=>w.startsWith(q))?1:k.includes(q)?2:9;
  auto(ia,ua,async q=>{const pool=ALL_ARTISTS.filter(a=>!st.sel.includes(a.n));
      return (q?pool.map(a=>({a,s:rank(norm(a.n),q)})).filter(x=>x.s<9).sort((x,y)=>x.s-y.s||x.a.n.localeCompare(y.a.n)).map(x=>x.a):shuffle(pool)).map(a=>({label:a.n,sub:a.v?'variété':a.rk?'rock':a.ch?'chanson':'rap'}))},
    it=>{const n=it.label;if(!st.sel.some(x=>norm(x)===norm(n))){st.sel.push(n);save();paint();API.albumsList(n).catch(()=>{})}},v=>`Entrée pour ajouter « ${esc(v)} »`);
  auto(ib,ubl,async q=>{const lists=await Promise.all(st.sel.map(n=>API.albumsList(n).then(l=>l.map(a=>({...a,artist:n}))).catch(()=>[])));
      const all=lists.flat().filter(a=>!st.albums.some(x=>x.id===a.id));
      return (q?all.map(a=>({a,s:rank(norm(a.name),q)})).filter(x=>x.s<9).sort((x,y)=>x.s-y.s||(y.a.y||0)-(x.a.y||0)).map(x=>x.a):all.sort((x,y)=>(y.y||0)-(x.y||0)))
        .map(a=>({label:a.name,sub:`${a.artist}${a.y?' · '+a.y:''}${a.tc?' · '+a.tc+' titres':''}`,img:a.art&&a.art.replace('600x600bb','100x100bb'),a}))},
    it=>{if(!it.a)return;st.albums.push({id:it.a.id,name:it.a.name,artist:it.a.artist,art:it.a.art&&it.a.art.replace('600x600bb','100x100bb')});save();paint()});
  ib.addEventListener('focus',()=>{if(!ib.value)ib.dispatchEvent(new Event('click'))});
  box.addEventListener('click',e=>{const m=e.target.closest('[data-p]');if(m){st.mode=m.dataset.p;save();paint();if(st.mode==='choix')ia.focus()}
    const r=e.target.closest('[data-ra]');if(r){st.sel.splice(+r.dataset.ra,1);save();paint()}
    const rb=e.target.closest('[data-rb]');if(rb){st.albums.splice(+rb.dataset.rb,1);save();paint()}});
  ia.addEventListener('keydown',e=>{if(e.key==='Backspace'&&!ia.value&&st.sel.length){st.sel.pop();save();paint()}});
  paint();
  return{get(){return st.mode==='choix'&&st.sel.length?{artists:[...st.sel],albums:st.albums.map(a=>({...a}))}:null},
    invalid(){return st.mode==='choix'&&!st.sel.length},focus(){ia.focus();ia.classList.remove('shake');void ia.offsetWidth;ia.classList.add('shake')}}}

/* sons des artistes choisis ; pour un artiste avec albums choisis, uniquement les titres de ces albums (tracklist complète) */
async function poolFor(ctx,sh){const al=ctx.albums||[];const restricted=new Set(al.map(a=>norm(a.artist)));
  const free=ctx.artists.filter(a=>!restricted.has(norm(a)));const out=free.length?await API.pool(free,prog(sh)):[];
  for(const a of al){try{const tr=await API.album(a.id);out.push(...tr.filter(t=>t.p&&t.art).map(t=>({...t,q:a.artist,al:a.name})))}catch{}}
  return out}

/* données selon le choix : artistes choisis (questions) + albums d'autres artistes (fausses réponses) */
async function albumsFor(n,ctx,sh,need=Math.min(n,10)){
  if(!ctx.artists){const al=await API.albumPool(n,prog(sh));al.forEach(a=>a.main=true);return al}
  const sel=ctx.albums&&ctx.albums.length;const same=(a,b)=>norm(a.name)===norm(b.name);
  let main=shuffle(API.albumsOf(await poolFor(ctx,sh),sel?1:5));
  /* albums choisis : on complète avec les autres albums des mêmes artistes */
  if(sel&&main.length<need){let tr2=[];try{tr2=await poolFor({...ctx,albums:[]},sh)}catch{}
    for(const a of shuffle(API.albumsOf(tr2,5)))if(!main.some(m=>same(m,a)))main.push(a)}
  main.forEach(a=>a.main=true);if(main.length>=Math.max(8,need))return main;
  /* pas assez : albums d'autres artistes, pour finir la partie et pour les fausses réponses */
  const extra=(await API.albumPool(Math.max(8,need),prog(sh)).catch(()=>[])).filter(x=>!main.some(m=>same(m,x)));
  if(main.length<need){const add=extra.splice(0,need-main.length);add.forEach(a=>a.main=true);main=[...main,...add]}
  if(!main.length)throw new Error('empty');return [...main,...extra]}
const mains=al=>al.filter(a=>a.main);
async function tracksFor(n,ctx,sh,needYear=false){
  if(!ctx.artists)return API.trackPool(n,{needYear,onProg:prog(sh)});
  const tr=(await poolFor(ctx,sh)).filter(s=>s.p&&(!needYear||s.y));if(tr.length<4)throw new Error('empty');return shuffle(tr)}

const GAMES=[
/* ---- 1. Classe sans savoir la suite ---- */
{id:'top10',pick:true,title:'Classe sans savoir la suite',icon:'top10',col:'#ffb000',rounds:10,
 desc:'Dix éléments arrivent un par un. Range-les dans ton top 10 sans connaître le suivant.',
 long:'Dix artistes, albums ou sons tombent un par un. Chaque choix est définitif : place-le dans ton top sans savoir ce qui arrive ensuite.',
 options:{def:'artistes',choices:[['artistes','Artistes'],['albums','Albums'],['sons','Sons']]},
 async run(sh,ctx){const {opt,tok,replay}=ctx;
  sh.stage.innerHTML=loader('Préparation du top…');let items;
  if(opt==='albums')items=(await albumsFor(10,ctx,sh)).map(a=>({label:a.name,sub:a.artist,img:a.art}));
  else if(opt==='sons')items=(await tracksFor(10,ctx,sh)).map(s=>({label:s.t,sub:s.q||s.a,img:s.art,p:s.p}));
  else{items=(ctx.artists&&ctx.artists.length>=3?shuffle(ctx.artists):shuffle(ARTISTS.map(a=>a.n))).slice(0,10).map(n=>({label:n}));let d=0;await Promise.all(items.map(async it=>{it.img=await API.artistCover(it.label).catch(()=>null);const lp=$('.lp',sh.stage);if(lp)lp.textContent=`Pochettes… ${++d}/${items.length}`}))}
  if(!isLive(tok))return;items=items.slice(0,10);if(items.length<3)throw new Error('empty');
  const N=items.length,ranks=Array(N).fill(null);
  sh.stage.innerHTML=`<div class="top10"><div class="cur"></div><div class="ranks">${ranks.map((_,i)=>`<button class="rank" data-r="${i}"><b>${i+1}</b><span class="t" style="color:var(--mute)">Place libre</span></button>`).join('')}</div></div>`;
  const cur=$('.cur',sh.stage),rk=$('.ranks',sh.stage);
  sh.setRounds(N);for(let i=0;i<N;i++){if(!isLive(tok))return;sh.round(i+1);const it=items[i];
    cur.innerHTML=(it.img?`<div class="q-visual" style="animation:pop .5s var(--spring) both"><img src="${esc(it.img)}" alt=""></div><div class="nm">${esc(it.label)}</div>`:`<div class="nm-card">${esc(it.label)}</div>`)
      +`<p class="q-sub">${it.sub?esc(it.sub)+' · ':''}${i+1}/${N} — où le places-tu ?</p>`;
    if(it.p)Player.play(it.p,5).catch(()=>{});
    const b=await clickWait(rk,'.rank');const r=+b.dataset.r;ranks[r]=it;b.disabled=true;b.classList.add('full');
    b.innerHTML=`<b>${r+1}</b>${it.img?`<img src="${esc(it.img)}" alt="">`:''}<span class="t">${esc(it.label)}${it.sub?`<small>${esc(it.sub)}</small>`:''}</span>`}
  Player.stop();sh.add(100);
  showResults(sh,{id:'top10',score:100,xp:60,replay,noBoard:true,lines:ranks.map((it,i)=>({img:it.img,html:`<b>${i+1}.</b> ${esc(it.label)}`,k:it.sub||''}))});
  const cp=el('<button class="btn paper">Copier mon top</button>');$('.results .cta',sh.stage).prepend(cp);
  cp.onclick=()=>navigator.clipboard.writeText('Mon top 10 :\n'+ranks.map((it,i)=>`${i+1}. ${it.label}${it.sub?' — '+it.sub:''}`).join('\n')).then(()=>toast('Top copié'),()=>toast('Copie impossible'))}},

/* ---- 2. Pochette pixel ---- */
{id:'pixel',pick:true,title:'Pochette pixel',icon:'pixel',col:'#4dd2ff',rounds:10,
 desc:'Une pochette pixelisée se précise seconde après seconde. Trouve l’album avant les autres.',
 long:'La pochette commence en gros pixels et devient nette en 20 secondes. Plus tu trouves l’album tôt, plus tu marques.',
 async run(sh,ctx){const {tok,replay}=ctx;
  sh.stage.innerHTML=loader();const al=await albumsFor(16,ctx,sh,12);if(!isLive(tok))return;const lines=[];let r=0;
  const M=mains(al);sh.setRounds(Math.min(10,M.length));M.slice(0,3).forEach(x=>loadImg(x.art));
  for(const [ix,a] of M.entries()){if(r>=10||!isLive(tok))break;const img=await loadImg(a.art);if(!img)continue;r++;sh.round(r);if(M[ix+1])loadImg(M[ix+1].art);if(M[ix+2])loadImg(M[ix+2].art);
    sh.stage.innerHTML=`<div class="q"><div class="q-visual"><canvas width="480" height="480"></canvas></div><div><div class="q-title">Quel est cet album ?</div><p class="q-sub">La pochette se dévoile petit à petit.</p><div class="box"></div><div class="rv"></div></div></div>`;
    const cv=$('canvas',sh.stage),ctx=cv.getContext('2d'),sm=document.createElement('canvas'),sx=sm.getContext('2d');let last=0,on=true,raf=0;const t0=performance.now();
    const draw=n=>{sm.width=sm.height=n;sx.drawImage(img,0,0,n,n);ctx.imageSmoothingEnabled=false;ctx.drawImage(sm,0,0,n,n,0,0,480,480)};
    const loop=t=>{if(!on)return;const k=Math.min(1,(t-t0)/20000);const n=Math.round(4*Math.pow(22,k));if(n!==last){last=n;draw(n)}if(k<1)raf=requestAnimationFrame(loop)};raf=requestAnimationFrame(loop);onCleanup(()=>{on=false;cancelAnimationFrame(raf)});
    const res=await askChoices(sh,$('.box',sh.stage),makeOpts(a,al,x=>x.name,x=>x.artist),20);on=false;cancelAnimationFrame(raf);
    ctx.imageSmoothingEnabled=true;ctx.drawImage(img,0,0,480,480);const pts=ptsOf(res.ok,res.rem);sh.add(pts);
    const rv=$('.rv',sh.stage);rv.innerHTML=fb(pts)+reveal(null,a.name,a.artist+(a.y?' · '+a.y:''));lines.push(line(a.art,a.name,a.artist,pts));await nextBtn(rv)}
  if(isLive(tok))showResults(sh,{id:'pixel',score:sh.score,max:r*100,lines,replay})}},

/* ---- 3. Cover mix ---- */
{id:'mix',pick:true,title:'Cover Mix',icon:'mix',col:'#ff3d7f',rounds:8,
 desc:'Deux pochettes fondues en une seule image. Retrouve les deux albums.',
 long:'Deux pochettes sont superposées en transparence. Sélectionne les deux albums qui se cachent dedans parmi six propositions.',
 async run(sh,ctx){const {tok,replay}=ctx;
  sh.stage.innerHTML=loader();const all=await albumsFor(18,ctx,sh,16);if(!isLive(tok))return;const al=mains(all);if(al.length<2)throw new Error('empty');const R=Math.min(8,Math.floor(al.length/2));sh.setRounds(R);const lines=[];
  /* pochettes préchargées : la manche ne démarre qu'une fois les deux images prêtes, la suivante charge pendant ce temps */
  const pre=k=>k<R?Promise.all([loadImg(al[2*k].art),loadImg(al[2*k+1].art)]):null;pre(0);pre(1);
  for(let i=0;i<R;i++){if(!isLive(tok))return;const A=al[2*i],B=al[2*i+1];
    const [ia,ib]=await pre(i);if(!isLive(tok))return;pre(i+1);pre(i+2);sh.round(i+1);
    const srcA=ia?ia.src:A.art,srcB=ib?ib.src:B.art;
    const others=shuffle(all.filter(x=>x!==A&&x!==B)).slice(0,4);const opts=shuffle([A,B,...others]);
    sh.stage.innerHTML=`<div class="q"><div class="q-visual mix"><img class="a" src="${esc(srcA)}" alt=""><img class="b" src="${esc(srcB)}" alt=""></div>
      <div><div class="q-title">Quels albums sont mélangés ?</div><p class="q-sub">Choisis-en deux.</p><div class="opts two">${opts.map((o,j)=>`<button class="opt" data-i="${j}" style="--d:${j*45}ms"><span>${esc(o.name)}<small>${esc(o.artist)}</small></span></button>`).join('')}</div><div class="rv"></div></div></div>`;
    const box=$('.opts',sh.stage);const picks=new Set();
    const rem=await new Promise(res=>{let done=false;const fin=()=>{if(done)return;done=true;res(sh.timer.stop())};
      box.onclick=e=>{const b=e.target.closest('.opt');if(!b||done)return;const j=+b.dataset.i;picks.has(j)?picks.delete(j):picks.add(j);b.classList.toggle('sel');if(picks.size===2)fin()};
      sh.timer.start(25,fin)});
    let good=0;$$('.opt',box).forEach((b,j)=>{b.disabled=true;b.classList.remove('sel');const isOk=opts[j]===A||opts[j]===B;if(isOk)b.classList.add('good');else if(picks.has(j))b.classList.add('bad');if(isOk&&picks.has(j))good++});
    $('.mix .b',sh.stage).style.cssText='animation:none;opacity:0;transition:opacity .8s';
    const pts=good*40+(good===2?Math.round(20*rem):0);sh.add(pts);const rv=$('.rv',sh.stage);
    rv.innerHTML=`<div class="feedback ${pts?'ok':'ko'}">${good===2?pick(['Les deux !','Doublé !','Carton plein']):good?pick(['Un sur deux','À moitié','Presque…']):say('ko')}${pts?' +'+pts:''}</div>`;
    lines.push({img:A.art,html:`<b>${esc(A.name)}</b> + <b>${esc(B.name)}</b>`,k:pts?'+'+pts:'raté',ok:pts>0});await nextBtn(rv)}
  if(isLive(tok))showResults(sh,{id:'mix',score:sh.score,max:R*100,lines,replay})}},

/* ---- 4. Vraie ou fausse ---- */
{id:'vraie',pick:true,title:'Vraie ou fausse ?',icon:'vraie',col:'#2fe39b',rounds:10,
 desc:'Deux pochettes, une seule est authentique. Repère la retouchée.',
 long:'Deux versions de la même pochette : l’une est la vraie, l’autre a une zone retouchée (détail effacé, recoloré, dupliqué, agrandi…). Il faut connaître la vraie : la zone retouchée rétrécit au fil des manches.',
 async run(sh,ctx){const {tok,replay}=ctx;
  sh.stage.innerHTML=loader();const al=mains(await albumsFor(12,ctx,sh,10));if(!isLive(tok))return;const R=Math.min(10,al.length);sh.setRounds(R);const lines=[];
  /* fausses pochettes : la vraie image, retouchée sur UNE zone (comme une variante de pochette).
     Tout est dessiné dans un canvas (l'image n'a pas besoin d'être lue, aucune contrainte CORS). */
  const S=600,rnd=(a,b)=>a+Math.random()*(b-a);
  const feather=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');draw(x);
    x.globalCompositeOperation='destination-in';const g=x.createRadialGradient(w/2,h/2,Math.min(w,h)*.28,w/2,h/2,Math.max(w,h)*.52);
    g.addColorStop(0,'#000');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,w,h);return c};
  const EDITS=[
    /* une zone change de couleur */
    {n:'une zone recolorée',go(x,img,z){const c=feather(z.w,z.h,y=>{y.drawImage(img,z.x,z.y,z.w,z.h,0,0,z.w,z.h);y.globalCompositeOperation='color';
      y.fillStyle=`hsl(${Math.round(rnd(0,360))} ${Math.round(rnd(55,85))}% 50%)`;y.globalAlpha=rnd(.55,.8);y.fillRect(0,0,z.w,z.h)});x.drawImage(c,z.x,z.y)}},
    /* un détail effacé : recouvert par un morceau voisin du décor */
    {n:'un détail effacé',go(x,img,z){const dx=(z.x>S/2?-1:1)*z.w*rnd(.9,1.2),dy=rnd(-.2,.2)*z.h;
      const c=feather(z.w,z.h,y=>y.drawImage(img,z.x+dx,z.y+dy,z.w,z.h,0,0,z.w,z.h));x.drawImage(c,z.x,z.y)}},
    /* un détail dupliqué ailleurs */
    {n:'un détail dupliqué',go(x,img,z){const tx=Math.min(S-z.w,Math.max(0,z.x+(z.x>S/2?-1:1)*z.w*rnd(1,1.6))),ty=Math.min(S-z.h,Math.max(0,z.y+rnd(-.3,.3)*z.h));
      const c=feather(z.w,z.h,y=>y.drawImage(img,z.x,z.y,z.w,z.h,0,0,z.w,z.h));x.drawImage(c,tx,ty);z.x=tx;z.y=ty}},
    /* un détail agrandi sur place */
    {n:'un détail agrandi',go(x,img,z){const k=rnd(1.18,1.32),sw=z.w/k,sh2=z.h/k;
      const c=feather(z.w,z.h,y=>y.drawImage(img,z.x+(z.w-sw)/2,z.y+(z.h-sh2)/2,sw,sh2,0,0,z.w,z.h));x.drawImage(c,z.x,z.y)}},
    /* une bande décalée */
    {n:'une bande décalée',go(x,img,z){const h=z.h*.45,y0=z.y+z.h*.3,off=(Math.random()<.5?-1:1)*rnd(.06,.11)*S;
      x.save();x.beginPath();x.rect(0,y0,S,h);x.clip();x.drawImage(img,0,0,img.naturalWidth,img.naturalHeight,off,0,S,S);x.drawImage(img,0,0,img.naturalWidth,img.naturalHeight,off-Math.sign(off)*S,0,S,S);x.restore();
      z.x=0;z.w=S;z.y=y0;z.h=h;z.band=1}},
    /* une moitié de la zone retournée */
    {n:'une zone retournée',go(x,img,z){const c=feather(z.w,z.h,y=>{y.translate(z.w,0);y.scale(-1,1);y.drawImage(img,z.x,z.y,z.w,z.h,0,0,z.w,z.h)});x.drawImage(c,z.x,z.y)}}];
  const makeFake=(img,r)=>{const sz=S*(r<3?rnd(.34,.46):r<6?rnd(.26,.36):rnd(.2,.28));
    const z={w:sz,h:sz,x:rnd(.04,.96)*(S-sz),y:rnd(.04,.96)*(S-sz)};const e=pick(EDITS);
    return{n:e.n,draw(cv){const x=cv.getContext('2d');x.drawImage(img,0,0,img.naturalWidth,img.naturalHeight,0,0,S,S);e.go(x,img,z)},z}};
  const pre=k=>k<R?loadImg(al[k].art):null;pre(0);pre(1);
  for(let i=0;i<R;i++){if(!isLive(tok))return;const a=al[i];const img=await pre(i);if(!isLive(tok))return;pre(i+2);
    if(!img||!img.naturalWidth)continue;sh.round(i+1);const fk=makeFake(img,i),realLeft=Math.random()<.5;
    const card=real=>`<button data-real="${real?1:0}" aria-label="Pochette ${real===realLeft?'gauche':'droite'}"><canvas width="${S}" height="${S}"></canvas></button>`;
    sh.stage.innerHTML=`<div class="center"><div class="q-title">Quelle est la vraie pochette ?</div><p class="q-sub">« ${esc(a.name)} » — ${esc(a.artist)}</p>
      <div class="vf">${realLeft?card(true)+card(false):card(false)+card(true)}</div><div class="rv" style="max-width:560px;margin:0 auto"></div></div>`;
    const vf=$('.vf',sh.stage);$$('button',vf).forEach(b=>{const cv=$('canvas',b);if(b.dataset.real==='1')cv.getContext('2d').drawImage(img,0,0,img.naturalWidth,img.naturalHeight,0,0,S,S);else fk.draw(cv)});
    const res=await new Promise(res=>{let done=false;const fin=b=>{if(done)return;done=true;res({b,rem:sh.timer.stop()})};vf.onclick=e=>{const b=e.target.closest('button');if(b)fin(b)};sh.timer.start(15,()=>fin(null))});
    const ok=res.b&&res.b.dataset.real==='1';$$('button',vf).forEach(b=>{b.disabled=true;const real=b.dataset.real==='1';b.classList.add(real?'good':(b===res.b?'bad':'x'));
      if(!real){const z=fk.z;b.insertAdjacentHTML('beforeend',`<span class="vf-zone${z.band?' band':''}" style="left:${z.x/S*100}%;top:${z.y/S*100}%;width:${z.w/S*100}%;height:${z.h/S*100}%"></span>`)}
      b.insertAdjacentHTML('beforeend',`<span class="lab">${real?'Vraie':'Fausse · '+esc(fk.n)}</span>`)});
    const pts=ptsOf(ok,res.rem);sh.add(pts);const rv=$('.rv',sh.stage);rv.innerHTML=fb(pts,pick(['L’œil !','Bien vu !','Rien ne t’échappe','Aucun piège pour toi']));lines.push(line(a.art,a.name,'Retouche : '+fk.n,pts));await nextBtn(rv)}
  if(isLive(tok))showResults(sh,{id:'vraie',score:sh.score,max:R*100,lines,replay})}},

/* ---- 5. Remets l'album dans l'ordre ---- */
{id:'ordre',pick:true,title:'Remets l’album dans l’ordre',icon:'ordre',col:'#7c5cff',rounds:3,
 desc:'Les titres d’un album sont mélangés. Retrouve l’ordre de la tracklist.',
 long:'Six titres d’un album, dans le désordre. Glisse-les (ou utilise les flèches) pour retrouver l’ordre de la tracklist. Tu peux écouter chaque extrait.',
 async run(sh,ctx){const {tok,replay}=ctx;
  sh.stage.innerHTML=loader();const al=mains(await albumsFor(10,ctx,sh,8));if(!isLive(tok))return;const lines=[];let r=0;
  for(const a of al){if(r>=3||!isLive(tok))break;let tr;try{tr=await API.album(a.id)}catch{continue}
    const seen=new Set();tr=tr.filter(t=>t.dn===1&&!seen.has(norm(t.t))&&seen.add(norm(t.t)));if(tr.length<6)continue;
    let pickd=tr.length<=7?tr:shuffle(tr.map((t,i)=>i)).slice(0,6).sort((x,y)=>x-y).map(i=>tr[i]);
    let disp=shuffle(pickd);while(disp.every((t,i)=>t===pickd[i]))disp=shuffle(pickd);
    if(!isLive(tok))return;r++;sh.round(r);
    sh.stage.innerHTML=`<div class="q"><div><div class="q-visual" style="max-width:380px"><img src="${esc(a.art)}" alt=""></div><div class="q-title" style="margin-top:16px">${esc(a.name)}</div><p class="q-sub">${esc(a.artist)}${a.y?' · '+a.y:''}</p></div>
      <div><div class="axis"><span>Début de l’album</span></div><div class="sort">${disp.map(t=>`<div class="sort-item" data-k="${pickd.indexOf(t)}"><span class="grip">${I.grip}</span><div class="t">${esc(t.t)}</div>
      ${t.p?`<button class="mini-btn" data-prev="${esc(t.p)}" aria-label="Écouter">${I.play}</button>`:''}<button class="mini-btn" data-mv="up" aria-label="Monter">${I.up}</button><button class="mini-btn" data-mv="down" aria-label="Descendre">${I.down}</button></div>`).join('')}</div>
      <div class="axis" style="margin-top:8px"><span>Fin de l’album</span></div><button class="btn" id="ok" style="margin-top:12px">Valider l’ordre</button><div class="rv"></div></div></div>`;
    const list=$('.sort',sh.stage);sortable(list);bindPreview(list);await clickWait(sh.stage,'#ok');Player.stop();$('#ok',sh.stage).remove();list.dataset.lock=1;
    let good=0;$$('.sort-item',list).forEach((it,i)=>{const k=+it.dataset.k;const ok=k===i;good+=ok;it.classList.add(ok?'good':'bad');$$('[data-mv]',it).forEach(b=>b.remove());
      it.insertAdjacentHTML('beforeend',`<span class="tag">Piste ${pickd[k].tn}</span>`)});
    const pts=Math.round(good*100/pickd.length);sh.add(pts);
    await sleep(1100);flipTo(list,(x,y)=>x.dataset.k-y.dataset.k);
    const rv=$('.rv',sh.stage);rv.innerHTML=`<div class="feedback ${pts?'ok':'ko'}">${good}/${pickd.length} bien placés · +${pts}</div>`;
    lines.push({img:a.art,html:`<b>${esc(a.name)}</b><br><small style="color:var(--mute)">${esc(a.artist)}</small>`,k:`${good}/${pickd.length}`,ok:good>pickd.length/2});await nextBtn(rv,6000)}
  if(!isLive(tok))return;if(!r)throw new Error('empty');showResults(sh,{id:'ordre',score:sh.score,max:r*100,lines,replay})}},

/* ---- 6. La Timeline ---- */
{id:'timeline',pick:true,title:'La Timeline',icon:'timeline',col:'#00b3ff',rounds:5,
 desc:'Quatre sons, quatre années. Range-les du plus ancien au plus récent.',
 long:'Quatre sons d’artistes différents. Classe-les du plus ancien au plus récent ; écoute les extraits si tu hésites.',
 async run(sh,ctx){const {tok,replay}=ctx;
  sh.stage.innerHTML=loader();let pool=await tracksFor(40,ctx,sh,true).catch(e=>{if(ctx.artists)return [];throw e});const oneArt=ctx.artists&&ctx.artists.length<4;if(!isLive(tok))return;
  if(ctx.artists&&new Set(pool.map(s=>s.y)).size<12){const more=await API.trackPool(40,{needYear:true,onProg:prog(sh)}).catch(()=>[]);pool=[...pool,...shuffle(more)]}if(pool.length<4)throw new Error('empty');const lines=[];let r=0;
  while(r<5&&pool.length>=4){const set=[],ys=new Set(),as=new Set();for(const s of pool){if(ys.has(s.y)||(!oneArt&&as.has(s.q)))continue;set.push(s);ys.add(s.y);as.add(s.q);if(set.length===4)break}
    if(set.length<4)break;pool=pool.filter(s=>!set.includes(s));r++;sh.round(r);
    const sorted=[...set].sort((x,y)=>x.y-y.y);let disp=shuffle(set);while(disp.every((t,i)=>t===sorted[i]))disp=shuffle(set);
    sh.stage.innerHTML=`<div style="max-width:720px;margin:0 auto"><div class="q-title center">Du plus ancien au plus récent</div><p class="q-sub center">Glisse les sons pour les ranger.</p>
      <div class="axis"><span>Plus ancien</span></div><div class="sort">${disp.map(s=>`<div class="sort-item" data-k="${sorted.indexOf(s)}"><span class="grip">${I.grip}</span><img src="${esc(s.art)}" alt=""><div class="t">${esc(s.t)}<small>${esc(s.q||s.a)}</small></div>
      <button class="mini-btn" data-prev="${esc(s.p)}" aria-label="Écouter">${I.play}</button><button class="mini-btn" data-mv="up" aria-label="Monter">${I.up}</button><button class="mini-btn" data-mv="down" aria-label="Descendre">${I.down}</button></div>`).join('')}</div>
      <div class="axis" style="margin-top:8px"><span>Plus récent</span></div><button class="btn" id="ok" style="margin-top:12px">Valider</button><div class="rv"></div></div>`;
    const list=$('.sort',sh.stage);sortable(list);bindPreview(list);await clickWait(sh.stage,'#ok');Player.stop();$('#ok',sh.stage).remove();list.dataset.lock=1;
    let good=0;$$('.sort-item',list).forEach((it,i)=>{const k=+it.dataset.k,ok=k===i;good+=ok;it.classList.add(ok?'good':'bad');$$('[data-mv]',it).forEach(b=>b.remove());it.insertAdjacentHTML('beforeend',`<span class="tag">${sorted[k].y}</span>`)});
    const pts=good*25;sh.add(pts);await sleep(900);flipTo(list,(x,y)=>x.dataset.k-y.dataset.k);
    const rv=$('.rv',sh.stage);rv.innerHTML=`<div class="feedback ${pts?'ok':'ko'}">${good}/4 bien placés · +${pts}</div>`;
    lines.push({img:sorted[0].art,html:sorted.map(s=>`${s.y} · ${esc(s.t)}`).join('<br>'),k:`${good}/4`,ok:good>2});await nextBtn(rv,5000)}
  if(!isLive(tok))return;if(!r)throw new Error('empty');showResults(sh,{id:'timeline',score:sh.score,max:r*100,lines,replay})}},

/* ---- 7. Lettres dans le désordre ---- */
{id:'lettres',pick:true,title:'Lettres en vrac',icon:'lettres',col:'#c6f432',rounds:10,
 desc:'Les lettres d’un nom d’artiste sont mélangées. Remets-les dans l’ordre.',
 long:'Un nom d’artiste (rap, variété, rock ou chanson), lettres mélangées. Clique les lettres ou tape au clavier. 30 secondes par nom ; chaque indice révèle une lettre et coûte du temps, d’autant plus que le nom est court.',
 async run(sh,ctx){const {tok,replay}=ctx;
  let names=(ctx.artists&&ctx.artists.length?shuffle(ctx.artists.filter(n=>/[a-z]/i.test(n))):shuffle(cleanNames())).slice(0,10);const titleOf={};
  if(ctx.artists&&ctx.artists.length&&names.length<10){
    /* artistes choisis : on complète avec des titres de leurs sons */
    let tr=[];try{tr=await poolFor(ctx,sh)}catch{}const seen=new Set(names.map(n=>lettersOf(n)));
    for(const t of shuffle(tr)){if(names.length>=10)break;const n=String(t.t||'').replace(/\s*[\(\[].*$/,'').replace(/\s-\s.*$/,'').trim();const L=lettersOf(n).replace(/[^A-Z]/g,'');
      if(L.length<3||L.length>14||seen.has(lettersOf(n)))continue;seen.add(lettersOf(n));names.push(n);titleOf[n]=t.a||ctx.artists[0]}}
  if(!names.length)throw new Error('empty');sh.setRounds&&sh.setRounds(names.length);const lines=[];
  for(let i=0;i<names.length;i++){if(!isLive(tok))return;sh.round(i+1);const name=names[i],chars=[...lettersOf(name)];
    const target=chars.filter(c=>/[A-Z]/.test(c));let tiles=shuffle(target);for(let g=0;g<6&&tiles.join('')===target.join('');g++)tiles=shuffle(target);
    const hcost=Math.max(2,Math.ceil(30/target.length));let fill=[],hints=0;
    sh.stage.innerHTML=`<div class="center"><div class="q-title">${titleOf[name]?'Quel est ce titre ?':'Qui se cache là-dedans ?'}</div><p class="q-sub">${titleOf[name]?'Un son de '+esc(titleOf[name])+' · ':''}${target.length} lettres</p><div class="slots"></div><div class="tiles" style="margin-top:28px"></div>
      <div class="cta" style="justify-content:center;margin-top:26px"><button class="btn sm ghost" id="hint">Indice (−${hcost} s)</button><button class="btn sm ghost" id="skip">Passer</button></div><div class="rv" style="max-width:520px;margin:0 auto"></div></div>`;
    const sEl=$('.slots',sh.stage),tEl=$('.tiles',sh.stage);
    const paint=()=>{let k=0;sEl.innerHTML=chars.map(c=>{if(!/[A-Z]/.test(c))return`<span class="slot fixed">${c===' '?'':esc(c)}</span>`;const f=fill[k];const h=`<button class="slot ${f!=null?'fill':''}" data-s="${k}" ${k<hints?'disabled':''}>${f!=null?tiles[f]:''}</button>`;k++;return h}).join('');
      tEl.innerHTML=tiles.map((c,j)=>`<button class="tile ${fill.includes(j)?'used':''}" data-t="${j}">${c}</button>`).join('')};
    const res=await new Promise(res=>{let done=false;
      const check=()=>{if(fill.length<target.length||fill.includes(undefined))return;const w=fill.map(j=>tiles[j]).join('');
        if(w===target.join('')){done=true;res({ok:true,rem:sh.timer.stop()})}else{sEl.classList.remove('shake');void sEl.offsetWidth;sEl.classList.add('shake');setTimeout(()=>{if(!done){fill=fill.slice(0,hints);paint()}},450)}};
      const add=j=>{if(done||fill.includes(j))return;const slot=fill.findIndex(x=>x==null);if(slot>=0)fill[slot]=j;else fill.push(j);paint();check()};
      sh.stage.onclick=e=>{if(done)return;const t=e.target.closest('.tile'),s=e.target.closest('.slot[data-s]');
        if(t)add(+t.dataset.t);else if(s&&!s.disabled){const k=+s.dataset.s;if(fill[k]!=null){fill[k]=undefined;while(fill.length&&fill[fill.length-1]==null)fill.pop();paint()}}};
      $('#hint',sh.stage).onclick=e=>{e.stopPropagation();if(done||hints>=target.length-1)return;if(sh.timer.left()<=hcost){toast('Plus assez de temps pour un indice');return}hints++;sh.timer.cut(hcost);fill=[];const used=new Set();
        for(let k=0;k<hints;k++){const j=tiles.findIndex((c,x)=>c===target[k]&&!used.has(x));used.add(j);fill.push(j)}paint()};
      $('#skip',sh.stage).onclick=e=>{e.stopPropagation();if(!done){done=true;sh.timer.stop();res({ok:false,rem:0})}};
      const kd=e=>{if(done)return;const k=e.key.toUpperCase();if(e.key==='Backspace'){let x=fill.length-1;while(x>=hints&&fill[x]==null)x--;if(x>=hints){fill[x]=undefined;while(fill.length&&fill[fill.length-1]==null)fill.pop();paint()}}
        else if(/^[A-Z]$/.test(k)){const j=tiles.findIndex((c,x)=>c===k&&!fill.includes(x));if(j>=0)add(j)}};
      document.addEventListener('keydown',kd);onCleanup(()=>document.removeEventListener('keydown',kd));
      paint();sh.timer.start(30,()=>{if(!done){done=true;res({ok:false,rem:0})}});
      const p=res;res=v=>{document.removeEventListener('keydown',kd);p(v)}});
    sh.stage.onclick=null;$$('button',sh.stage).forEach(b=>b.disabled=true);
    if(res.ok)sEl.classList.add('win');else{fill=target.map((c,k)=>k);tiles=[...target];paint();$$('.slot',sEl).forEach(s=>s.disabled=true)}
    const pts=res.ok?Math.max(5,ptsOf(true,res.rem)):0;sh.add(pts);const rv=$('.rv',sh.stage);rv.innerHTML=fb(pts,'Trouvé !','C’était '+name);
    lines.push(line(null,name,hints?hints+' indice(s)':'',pts));await nextBtn(rv,2600)}
  if(isLive(tok))showResults(sh,{id:'lettres',score:sh.score,max:names.length*100,lines,replay})}},

/* ---- 8. L'année exacte ---- */
{id:'annee',pick:true,title:'L’année exacte',icon:'annee',col:'#ff7a00',rounds:10,
 desc:'Un son, une pochette : devine son année de sortie au plus près.',
 long:'Écoute l’extrait et place le curseur sur l’année de sortie. Pile = 100 pts, chaque année d’écart en coûte 15. Les années viennent du catalogue iTunes.',
 async run(sh,ctx){const {tok,replay}=ctx;
  sh.stage.innerHTML=loader();const pool=await tracksFor(14,ctx,sh,true);if(!isLive(tok))return;
  const Y=new Date().getFullYear(),R=Math.min(10,pool.length),lines=[];sh.setRounds(R);
  for(let i=0;i<R;i++){if(!isLive(tok))return;sh.round(i+1);const s=pool[i];
    sh.stage.innerHTML=`<div class="q"><div class="q-visual"><img src="${esc(s.art)}" alt=""></div><div><div class="q-title">${esc(s.t)}</div><p class="q-sub">${esc(s.q||s.a)} — en quelle année ?</p>
      <div class="eq on">${'<i></i>'.repeat(6)}</div><div class="year-big center" id="yv">2012</div><input class="range" type="range" min="1990" max="${Y}" value="2012" aria-label="Année"><div class="ticks"><span>1990</span><span>2008</span><span>${Y}</span></div>
      <button class="btn" id="ok" style="margin-top:16px">Valider</button><div class="rv"></div></div></div>`;
    Player.play(s.p,rand(8)).catch(()=>{});const rg=$('.range',sh.stage),yv=$('#yv',sh.stage);rg.oninput=()=>yv.textContent=rg.value;
    const kd=e=>{if(e.key==='Enter')$('#ok',sh.stage)?.click()};document.addEventListener('keydown',kd);onCleanup(()=>document.removeEventListener('keydown',kd));
    await new Promise(res=>{let done=false;const fin=()=>{if(done)return;done=true;sh.timer.stop();res()};$('#ok',sh.stage).onclick=fin;sh.timer.start(20,fin)});
    document.removeEventListener('keydown',kd);rg.disabled=true;$('#ok',sh.stage).remove();$('.eq',sh.stage).classList.remove('on');
    const g=+rg.value,d=Math.abs(g-s.y),pts=d===0?100:Math.max(0,100-d*15);sh.add(pts);yv.innerHTML=`${s.y}<small style="font-size:.3em;color:var(--mute);display:block">ton choix : ${g}</small>`;
    const rv=$('.rv',sh.stage);rv.innerHTML=`<div class="feedback ${pts?'ok':'ko'}">${d===0?'Pile poil !':`À ${d} an${d>1?'s':''} près`}${pts?' +'+pts:''}</div>`;
    lines.push({img:s.art,html:`<b>${esc(s.t)}</b><br><small style="color:var(--mute)">${esc(s.q||s.a)} · ${s.y}</small>`,k:pts?'+'+pts:'raté',ok:pts>=50});await nextBtn(rv,3400)}
  if(isLive(tok))showResults(sh,{id:'annee',score:sh.score,max:R*100,lines,replay})}},

/* ---- 9. Zoom ---- */
{id:'zoom',pick:true,title:'Zoom arrière',icon:'zoom',col:'#ffe14d',rounds:10,
 desc:'Un détail de pochette en gros plan. La caméra recule doucement : trouve l’album.',
 long:'On part d’un détail zoomé 7 fois, puis l’image recule en 20 secondes. Trouve l’album le plus tôt possible.',
 async run(sh,ctx){const {tok,replay}=ctx;
  sh.stage.innerHTML=loader();const al=await albumsFor(16,ctx,sh,12);if(!isLive(tok))return;const lines=[];let r=0;
  const M=mains(al);sh.setRounds(Math.min(10,M.length));M.slice(0,3).forEach(x=>loadImg(x.art));
  for(const [ix,a] of M.entries()){if(r>=10||!isLive(tok))break;const img=await loadImg(a.art);if(!img)continue;r++;sh.round(r);if(M[ix+1])loadImg(M[ix+1].art);if(M[ix+2])loadImg(M[ix+2].art);
    const ox=15+rand(70),oy=15+rand(70);
    sh.stage.innerHTML=`<div class="q"><div class="q-visual zoom"><img src="${esc(a.art)}" alt="" style="transform-origin:${ox}% ${oy}%;transform:scale(7);transition:none"></div><div><div class="q-title">Quel est cet album ?</div><p class="q-sub">L’image recule petit à petit.</p><div class="box"></div><div class="rv"></div></div></div>`;
    const im=$('.zoom img',sh.stage);void im.offsetWidth;requestAnimationFrame(()=>{im.style.transition='transform 20s cubic-bezier(.3,0,.7,1)';im.style.transform='scale(1)'});
    const res=await askChoices(sh,$('.box',sh.stage),makeOpts(a,al,x=>x.name,x=>x.artist),20);
    const cur=getComputedStyle(im).transform;im.style.transition='none';im.style.transform=cur;void im.offsetWidth;im.style.transition='transform .7s cubic-bezier(.2,.8,.2,1)';im.style.transform='scale(1)';
    const pts=ptsOf(res.ok,res.rem);sh.add(pts);const rv=$('.rv',sh.stage);rv.innerHTML=fb(pts)+reveal(null,a.name,a.artist+(a.y?' · '+a.y:''));lines.push(line(a.art,a.name,a.artist,pts));await nextBtn(rv)}
  if(isLive(tok))showResults(sh,{id:'zoom',score:sh.score,max:r*100,lines,replay})}},

/* ---- 10. Mots mêlés ---- */
{id:'mots',pick:true,title:'Mots mêlés',icon:'mots',col:'#16c79a',rounds:5,
 desc:'Un nom d’artiste est caché dans la grille. Glisse sur les lettres pour le trouver.',
 long:'Un artiste se cache dans la grille : à l’horizontale, à la verticale ou en diagonale, parfois à l’envers. Glisse le doigt ou la souris d’une lettre à l’autre. 60 secondes par grille.',
 async run(sh,ctx){const {tok,replay}=ctx;
  const word=n=>lettersOf(n).replace(/[^A-Z]/g,''),okLen=x=>x.w.length>=3&&x.w.length<=12;
  let names;
  if(ctx.artists&&ctx.artists.length){
    /* artistes choisis : leurs noms, puis des titres de leurs sons pour avoir 5 grilles */
    names=shuffle(ctx.artists.map(n=>({n,w:word(n),k:'artiste'})).filter(okLen));
    if(names.length<5){let tr=[];try{tr=await poolFor(ctx,sh)}catch{}
      const seen=new Set(names.map(x=>x.w));
      for(const t of shuffle(tr)){const n=String(t.t||'').replace(/\s*[\(\[].*$/,'').replace(/\s-\s.*$/,'').trim(),w=word(n);
        if(names.length>=5)break;if(!okLen({w})||seen.has(w))continue;seen.add(w);names.push({n,w,k:'titre',by:t.a||ctx.artists[0]})}
      if(names.length<5){for(const n of shuffle(cleanNames())){const w=word(n);if(names.length>=5)break;if(!okLen({w})||seen.has(w))continue;seen.add(w);names.push({n,w,k:'artiste'})}}}
    names=names.slice(0,5);
  }else names=shuffle(cleanNames().map(n=>({n,w:word(n),k:'artiste'})).filter(okLen)).slice(0,5);
  if(!names.length)throw new Error('empty');sh.setRounds&&sh.setRounds(names.length);const lines=[];
  const AZ='AEEIIOUSNRTLMDBCPKZYJGHFVWX';const dirs=[[0,1],[1,0],[1,1],[-1,1],[0,-1],[-1,0],[-1,-1],[1,-1]];
  for(let i=0;i<names.length;i++){if(!isLive(tok))return;sh.round(i+1);const {n,w}=names[i];const N=Math.max(8,w.length);
    let g,path;for(let tries=0;tries<200;tries++){const [dr,dc]=pick(dirs),r0=rand(N),c0=rand(N),re=r0+dr*(w.length-1),ce=c0+dc*(w.length-1);if(re<0||re>=N||ce<0||ce>=N)continue;
      path=[...w].map((_,k)=>[r0+dr*k,c0+dc*k]);break}
    g=Array.from({length:N},()=>Array.from({length:N},()=>AZ[rand(AZ.length)]));path.forEach(([r,c],k)=>g[r][c]=w[k]);
    const it=names[i];sh.stage.innerHTML=`<div class="center"><div class="q-title">${it.k==='titre'?'Trouve le titre caché':'Trouve l’artiste caché'}</div><p class="q-sub">${it.k==='titre'?'Un son de '+esc(it.by)+' · ':''}${w.length} lettres · <span id="hint"></span></p>
      <div class="ws" style="grid-template-columns:repeat(${N},minmax(0,1fr))">${g.map((row,r)=>row.map((ch,c)=>`<span data-r="${r}" data-c="${c}">${ch}</span>`).join('')).join('')}</div><div class="rv" style="max-width:520px;margin:0 auto"></div></div>`;
    const ws=$('.ws',sh.stage),cell=(r,c)=>ws.children[r*N+c];
    const t1=setTimeout(()=>{const h=$('#hint',sh.stage);if(h)h.textContent='indice : commence par '+w[0];},25000);onCleanup(()=>clearTimeout(t1));
    const res=await new Promise(res=>{let st=null,sel=[],done=false;
      const clear=()=>{sel.forEach(([r,c])=>cell(r,c).classList.remove('sel'));sel=[]};
      const at=e=>{const t=document.elementFromPoint(e.clientX,e.clientY);return t&&t.parentElement===ws?[+t.dataset.r,+t.dataset.c]:null};
      ws.onpointerdown=e=>{if(done)return;const p=at(e);if(!p)return;e.preventDefault();ws.setPointerCapture(e.pointerId);st=p;clear();sel=[p];cell(...p).classList.add('sel')};
      ws.onpointermove=e=>{if(!st||done)return;const p=at(e);if(!p)return;const dr=p[0]-st[0],dc=p[1]-st[1];if(dr&&dc&&Math.abs(dr)!==Math.abs(dc))return;
        const L=Math.max(Math.abs(dr),Math.abs(dc)),sr=Math.sign(dr),sc=Math.sign(dc);clear();for(let k=0;k<=L;k++){const q=[st[0]+sr*k,st[1]+sc*k];sel.push(q);cell(...q).classList.add('sel')}};
      ws.onpointerup=()=>{if(!st||done)return;st=null;const word=sel.map(([r,c])=>g[r][c]).join('');
        const same=sel.length===w.length&&(sel.every((q,k)=>q[0]===path[k][0]&&q[1]===path[k][1])||sel.every((q,k)=>q[0]===path[w.length-1-k][0]&&q[1]===path[w.length-1-k][1]));
        if(same||word===w&&sel.length===w.length){done=true;clear();res({ok:true,rem:sh.timer.stop()})}else{ws.classList.remove('shake');void ws.offsetWidth;ws.classList.add('shake');setTimeout(clear,250)}};
      sh.timer.start(60,()=>{done=true;clear();res({ok:false,rem:0})})});
    clearTimeout(t1);ws.onpointerdown=ws.onpointermove=ws.onpointerup=null;path.forEach(([r,c],k)=>{const s=cell(r,c);s.classList.add('win');s.style.animationDelay=k*50+'ms'});
    const pts=ptsOf(res.ok,res.rem);sh.add(pts);const rv=$('.rv',sh.stage);rv.innerHTML=fb(pts,n+' !','C’était '+n);lines.push(line(null,n,'',pts));await nextBtn(rv,3000)}
  if(isLive(tok))showResults(sh,{id:'mots',score:sh.score,max:names.length*100,lines,replay})}},

/* ---- 12. Termine les paroles ---- */
{id:'paroles',pick:true,title:'Termine les paroles',icon:'paroles',col:'#ff9e5e',rounds:10,
 desc:'Une phrase d’un son, la fin a disparu. Retrouve les derniers mots.',
 long:'Une ligne d’un morceau, et celle qui la précède : les derniers mots sont cachés. Choisis la bonne fin parmi quatre. Tu peux lancer l’extrait pour te mettre dans l’ambiance.',
 options:{def:'rap',choices:[['rap','Rap'],['variete','Variété'],['rock','Rock'],['chanson','Chanson'],['mix','Tout']]},
 async run(sh,ctx){const {opt,tok,replay}=ctx;
  sh.stage.innerHTML=loader('Recherche des sons et des paroles…');
  const arts=ctx.artists?ctx.artists:opt==='variete'?VARIETE.map(a=>a.n):opt==='rock'?ROCK.map(a=>a.n):opt==='chanson'?CHANSON.map(a=>a.n):opt==='mix'?ALL_ARTISTS.map(a=>a.n):ARTISTS.map(a=>a.n);
  const pool=ctx.artists?await tracksFor(40,ctx,sh):await API.trackPool(40,{artists:arts,onProg:prog(sh)});if(!isLive(tok))return;
  let ci=0;const nextQ=async()=>{while(ci<pool.length){const s=pool[ci++];const txt=await Lyrics.load(s.q||s.a,s.t);if(!isLive(tok))return null;
      const q=txt&&lyricQuestion(txt);if(q)return{s,q}}return null};
  let pending=nextQ();const lines=[];let r=0;
  for(;r<10;){const item=await pending;if(!item||!isLive(tok))break;pending=nextQ();r++;sh.round(r);const {s,q}=item;
    sh.stage.innerHTML=`<div class="q"><div><div class="q-visual" style="max-width:360px"><img src="${esc(s.art)}" alt=""></div>
      <div class="reveal" style="max-width:360px"><button class="mini-btn" data-prev="${esc(s.p)}" data-from="0" aria-label="Écouter l’extrait">${I.play}</button><div><b>${esc(s.t)}</b><span>${esc(s.q||s.a)}</span></div></div></div>
      <div><div class="lyr"><p class="lyr-prev">${esc(q.prev)}</p><p class="lyr-cur">${esc(q.head)} <span class="gap">…</span></p></div><div class="box"></div><div class="rv"></div></div></div>`;
    bindPreview(sh.stage);$('[data-prev]',sh.stage)?.click();
    const opts=shuffle([{label:q.end,correct:true},...q.wrong.map(w=>({label:w}))]);
    const res=await askChoices(sh,$('.box',sh.stage),opts,20);Player.stop();
    const gap=$('.gap',sh.stage);gap.textContent=q.end;gap.classList.add(res.ok?'ok':'ko');
    const pts=ptsOf(res.ok,res.rem);sh.add(pts);const rv=$('.rv',sh.stage);rv.innerHTML=fb(pts,pick(['Par cœur !','Tu la connais !','Mot pour mot','Karaoké validé']));
    lines.push(line(s.art,s.t,s.q||s.a,pts));await nextBtn(rv,3200)}
  if(!isLive(tok))return;if(!r)throw new Error('lyrics');
  showResults(sh,{id:'paroles',score:sh.score,max:r*100,lines,replay})}},

/* ---- 13. Quiz éclair (l'extrait s'allonge à chaque essai) ---- */
{id:'quiz',pick:true,title:'Quiz éclair',icon:'quiz',col:'#7cf0b0',rounds:5,
 desc:'0,1 seconde d’extrait. Pas trouvé ? Il s’allonge. Six essais pour trouver le son.',
 long:'Trouve le titre en 6 essais. L’extrait dure 0,1 s, puis 0,5 s, 2 s, 4 s, 8 s et 15 s : chaque mauvaise réponse ou chaque « Passer » le rallonge. Tape un titre ou un artiste, des suggestions apparaissent. 5 sons par partie.',
 async run(sh,ctx){const {tok,replay}=ctx;
  sh.stage.innerHTML=loader('Préparation des sons…');
  const arts=ctx.artists||shuffle(ARTISTS.map(a=>a.n)).slice(0,8);
  const full=(ctx.artists?await poolFor(ctx,sh):await API.pool(arts,prog(sh))).filter(s=>s.p);if(!isLive(tok))return;if(full.length<5)throw new Error('empty');
  const seen=new Set(),cat=[];for(const s of full){const k=baseTitle(s.t)+'|'+norm(s.q||s.a);if(seen.has(k))continue;seen.add(k);cat.push(s)}
  const LENS=[.1,.5,2,4,8,15],PTS=[100,80,60,40,25,10],fmt=x=>String(x).replace('.',',');
  const tracks=shuffle(cat).slice(0,5),lines=[];sh.setRounds(tracks.length);
  for(let r=0;r<tracks.length;r++){if(!isLive(tok))return;sh.round(r+1);const s=tracks[r];const s0=1+rand(12);
    const bars=()=>Array.from({length:14},()=>`<i style="height:${25+rand(75)}%"></i>`).join('');
    sh.stage.innerHTML=`<div class="qz"><div class="center"><div class="q-title">Quel est ce son ?</div><p class="q-sub">Son ${r+1} sur ${tracks.length} · l’extrait s’allonge à chaque essai</p></div>
      <button class="qz-play" aria-label="Écouter l’extrait"><svg viewBox="0 0 120 120"><circle class="rg0" cx="60" cy="60" r="54"/><circle class="rg1" cx="60" cy="60" r="54"/></svg><span>${I.play}</span></button>
      <div class="qz-steps">${LENS.map((l,i)=>{const b=bars();return `<div class="qz-step ${i?'lock':'cur'}"><b>${fmt(l)}<small>s</small></b><div class="qz-bars"><div class="b0">${b}</div><div class="b1">${b}</div></div><span class="st">${i?'':'À toi'}</span></div>`}).join('')}</div>
      <div class="qz-in"><div class="ac"><input type="text" autocomplete="off" spellcheck="false" placeholder="Titre ou artiste…" aria-label="Ta réponse"><ul class="sugg"></ul></div>
        <button class="btn ghost" id="skip">Passer</button><button class="btn" id="val">Valider</button></div><div class="rv"></div></div>`;
    const steps=$$('.qz-step',sh.stage),play=$('.qz-play',sh.stage),rg=$('.rg1',sh.stage),inp=$('.qz-in input',sh.stage),ul=$('.sugg',sh.stage),skipB=$('#skip',sh.stage),valB=$('#val',sh.stage);
    let step=0,chosen=null,busy=false,items=[],act=-1,done=false;
    const setP=(i,p)=>{steps[i].style.setProperty('--p',p);rg.style.strokeDashoffset=339.3*(1-p)};
    const labelSkip=()=>{skipB.textContent=step<5?`Passer +${fmt(+(LENS[step+1]-LENS[step]).toFixed(1))} s`:'Abandonner'};labelSkip();
    const listen=async()=>{if(busy||done)return;busy=true;play.classList.add('on');setP(step,0);
      try{await Player.clip(s.p,s0,LENS[step],p=>setP(step,p))}catch{toast('Extrait indisponible')}busy=false;play.classList.remove('on')};
    play.onclick=listen;
    const close=()=>ul.classList.remove('open');
    const suggest=()=>{const q=norm(inp.value);chosen=null;if(!q){items=[];ul.innerHTML='';close();return}
      items=cat.map(x=>{const t=norm(x.t),k=t+' '+norm(x.q||x.a);const sc=t===q?0:t.startsWith(q)?1:k.split(' ').some(w=>w.startsWith(q))?2:k.includes(q)?3:9;return{x,sc}}).filter(o=>o.sc<9).sort((a,b)=>a.sc-b.sc||a.x.t.length-b.x.t.length).slice(0,6).map(o=>o.x);act=items.length?0:-1;
      ul.innerHTML=items.map((x,i)=>`<li data-i="${i}" class="${i===act?'on':''}"><span>${esc(x.t)}</span><small>${esc(x.q||x.a)}</small></li>`).join('');ul.classList.toggle('open',!!items.length)};
    const pickIt=i=>{chosen=items[i];inp.value=`${chosen.t} — ${chosen.q||chosen.a}`;close()};
    inp.addEventListener('input',suggest);inp.addEventListener('blur',()=>setTimeout(close,120));
    ul.addEventListener('mousedown',e=>{const li=e.target.closest('li[data-i]');if(li){e.preventDefault();pickIt(+li.dataset.i)}});
    const res=await new Promise(res=>{
      const next=(kind,txt)=>{const st=steps[step];st.classList.remove('cur');st.classList.add(kind);$('.st',st).textContent=kind==='skip'?'Passé':txt;setP(step,1);
        step++;inp.value='';chosen=null;close();if(step>=6){done=true;return res({ok:false})}
        steps[step].classList.remove('lock');steps[step].classList.add('cur');$('.st',steps[step]).textContent='À toi';labelSkip();Player.stop(0);setTimeout(listen,250)};
      const submit=()=>{if(done)return;const v=inp.value.trim();if(!v&&!chosen)return;
        const ok=chosen?(baseTitle(chosen.t)===baseTitle(s.t)&&norm(chosen.q||chosen.a)===norm(s.q||s.a)):fuzzy(v,s.t);
        if(ok){done=true;const st=steps[step];st.classList.remove('cur');st.classList.add('win');$('.st',st).textContent='Trouvé !';return res({ok:true,at:step})}
        inp.classList.remove('shake');void inp.offsetWidth;inp.classList.add('shake');next('bad',chosen?chosen.t:v)};
      valB.onclick=submit;skipB.onclick=()=>{if(!done)next('skip')};
      inp.addEventListener('keydown',e=>{if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(!items.length)return;act=(act+(e.key==='ArrowDown'?1:-1)+items.length)%items.length;$$('li',ul).forEach((l,i)=>l.classList.toggle('on',i===act))}
        else if(e.key==='Enter'){e.preventDefault();if(ul.classList.contains('open')&&act>=0)pickIt(act);else submit()}else if(e.key==='Escape')close()});
      setTimeout(listen,300)});
    if(!isLive(tok))return;$$('.qz-in button,.qz-in input',sh.stage).forEach(x=>x.disabled=true);steps.forEach((st,i)=>{if(st.classList.contains('lock'))st.classList.add('off')});
    const pts=res.ok?PTS[res.at]:0;sh.add(pts);
    $('.rv',sh.stage).innerHTML=`<div class="feedback ${pts?'ok':'ko'}">${res.ok?`Trouvé en ${fmt(LENS[res.at])} s ! +${pts}`:'Pas trouvé…'}</div>`+reveal(s.art,s.t,(s.q||s.a)+(s.y?' · '+s.y:''));
    Player.play(s.p,s0).catch(()=>{});lines.push(line(s.art,s.t,(s.q||s.a)+(res.ok?' · '+fmt(LENS[res.at])+' s':''),pts));
    await nextBtn($('.rv',sh.stage),6000,r+1>=tracks.length?'Voir le score':'Son suivant')}
  if(isLive(tok))showResults(sh,{id:'quiz',score:sh.score,max:tracks.length*100,lines,replay})}},

/* ---- 14. Qui chante ça ? (paroles -> titre) ---- */
{id:'phrase',pick:true,title:'Qui chante ça ?',icon:'phrase',col:'#ffd166',rounds:10,
 desc:'Des paroles s’affichent : à quel son appartiennent-elles ? En 4 choix ou en tapant le titre.',
 long:'Deux lignes de paroles d’un morceau s’affichent. Trouve de quel son elles viennent : choisis parmi quatre titres, ou tape directement ta réponse (avec suggestions). 25 secondes par question.',
 options:{def:'choix',choices:[['choix','4 choix'],['saisie','Saisie libre']]},
 async run(sh,ctx){const {opt,tok,replay}=ctx;
  sh.stage.innerHTML=loader('Recherche des sons et des paroles…');
  const pool=ctx.artists?await tracksFor(40,ctx,sh):await API.trackPool(40,{onProg:prog(sh)});if(!isLive(tok))return;
  const seen=new Set(),cat=[];for(const s of pool){const k=baseTitle(s.t)+'|'+norm(s.q||s.a);if(!seen.has(k)){seen.add(k);cat.push(s)}}
  const pickLines=(txt,s)=>{const L=lyricLines(txt);const tw=baseTitle(s.t);const ok=[];
    for(let i=0;i+1<L.length;i++){const two=norm(L[i]+' '+L[i+1]);if(tw.length>2&&two.includes(tw))continue;if(L[i].split(/\s+/).length<4||L[i+1].split(/\s+/).length<3)continue;ok.push(i)}
    if(!ok.length)return null;const i=pick(ok);return[L[i],L[i+1]]};
  const order=shuffle(cat);let ci=0;
  const nextQ=async()=>{while(ci<order.length){const s=order[ci++];const txt=await Lyrics.load(s.q||s.a,s.t);if(!isLive(tok))return null;const ln=txt&&pickLines(txt,s);if(ln)return{s,ln}}return null};
  let pending=nextQ();const lines=[];let r=0;
  for(;r<10;){const item=await pending;if(!item||!isLive(tok))break;pending=nextQ();r++;sh.round(r);const {s,ln}=item;
    sh.stage.innerHTML=`<div style="max-width:820px;margin:0 auto"><div class="q-title center">À quel son appartiennent ces paroles ?</div><p class="q-sub center">${ctx.artists&&ctx.artists.length===1?esc(ctx.artists[0]):'Titre du morceau'}</p>
      <blockquote class="lyr quote"><p>${esc(ln[0])}</p><p>${esc(ln[1])}</p></blockquote><div class="box"></div><div class="rv"></div></div>`;
    const bx=$('.box',sh.stage);let res;
    if(opt==='saisie'){
      res=await new Promise(res=>{bx.innerHTML=`<form class="answer"><div class="ac" style="flex:1 1 260px"><input placeholder="Titre du son…" autocomplete="off" spellcheck="false" aria-label="Titre du son"><ul class="sugg"></ul></div><button class="btn">Valider</button><button type="button" class="btn ghost skip">Passer</button></form>`;
        const f=$('form',bx),inp=$('input',bx),ul=$('.sugg',bx);let items=[],act=-1,chosen=null,done=false;inp.focus({preventScroll:true});
        const fin=ok=>{if(done)return;done=true;const rem=sh.timer.stop();inp.disabled=true;$$('button',bx).forEach(b=>b.disabled=true);ul.classList.remove('open');res({ok,rem})};
        const suggest=()=>{chosen=null;const q=norm(inp.value);if(q.length<2){ul.classList.remove('open');items=[];return}
          items=cat.map(x=>{const t=norm(x.t);return{x,sc:t.startsWith(q)?0:t.includes(q)?1:norm(x.q||x.a).startsWith(q)?2:9}}).filter(o=>o.sc<9).sort((a,b)=>a.sc-b.sc).slice(0,6).map(o=>o.x);act=items.length?0:-1;
          ul.innerHTML=items.map((x,i)=>`<li data-i="${i}" class="${i===act?'on':''}"><span>${esc(x.t)}</span><small>${esc(x.q||x.a)}</small></li>`).join('');ul.classList.toggle('open',!!items.length)};
        const pickI=i=>{chosen=items[i];inp.value=chosen.t;ul.classList.remove('open')};
        inp.addEventListener('input',suggest);inp.addEventListener('blur',()=>setTimeout(()=>ul.classList.remove('open'),140));
        ul.addEventListener('mousedown',e=>{const li=e.target.closest('li[data-i]');if(li){e.preventDefault();pickI(+li.dataset.i)}});
        inp.addEventListener('keydown',e=>{if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(!items.length)return;act=(act+(e.key==='ArrowDown'?1:-1)+items.length)%items.length;$$('li',ul).forEach((l,i)=>l.classList.toggle('on',i===act))}
          else if(e.key==='Enter'&&ul.classList.contains('open')&&act>=0){e.preventDefault();pickI(act)}});
        f.onsubmit=e=>{e.preventDefault();const v=inp.value.trim();if(!v)return;
          const ok=chosen?(baseTitle(chosen.t)===baseTitle(s.t)&&norm(chosen.q||chosen.a)===norm(s.q||s.a)):fuzzy(v,s.t);
          if(ok)return fin(true);inp.classList.remove('shake');void inp.offsetWidth;inp.classList.add('shake');inp.select()};
        $('.skip',bx).onclick=()=>fin(false);sh.timer.start(25,()=>fin(false))})}
    else res=await askChoices(sh,bx,makeOpts(s,cat,x=>x.t,x=>x.q||x.a),25);
    if(!isLive(tok))return;const pts=ptsOf(res.ok,res.rem);sh.add(pts);const rv=$('.rv',sh.stage);
    rv.innerHTML=fb(pts,pick(['Bien reconnu !','Tu l’as !','Oreille absolue']),pick(['C’était…','Raté, c’était…','Non, c’était…']))+reveal(s.art,s.t,(s.q||s.a)+(s.y?' · '+s.y:''));Player.play(s.p,rand(8)).catch(()=>{});
    lines.push(line(s.art,s.t,s.q||s.a,pts));await nextBtn(rv,4200,r>=10?'Voir le score':'Suivant');Player.stop()}
  if(!isLive(tok))return;if(!r)throw new Error('lyrics');
  showResults(sh,{id:'phrase',score:sh.score,max:r*100,lines,replay})}},

/* ---- 15. Vraie ou inventée ? ---- */
{id:'vraiefausse',pick:true,title:'Vraie ou inventée ?',icon:'vfl',col:'#ff6b9a',rounds:10,
 desc:'Une phrase, un artiste. Est-ce vraiment de lui, ou c’est inventé ? Réponds oui ou non.',
 long:'Une phrase s’affiche avec le nom d’un artiste. Oui si elle vient vraiment d’un de ses morceaux, non si elle est inventée. Les fausses sont soit un mélange de deux de ses lignes, soit une vraie phrase… d’un autre artiste. 15 secondes par phrase.',
 async run(sh,ctx){const {tok,replay}=ctx;
  sh.stage.innerHTML=loader('Recherche des sons et des paroles…');
  const pool=ctx.artists?await tracksFor(40,ctx,sh):await API.trackPool(40,{onProg:prog(sh)});if(!isLive(tok))return;
  const seen=new Set(),cat=[];for(const s of shuffle(pool)){const k=baseTitle(s.t)+'|'+norm(s.q||s.a);if(!seen.has(k)){seen.add(k);cat.push(s)}}
  const good=l=>{const w=l.split(/\s+/).length;return w>=5&&w<=14};
  let ci=0;const loaded=[];
  const loadOne=async()=>{while(ci<cat.length){const s=cat[ci++];const txt=await Lyrics.load(s.q||s.a,s.t);if(!isLive(tok))return null;
      const L=txt?[...new Set(lyricLines(txt).filter(good))]:[];if(L.length>=6){const it={s,L};loaded.push(it);return it}}return null};
  const mash=L=>{for(let t=0;t<30;t++){const a=pick(L),b=pick(L);if(a===b)continue;const wa=a.split(/\s+/),wb=b.split(/\s+/);
      const x=wa.slice(0,Math.ceil(wa.length/2)).join(' '),y=wb.slice(Math.floor(wb.length/2)).join(' ');const f=x+' '+y;const k=norm(f);
      if(!L.some(l=>norm(l)===k)&&f.split(/\s+/).length>=5)return f}return null};
  const build=async()=>{const it=await loadOne();if(!it)return null;const {s,L}=it;const r=Math.random();
    if(r<.5)return{s,text:pick(L),truth:true,kind:'vraie'};
    const others=loaded.filter(o=>norm(o.s.q||o.s.a)!==norm(s.q||s.a));
    if(r<.75&&others.length){const o=pick(others);return{s,text:pick(o.L),truth:false,kind:'imposteur',o:o.s}}
    const m=mash(L);return m?{s,text:m,truth:false,kind:'mélange'}:{s,text:pick(L),truth:true,kind:'vraie'}};
  await loadOne();if(!isLive(tok))return;let pending=build();const lines=[];let r=0;
  for(;r<10;){const q=await pending;if(!q||!isLive(tok))break;pending=build();r++;sh.round(r);const who=q.s.q||q.s.a;
    sh.stage.innerHTML=`<div style="max-width:820px;margin:0 auto" class="center"><div class="q-title">C’est vraiment de ${esc(who)} ?</div><p class="q-sub">Phrase ${r} sur 10</p>
      <blockquote class="lyr quote" style="text-align:left"><p>${esc(q.text)}</p></blockquote>
      <div class="yn"><button class="btn yes" data-v="1">Oui, c’est de ${esc(who)}</button><button class="btn no" data-v="0">Non, inventé</button></div><div class="rv" style="text-align:left"></div></div>`;
    const yn=$('.yn',sh.stage);
    const res=await new Promise(res=>{let done=false;const fin=v=>{if(done)return;done=true;document.removeEventListener('keydown',kd);res({v,rem:sh.timer.stop()})};
      yn.onclick=e=>{const b=e.target.closest('[data-v]');if(b)fin(b.dataset.v==='1')};
      const kd=e=>{const k=e.key.toLowerCase();if(k==='o'||k==='y')fin(true);if(k==='n')fin(false)};document.addEventListener('keydown',kd);onCleanup(()=>document.removeEventListener('keydown',kd));
      sh.timer.start(15,()=>fin(null))});
    const ok=res.v===q.truth;$$('.yn button',sh.stage).forEach(b=>{b.disabled=true;const isT=(b.dataset.v==='1')===q.truth;b.classList.add(isT?'good':(res.v!==null&&(b.dataset.v==='1')===res.v?'bad':'dim'))});
    const pts=ptsOf(ok,res.rem);sh.add(pts);const rv=$('.rv',sh.stage);
    const expl=q.truth?`Vraie phrase de ${who}, dans « ${q.s.t} ».`:q.kind==='imposteur'?`Imposteur : c’est ${q.o.q||q.o.a}, dans « ${q.o.t} ».`:`Inventée : un mélange de deux lignes de « ${q.s.t} ».`;
    const src=q.kind==='imposteur'?q.o:q.s;
    rv.innerHTML=fb(pts,null,res.v===null?say('late'):null)+reveal(src.art,expl,(src.q||src.a)+(src.y?' · '+src.y:''));
    lines.push(line(src.art,q.truth?'Vraie':q.kind==='imposteur'?'Imposteur':'Inventée',expl,pts));await nextBtn(rv,4200,r>=10?'Voir le score':'Suivant')}
  if(!isLive(tok))return;if(!r)throw new Error('lyrics');
  showResults(sh,{id:'vraiefausse',score:sh.score,max:r*100,lines,replay})}},

/* ---- 11. Trois indices ---- */
{id:'indices',pick:true,title:'Trois indices',icon:'indices',col:'#b388ff',rounds:8,
 desc:'Année, un titre, puis l’artiste et la pochette floue : trouve l’album avec le moins d’indices.',
 long:'Les indices tombent toutes les 8 secondes : l’année et le nombre de titres, puis un son de l’album, puis l’artiste avec la pochette floutée. Réponds au 1er indice pour 100 pts, au 2e pour 70, au 3e pour 40.',
 async run(sh,ctx){const {tok,replay}=ctx;
  sh.stage.innerHTML=loader();const all=await albumsFor(14,ctx,sh,12);const al=mains(all).filter(a=>a.y&&a.tracks.some(t=>norm(t.t)!==norm(a.name)));if(!isLive(tok))return;
  const R=Math.min(8,al.length),lines=[];if(R<1)throw new Error('empty');sh.setRounds(R);
  for(let i=0;i<R;i++){if(!isLive(tok))return;sh.round(i+1);const a=al[i],tr=pick(a.tracks.filter(t=>norm(t.t)!==norm(a.name)));
    const clues=[`Sorti en ${a.y}${a.tc?' · '+a.tc+' titres':''}`,`Contient le son « ${tr.t} »`,`Un projet de ${a.artist}`];
    sh.stage.innerHTML=`<div class="q"><div class="q-visual"><span class="qmark">?</span><img src="${esc(a.art)}" alt="" style="filter:blur(40px) saturate(.4);transform:scale(1.2);opacity:0;transition:filter 1s,opacity .8s,transform 1s"></div>
      <div><div class="q-title">Quel est cet album ?</div><div class="clues">${clues.map((c,k)=>`<div class="clue ${k?'locked':''}"><i>${k+1}</i><span>${k?'Indice verrouillé':esc(c)}</span></div>`).join('')}</div><div class="box"></div><div class="rv"></div></div></div>`;
    let shown=1;const im=$('.q-visual img',sh.stage),cl=$$('.clue',sh.stage);
    const open=k=>{if(k>=3)return;cl[k].classList.remove('locked');cl[k].classList.add('new');$('span',cl[k]).textContent=clues[k];shown=k+1;if(k===2){im.style.opacity=1;im.style.filter='blur(14px) saturate(.8)'}};
    const ts=[setTimeout(()=>open(1),8000),setTimeout(()=>open(2),16000)];onCleanup(()=>ts.forEach(clearTimeout));
    const res=await askChoices(sh,$('.box',sh.stage),makeOpts(a,all,x=>x.name),24);ts.forEach(clearTimeout);const used=shown;[0,1,2].forEach(open);
    im.style.cssText+=';filter:none;opacity:1;transform:scale(1)';
    const pts=res.ok?[100,70,40][used-1]:0;sh.add(pts);const rv=$('.rv',sh.stage);rv.innerHTML=fb(pts,`Trouvé en ${used} indice${used>1?'s':''}`)+reveal(null,a.name,a.artist+' · '+a.y);
    lines.push(line(a.art,a.name,a.artist,pts));await nextBtn(rv,3400)}
  if(isLive(tok))showResults(sh,{id:'indices',score:sh.score,max:R*100,lines,replay})}}
];

/* ============ CLASSEMENTS (par jeu, enregistrés dans ce navigateur) ============ */
const TOP=5;
const Board={
  all(){const b=store.get('board',{});let cut=false;for(const k in b){if((b[k]||[]).length>TOP){b[k]=b[k].slice(0,TOP);cut=true}}if(cut)store.set('board',b);return b},
  get(id){return this.all()[id]||[]},
  fits(id,score){const l=this.get(id);return score>0&&(l.length<TOP||score>l[l.length-1].s)},
  add(id,e){const b=this.all();const l=b[id]||[];l.push(e);l.sort((x,y)=>y.s-x.s||x.d-y.d);b[id]=l.slice(0,TOP);store.set('board',b);return b[id].indexOf(e)}
};
function boardLabel(id){if(id.startsWith('bt-')){const c=btConfig(id.slice(3));return c?'Blindtest · '+c.name:id}const g=GAMES.find(x=>x.id===id);return g?g.title:id}
const fmtDay=t=>new Date(t).toLocaleDateString('fr-FR',{day:'numeric',month:'short'});
function boardList(id,hl=-1,limit=TOP){const l=Board.get(id).slice(0,limit);
  if(!l.length)return '<p class="q-sub board-empty">Pas encore de score. Sois le premier !</p>';
  return `<ol class="board">${l.map((e,i)=>`<li class="${i===hl?'me':''}" style="animation-delay:${i*40}ms"><b class="rk r${i+1}">${i+1}</b><span class="nm">${esc(e.n)}</span><span class="dt">${fmtDay(e.d)}</span><span class="sc">${e.s}<small> pts</small></span></li>`).join('')}</ol>`}
function boardMini(id){const l=Board.get(id).slice(0,3);if(!l.length)return '';
  return `<div class="board-mini"><span>Classement</span>${l.map((e,i)=>`<em><b class="rk r${i+1}">${i+1}</b>${esc(e.n)} · ${e.s}</em>`).join('')}</div>`}

/* écran de fin : prénom -> classement */
function boardForm(box,id,score,max){
  if(!Board.fits(id,score)){const l=Board.get(id);box.innerHTML=(score>0&&l.length?`<p class="q-sub board-out">Pas assez pour entrer dans le top ${TOP} : le 5<sup>e</sup> a ${l[l.length-1].s} pts.</p>`:'')+boardList(id);return}
  const last=store.get('lastName','');
  box.innerHTML=`<form class="save"><label for="nm">Ton prénom pour le classement</label><div><input id="nm" maxlength="16" autocomplete="given-name" placeholder="Prénom" value="${esc(last)}"><button class="btn">Enregistrer</button></div></form><div class="bd">${boardList(id)}</div>`;
  const f=$('form',box),inp=$('#nm',box);if(matchMedia('(hover:hover)').matches)inp.focus({preventScroll:true});
  f.onsubmit=e=>{e.preventDefault();const n=inp.value.trim().replace(/\s+/g,' ').slice(0,16);if(!n){inp.classList.remove('shake');void inp.offsetWidth;inp.classList.add('shake');return}
    store.set('lastName',n);const rank=Board.add(id,{n,s:score,m:max||0,d:Date.now()});
    f.outerHTML=`<p class="saved">${rank<0?`Pas assez pour le top ${TOP}.`:rank===0?`${esc(n)}, tu es premier du classement !`:`${esc(n)}, tu es ${rank+1}<sup>e</sup> du classement.`}</p>`;
    $('.bd',box).innerHTML=boardList(id,rank);if(rank===0)confetti()}}

/* page Classements */
function BoardPage(){
  const all=Board.all();const ids=[...GAMES.filter(g=>g.id!=='top10').map(g=>g.id),...Object.keys(all).filter(k=>k.startsWith('bt-')).sort((a,b)=>(all[b][0]?.s||0)-(all[a][0]?.s||0))];
  const v=el(`<div class="enter"><section class="band"><div class="wrap">
    <div class="sec-h"><div><h2>Classements</h2><p>Les 5 meilleurs scores de chaque jeu, avec le prénom saisi en fin de partie. Ils sont enregistrés dans ce navigateur : chaque appareil a son propre classement.</p></div></div>
    <div class="boards">${ids.map(id=>`<div class="bcard" data-id="${esc(id)}"><div class="bh"><h3>${esc(boardLabel(id))}</h3><a class="link" href="#${id.startsWith('bt-')?id:'jeu-'+id}">Jouer →</a></div>
      ${boardList(id)}</div>`).join('')}</div>
  </div></section></div>`);
  return v}

/* ============ VUE D'UN MINI-JEU ============ */
function GameView(id,tok){
  const g=GAMES.find(x=>x.id===id);if(!g)return Home();const box=el('<div></div>');let opt=g.options?store.get('opt:'+g.id,g.options.def):null;if(g.options&&!g.options.choices.some(c=>c[0]===opt))opt=g.options.def;
  let picker=null;
  const boot=skip=>{const sh=Shell({title:g.title,rounds:g.rounds,color:g.col});box.replaceChildren(sh.root);
    const go=()=>{sh.top();const pk=picker?picker.get():null;return g.run(sh,{opt,tok,artists:pk?pk.artists:null,albums:pk?pk.albums:[],replay:()=>{if(isLive(tok))boot(true)}}).catch(e=>{console.error(e);if(isLive(tok))sh.stage.innerHTML=errBox(e.message==='empty'?'Pas assez de sons ou de pochettes trouvés.':e.message==='lyrics'?'Aucune parole trouvée sur LRCLIB pour ces sons.':'La connexion a échoué.')})};
    if(skip)return go();const best=Profile.get().best[g.id]||0;
    sh.stage.innerHTML=`<div class="intro"><div><p class="q-sub">Mini-jeu · ${g.rounds} manches</p><h1>${esc(g.title)}</h1><p>${esc(g.long)}</p>
      ${g.options?`<div class="opts-row">${g.options.choices.map(([k,l])=>`<button class="seg" data-o="${k}">${esc(l)}</button>`).join('')}</div>`:'<div style="height:14px"></div>'}
      ${g.pick?'<div id="picker"></div>':''}
      <button class="btn" id="go">${I.play}Jouer</button><p class="best">Record : ${best} pts</p>${g.id!=='top10'?boardMini(g.id):''}</div><div class="ic-big">${I[g.icon]}</div></div>`;
    const segs=()=>$$('.seg',sh.stage).forEach(b=>b.classList.toggle('on',b.dataset.o===opt));segs();
    sh.stage.querySelector('.opts-row')?.addEventListener('click',e=>{const b=e.target.closest('.seg');if(b){opt=b.dataset.o;store.set('opt:'+g.id,opt);segs()}});
    const ph=$('#picker',sh.stage);if(ph)picker=artistPicker(ph,g.id);
    $('#go',sh.stage).onclick=()=>{if(picker&&picker.invalid())return picker.focus();go()}};
  boot(false);return box}
