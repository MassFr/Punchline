/* ============ ACCUEIL ============ */
const ROT=[-2.2,1.6,-1.1,2.4,-1.8,1.2,-2.6,1.9,-.9,2.1,-1.5,1];
const arm0=`<svg class="arm" viewBox="0 0 120 200" aria-hidden="true"><circle cx="100" cy="22" r="16" fill="#f4f1ff"/><circle cx="100" cy="22" r="6" fill="#0c0f3a"/><path d="M100 22 L96 140 L70 178" stroke="#f4f1ff" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="52" y="170" width="30" height="18" rx="4" fill="#ff5a36" transform="rotate(35 67 179)"/></svg>`;
const gameCard=(g,i)=>{const best=Profile.get().best[g.id];return `<a class="card" href="#jeu-${g.id}" style="--gc:${g.col};--rot:${ROT[i%ROT.length]}deg">
  <div class="ic">${I[g.icon]}</div><h3>${esc(g.title)}</h3><p>${esc(g.desc)}</p><div class="meta"><span>${best?`Record ${best} pts`:'Pas encore joué'}</span><span class="go">Jouer</span></div></a>`};
const themeCard=(t,i)=>`<a class="card theme-card" href="#bt-${t.id}" style="--gc:${t.col};--rot:${ROT[(i+3)%ROT.length]}deg"><h3>${esc(t.name)}</h3><p>${esc(t.sub)} · ${t.artists.length} artistes</p><div class="meta"><span>10 extraits</span><span class="go">Écouter</span></div></a>`;

function Home(){
  const p=Profile.get(),L=Profile.level(p.xp);const names=shuffle(ALL_ARTISTS.map(a=>a.n)).slice(0,24);
  const v=el(`<div class="enter">
  <section class="band hero"><div class="wrap"><div>
    <h1><span>Punch</span><em>line.</em><span class="sr-only"> Blindtest et jeux musicaux gratuits</span></h1>
    <p>Blindtests, mini-jeux, tierlists : rap, rock, variété, chanson française, de Piaf à aujourd’hui. Profite de tous tes classiques.</p>
    <div class="cta"><a class="btn paper" href="#blindtest">${I.blind}Lancer un blindtest</a><button class="btn" id="quick">Partie rapide</button></div>
    <div class="stats"><div><b>${GAMES.length}</b>mini-jeux</div><div><b>${ALL_THEMES.length+ALL_ARTISTS.length}</b>blindtests</div><div><b>${p.played}</b>parties jouées</div><div><b>${p.xp}</b>XP · niv. ${L.n}</div></div>
  </div>${coverWall()}</div></section>
  <div class="marquee" aria-hidden="true"><div>${[...names,...names].map(n=>`<span>${esc(n)}</span>`).join('')}</div></div>
  <section class="band"><div class="wrap"><div class="sec-h"><div><h2>Blindtest</h2><p>Un extrait se lance, tu as 20 secondes pour trouver le titre. Choisis un thème ou un artiste.</p></div><a class="link" href="#blindtest">Tous les blindtests →</a></div>
    <div class="grid">${[THEMES[0],VTHEMES[0],RTHEMES[0],THEMES[2]].map(themeCard).join('')}</div></div></section>
  <section class="band lazy" id="jeux"><div class="wrap"><div class="sec-h"><div><h2>Mini-jeux</h2><p>${GAMES.length} façons de prouver que tu connais tes classiques. Chaque jeu garde ton record.</p></div></div>
    <div class="grid">${GAMES.map(gameCard).join('')}</div></div></section>
  <section class="band"><div class="wrap"><div class="tier-promo"><div><h2>Tierlists</h2><p>Classe les légendes du rap, les groupes de rock, les monuments de la chanson ou les albums cultes de S à D. Crée les tiennes, elles restent enregistrées dans ton navigateur.</p><a class="btn" href="#tierlist">${I.tier}Ouvrir les tierlists</a></div>
    <div class="mini-tier">${[['S','#ff5a36'],['A','#ffb000'],['B','#ffe14d'],['C','#2fe39b'],['D','#4dd2ff']].map(([n,c],i)=>`<div><b style="background:${c}">${n}</b><i style="animation-delay:${-i*.4}s"></i></div>`).join('')}</div></div></div></section>
</div>`);
  fillWall(v);watchOffscreen(v);
  $('#quick',v).onclick=()=>{navTo('jeu-'+pick(GAMES).id)};
  return v}

/* ============ MUR DE POCHETTES (accueil) ============ */
const WALL_COLS=['#ff5a36','#f4f1ff','#ffb000','#2fe39b','#4dd2ff','#b388ff','#ff3d7f','#c6f432'];
const wallAlbums=()=>['albums-cultes','albums-rock','albums-chanson'].flatMap(id=>TIER_PRESETS.find(p=>p.id===id).items);
/* 1er affichage : les 18 pochettes choisies à la génération du site (déjà préchargées dans <head>) */
function coverWall(){const all=wallAlbums();let al=null;
  if(window.PL_WALL){const pick=window.PL_WALL.map(n=>all.find(x=>x[0]===n)).filter(Boolean);window.PL_WALL=null;if(pick.length===18)al=pick}
  al=al||shuffle(all).slice(0,18);const cols=[al.slice(0,6),al.slice(6,12),al.slice(12,18)];
  const tile=([n,a,p],i)=>`<div class="tile-c" style="--tc:${WALL_COLS[(n.length+i)%WALL_COLS.length]}"><span>${esc(n)}<small>${esc(a)}</small></span>${p?`<img src="${esc(ART(p,300))}" alt="${esc(n+' — '+a)}" decoding="async" width="300" height="300">`:''}</div>`;
  return `<div class="wall" aria-hidden="true"><div class="wall-in">${cols.map(c=>`<div class="col">${[...c,...c].map(tile).join('')}</div>`).join('')}</div></div>`}
/* mur : un cran toutes les 2,8 s, rien ne bouge entre deux (pas de redessin continu) */
function watchOffscreen(v){const wall=$('.wall',v),mq=$('.marquee',v);let vis=true,hover=false;
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.target===wall)vis=e.isIntersecting;else e.target.classList.toggle('paused',!e.isIntersecting)}),{rootMargin:'80px'});
  if(wall)io.observe(wall);if(mq)io.observe(mq);
  if(!wall||matchMedia('(prefers-reduced-motion:reduce)').matches)return onCleanup(()=>io.disconnect());
  wall.onpointerenter=()=>hover=true;wall.onpointerleave=()=>hover=false;
  const cols=$$('.col',wall).map((c,i)=>({c,down:i===1,k:0}));const STEP=100/12;
  const set=(o,k,anim)=>{o.c.classList.toggle('mv',anim);o.c.style.transform=`translate3d(0,${o.down?-50+k*STEP:-k*STEP}%,0)`};
  cols.forEach(o=>{set(o,0,false);o.c.addEventListener('transitionend',()=>{if(o.k>=6){o.k=0;set(o,0,false)}})});
  const tick=()=>{if(!vis||hover||document.hidden)return;cols.forEach((o,i)=>setTimeout(()=>{o.k++;set(o,o.k,true)},i*140))};
  const t=setInterval(tick,2800);onCleanup(()=>{clearInterval(t);io.disconnect()})}
function fillWall(v){$$('.wall img',v).forEach(im=>{const ok=()=>im.parentNode.classList.add('ok');if(im.complete&&im.naturalWidth)ok();else im.addEventListener('load',ok,{once:true})})}

/* ============ BLINDTEST : liste ============ */
function BlindList(){
  const v=el(`<div class="enter"><section class="band"><div class="wrap">
    <div class="sec-h"><div><h2>Blindtest</h2><p>Crée ton propre blindtest avec les artistes et albums de ton choix, ou lance un des ${ALL_THEMES.length} thèmes : rap, variété, rock et chanson française.</p></div></div>
    <div class="builder"><div><h3>Crée ton blindtest</h3><p class="q-sub">Tape un nom pour voir les suggestions. Ajoute autant d’artistes que tu veux (rap, variété, rock, ou n’importe quel nom), puis des albums si tu veux cibler.</p></div>
      <div id="bpick"></div>
      <div class="opts-row" id="brd"><button class="seg" data-r="10">10 sons</button><button class="seg" data-r="20">20 sons</button><button class="seg" data-r="50">50 sons</button><button class="seg" data-r="0">Tous</button></div>
      <button class="btn" id="bgo">${I.play}Lancer mon blindtest</button></div>
    <h3 style="margin:44px 0 18px">Rap · thèmes</h3><div class="grid th">${THEMES.map(themeCard).join('')}</div>
    <h3 style="margin:44px 0 18px">Variété française · 1990 → 2026</h3><div class="grid th">${VTHEMES.map(themeCard).join('')}</div>
    <h3 style="margin:44px 0 18px">Rock · 1980 → 2026</h3><div class="grid th">${RTHEMES.map(themeCard).join('')}</div>
    <h3 style="margin:44px 0 18px">Chanson française · les monuments</h3><div class="grid th">${CTHEMES.map(themeCard).join('')}</div>
    <div class="art-index"><h2>Blindtest par artiste</h2><p class="q-sub">Toute la discographie d’un artiste, en un clic.</p>
    ${[['Rap',ARTISTS],['Variété française',VARIETE],['Rock',ROCK],['Chanson française',CHANSON]].map(([g,l])=>`<h3>${g}</h3><div class="art-links">${[...l].sort((a,b)=>a.n.localeCompare(b.n,'fr')).map(a=>`<a href="#bt-a-${slug(a.n)}">${esc(a.n)}</a>`).join('')}</div>`).join('')}</div>
  </div></section></div>`);
  const st=store.get('pick:btcustom',{sel:[],albums:[]});st.mode='choix';store.set('pick:btcustom',st);
  const picker=artistPicker($('#bpick',v),'btcustom');
  let rounds=store.get('btcrounds',10);const segs=()=>$$('#brd .seg',v).forEach(b=>b.classList.toggle('on',+b.dataset.r===rounds));segs();
  $('#brd',v).onclick=e=>{const b=e.target.closest('.seg');if(b){rounds=+b.dataset.r;store.set('btcrounds',rounds);segs()}};
  $('#bgo',v).onclick=()=>{const pk=picker.get();if(!pk)return picker.focus();store.set('btcustom',{...pk,rounds});navTo('bt-custom')};
  return v}

/* ============ PARTAGE D'UN BLINDTEST PERSO ============ */
const shareEnc=o=>btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const shareDec=x=>JSON.parse(decodeURIComponent(escape(atob(x.replace(/-/g,'+').replace(/_/g,'/')))));
const shareUrl=c=>SITE_URL+'blindtest/perso/?s='+shareEnc({a:c.artists,al:(c.albums||[]).map(a=>[a.id,a.name,a.artist||'']),r:c.rounds??10});
function readShared(){const m=routeQuery(curRoute()).match(/[?&]s=([^&]+)/);if(!m)return;
  try{const o=shareDec(m[1]);if(o&&Array.isArray(o.a)&&o.a.length)store.set('btcustom',{artists:o.a.slice(0,40).map(String),albums:(o.al||[]).slice(0,40).map(x=>({id:x[0],name:String(x[1]),artist:String(x[2]||'')})),rounds:Number.isFinite(+o.r)?+o.r:10})}catch(e){console.warn(e)}
  navTo('bt-custom',{replace:true,silent:true})}
async function shareBlind(c){const url=shareUrl(c),text='Mon blindtest Punchline : '+c.artists.slice(0,5).join(', ')+(c.artists.length>5?'…':'');
  if(navigator.share){try{await navigator.share({title:'Blindtest Punchline',text,url});return}catch(e){if(e&&e.name==='AbortError')return}}
  try{await navigator.clipboard.writeText(url);toast('Lien copié : envoie-le à tes amis')}catch{prompt('Copie ce lien :',url)}}

/* ============ BLINDTEST : partie ============ */
function btConfig(id){if(id==='custom'){const c=store.get('btcustom',null);if(!c||!c.artists||!c.artists.length)return null;
    const nm=c.artists.length===1?c.artists[0]:c.artists.slice(0,3).join(', ')+(c.artists.length>3?' +'+(c.artists.length-3):'');
    return{id:'custom',name:nm,sub:'Ton blindtest'+(c.albums&&c.albums.length?' · '+c.albums.length+' album'+(c.albums.length>1?'s':''):''),artists:c.artists,albums:c.albums||[],col:'#7cf0b0',custom:true,single:false,rounds:c.rounds}}
  if(id.startsWith('a-')){const a=ALL_ARTISTS.find(x=>slug(x.n)===id.slice(2));if(!a)return null;
    return{id,name:a.n,sub:a.v?'Blindtest variété':a.rk?'Blindtest rock':a.ch?'Blindtest chanson française':'Blindtest rap',artists:[a.n],col:ALL_THEMES[ALL_ARTISTS.indexOf(a)%ALL_THEMES.length].col,single:true}}
  const t=ALL_THEMES.find(x=>x.id===id);return t?{...t,single:false}:null}

function BlindGame(id,tok){
  if(id==='custom')readShared();
  const cfg=btConfig(id);if(!cfg){setTimeout(()=>navTo(id==='custom'?'blindtest':'',{replace:true}));return el('<div></div>')}const box=el('<div></div>');let mode=store.get('btmode','choix');let rounds=cfg.single?store.get('btrounds',10):cfg.custom?(cfg.rounds??10):10;let selAlbums=cfg.single?store.get('btalb:'+cfg.id,[]):[];
  const boot=skip=>{const sh=Shell({title:'Blindtest · '+cfg.name,rounds:10,color:cfg.col});box.replaceChildren(sh.root);
    const go=()=>(sh.top(),runBlind(sh,cfg.custom?cfg:{...cfg,albums:selAlbums},mode,tok,()=>{if(isLive(tok))boot(true)},rounds||9999).catch(e=>{console.error(e);if(isLive(tok))sh.stage.innerHTML=errBox('La connexion a échoué.')}));
    if(skip)return go();const best=Profile.get().best['bt-'+cfg.id]||0;
    sh.stage.innerHTML=`<div class="intro"><div><p class="q-sub">${esc(cfg.sub)}</p><h1>${esc(cfg.name)}</h1>
      <p>${cfg.custom?`${rounds||'Tous les'} extraits piochés chez ${esc(cfg.artists.join(', '))}${cfg.albums.length?` (albums : ${esc(cfg.albums.map(a=>a.name).join(', '))})`:''}. <a class="link" href="#blindtest">Modifier</a>`:cfg.single?`Toute la discographie de ${esc(cfg.name)} : albums, EP, singles. <b id="cnt">Recherche des titres…</b>`:`10 extraits${cfg.years?` sortis entre ${cfg.years[0]} et ${Math.min(cfg.years[1],new Date().getFullYear())}`:''}, piochés chez ${esc(shuffle(cfg.artists).slice(0,5).join(', '))} et ${Math.max(0,cfg.artists.length-5)} autres. Trouve le titre ; en saisie libre, le bon artiste rapporte aussi des points.`}</p>
      <div class="opts-row" id="md"><button class="seg" data-m="choix">4 choix</button><button class="seg" data-m="saisie">Saisie libre</button></div>
      ${cfg.single?`<div class="pick-box" id="abox" style="margin:-8px 0 22px"><p class="pick-step"><b>♪</b>Albums <span>facultatif · sinon toute la discographie</span></p><div class="pick-chips" id="abc"></div><div class="ac"><input type="text" id="iab" autocomplete="off" spellcheck="false" placeholder="Tape un titre d’album…" aria-label="Choisir un album"><ul class="sugg"></ul></div></div>`:''}
      ${cfg.single?`<div class="opts-row" id="rd" style="margin-top:-12px"><button class="seg" data-r="10">10 sons</button><button class="seg" data-r="20">20 sons</button><button class="seg" data-r="50">50 sons</button><button class="seg" data-r="0">Tous ses sons</button></div>`:''}
      <div class="go-row"><button class="btn" id="go">${I.play}Lancer</button>${cfg.custom?'<button class="btn ghost" id="share" type="button">Partager ce blindtest</button>':''}</div><p class="best">Record : ${best} pts · casque conseillé</p>${boardMini('bt-'+cfg.id)}</div>
      <div class="fan">${(cfg.single?[cfg.name,cfg.name,cfg.name]:shuffle(cfg.artists).slice(0,3)).map((n,i)=>`<div class="tile-c" style="--tc:${[cfg.col,'#f4f1ff','#ff5a36'][i]};--r:${[-12,0,12][i]}deg"><span>${esc(n)}<small>${esc(cfg.name)}</small></span></div>`).join('')}</div></div>`;
    const segs=()=>{$$('#md .seg',sh.stage).forEach(b=>b.classList.toggle('on',b.dataset.m===mode));$$('#rd .seg',sh.stage).forEach(b=>b.classList.toggle('on',+b.dataset.r===rounds))};segs();
    $('#md',sh.stage).onclick=e=>{const b=e.target.closest('.seg');if(b){mode=b.dataset.m;store.set('btmode',mode);segs()}};
    const rd=$('#rd',sh.stage);if(rd)rd.onclick=e=>{const b=e.target.closest('.seg');if(b){rounds=+b.dataset.r;store.set('btrounds',rounds);segs()}};
    if(cfg.single){const ab=$('#abox',sh.stage),inp=$('#iab',ab),ul=$('.sugg',ab),chips=$('#abc',ab);let items=[],act=-1;
      const paintA=()=>{chips.innerHTML=selAlbums.map((a,i)=>`<span class="pchip alb">${a.art?`<img src="${esc(a.art)}" alt="">`:''}${esc(a.name)}<button data-ra="${i}" aria-label="Retirer">×</button></span>`).join('');store.set('btalb:'+cfg.id,selAlbums)};
      const show=async()=>{const q=norm(inp.value);const l=(await API.albumsList(cfg.artists[0]).catch(()=>[])).filter(a=>!selAlbums.some(x=>x.id===a.id));if(norm(inp.value)!==q)return;
        items=(q?l.filter(a=>norm(a.name).includes(q)).sort((a,b)=>(norm(b.name).startsWith(q))-(norm(a.name).startsWith(q))):l).slice(0,8);act=items.length?0:-1;
        ul.innerHTML=items.map((a,i)=>`<li data-i="${i}" class="${i===act?'on':''}">${a.art?`<img src="${esc(a.art.replace('600x600bb','100x100bb'))}" alt="">`:''}<span>${esc(a.name)}</span><small>${a.y||''}${a.tc?' · '+a.tc+' titres':''}</small></li>`).join('')||(q?'<li class="none">Aucun album trouvé</li>':'');ul.classList.add('open')};
      const pickI=i=>{const a=items[i];selAlbums.push({id:a.id,name:a.name,art:a.art&&a.art.replace('600x600bb','100x100bb')});inp.value='';ul.classList.remove('open');paintA()};
      inp.addEventListener('input',show);inp.addEventListener('click',show);inp.addEventListener('focus',show);inp.addEventListener('blur',()=>setTimeout(()=>ul.classList.remove('open'),140));
      ul.addEventListener('mousedown',e=>{const li=e.target.closest('li[data-i]');if(li){e.preventDefault();pickI(+li.dataset.i)}});
      inp.addEventListener('keydown',e=>{if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(!items.length)return;act=(act+(e.key==='ArrowDown'?1:-1)+items.length)%items.length;$$('li[data-i]',ul).forEach((l,i)=>l.classList.toggle('on',i===act))}
        else if(e.key==='Enter'){e.preventDefault();if(act>=0&&items[act])pickI(act)}else if(e.key==='Escape')ul.classList.remove('open')});
      chips.onclick=e=>{const b=e.target.closest('[data-ra]');if(b){selAlbums.splice(+b.dataset.ra,1);paintA()}};paintA()}
    if(cfg.single)API.discography(cfg.artists[0],(d,t)=>{const c=$('#cnt',sh.stage);if(c)c.textContent=`Lecture des albums… ${d}/${t}`}).then(l=>{const c=$('#cnt',sh.stage);if(c)c.textContent=`${l.length} titres avec extrait trouvés.`;
      const all=$('#rd [data-r="0"]',sh.stage);if(all)all.textContent=`Tous ses sons (${l.length})`}).catch(()=>{});
    $('#go',sh.stage).onclick=go;const shb=$('#share',sh.stage);if(shb)shb.onclick=()=>shareBlind(cfg)};
  boot(false);return box}

function askTyped(sh,box,s,sec,single){return new Promise(res=>{
  box.innerHTML=`<form class="answer"><input placeholder="Titre du son…" autocomplete="off" spellcheck="false" aria-label="Titre du son"><button class="btn">Valider</button><button type="button" class="btn ghost skip">Passer</button></form><div class="feedback" id="hint"></div>`;
  const f=$('form',box),inp=$('input',box),hint=$('#hint',box);let done=false,artist=false;inp.focus({preventScroll:true});
  const fin=ok=>{if(done)return;done=true;const rem=sh.timer.stop();inp.disabled=true;$$('button',box).forEach(b=>b.disabled=true);res({ok,rem,artist})};
  f.onsubmit=e=>{e.preventDefault();const val=inp.value;if(!val.trim())return;
    if(fuzzy(val,s.t))return fin(true);
    if(!single&&!artist&&fuzzy(val,s.q||s.a)){artist=true;hint.className='feedback ok';hint.textContent='Bon artiste ! Et le titre ?';inp.value='';return}
    inp.classList.remove('shake');void inp.offsetWidth;inp.classList.add('shake');inp.select()};
  $('.skip',box).onclick=()=>fin(false);sh.timer.start(sec,()=>fin(false))})}

async function runBlind(sh,cfg,mode,tok,replay,N=10){
  sh.stage.innerHTML=loader();
  let pool=cfg.custom?(cfg.artists.length===1&&!(cfg.albums||[]).length?(await API.discography(cfg.artists[0],(d,n)=>{const lp=$('.lp',sh.stage);if(lp)lp.textContent=`Lecture des albums… ${d}/${n}`})).map(s=>({...s,q:cfg.artists[0]})):await poolFor({artists:cfg.artists,albums:cfg.albums},sh))
    :cfg.single&&cfg.albums&&cfg.albums.length?(await Promise.all(cfg.albums.map(a=>API.album(a.id).then(l=>l.filter(t=>t.p).map(t=>({...t,q:cfg.artists[0],al:a.name}))).catch(()=>[])))).flat()
    :cfg.single?(await API.discography(cfg.artists[0],(d,n)=>{const lp=$('.lp',sh.stage);if(lp)lp.textContent=`Lecture des albums… ${d}/${n}`})).map(s=>({...s,q:cfg.artists[0]}))
    :await API.pool(shuffle(cfg.artists).slice(0,cfg.years?12:9),(d,n)=>{const lp=$('.lp',sh.stage);if(lp)lp.textContent=`Chargement des sons… ${d}/${n}`});
  if(cfg.years){const f=pool.filter(s=>s.y&&s.y>=cfg.years[0]&&s.y<=cfg.years[1]);if(f.length>=6)pool=f}
  if(!isLive(tok))return;pool=pool.filter(s=>s.p);
  if(pool.length<6){sh.stage.innerHTML=errBox('Pas assez d’extraits trouvés pour ce blindtest.');return}
  const byA={};for(const s of shuffle(pool))(byA[s.q]=byA[s.q]||[]).push(s);
  const keys=shuffle(Object.keys(byA)),picks=[];for(let k=0;picks.length<Math.min(N+4,pool.length)&&k<5000;k++){const arr=byA[keys[k%keys.length]];if(arr.length)picks.push(arr.shift())}
  const R=Math.min(N,pool.length);sh.setRounds(R);const lines=[];let r=0;
  for(const s of picks){if(r>=R||!isLive(tok))break;
    sh.stage.innerHTML=`<div class="q"><div class="bt-card" style="--gc:${cfg.col}"><div class="bt-flip"><div class="bt-front"><b>?</b><div class="eq">${'<i></i>'.repeat(7)}</div></div><div class="bt-back"><span class="ph-t"></span><img alt=""></div></div></div>
      <div><p class="q-sub">Extrait ${r+1} sur ${R} — ${cfg.single||(cfg.custom&&cfg.artists.length===1)?'quel est ce son ?':'quel est ce son, et de qui ?'}</p><div class="box" style="margin-top:18px"></div><div class="rv"></div></div></div>`;
    const q=$('.q',sh.stage),deck=$('.bt-card',sh.stage),bx=$('.box',sh.stage),rv=$('.rv',sh.stage);$('.bt-back img',sh.stage).src=s.art;
    try{await Player.play(s.p,rand(8))}catch{continue}
    if(!isLive(tok))return;r++;sh.round(r);deck.classList.add('play');q.classList.add('play');
    const res=mode==='choix'?await askChoices(sh,bx,makeOpts(s,pool,x=>x.t,cfg.single||(cfg.custom&&cfg.artists.length===1)?null:x=>x.q||x.a),20):await askTyped(sh,bx,s,20,cfg.single);
    if(!isLive(tok))return;
    const pts=res.ok?Math.round(50+50*res.rem):(res.artist?25:0);sh.add(pts);$('.ph-t',deck).innerHTML=`${esc(s.t)}<small>${esc(s.q||s.a)}</small>`;deck.classList.add('shown');
    rv.innerHTML=`<div class="feedback ${pts?'ok':'ko'}">${res.ok?(res.rem>.7?say('fast'):say('ok')):res.artist?'Juste l’artiste':res.i===-1?say('late'):say('ko')}</div>
      <div class="reveal">${s.art?`<img src="${esc(s.art)}" alt="">`:''}<div><b>${esc(s.t)}</b><span>${esc(s.a)} · ${esc(s.al)}${s.y?' · '+s.y:''}</span></div></div>`;
    lines.push({img:s.art,html:`<b>${esc(s.t)}</b><br><small style="color:var(--mute)">${esc(s.a)}</small>`,k:pts?'+'+pts:'raté',ok:pts>0});
    await nextBtn(rv,3800,r>=R?'Voir le score':'Suivant')}
  if(!isLive(tok))return;
  if(!r){sh.stage.innerHTML=errBox('Les extraits audio ne se lancent pas.');return}
  showResults(sh,{id:'bt-'+cfg.id,score:sh.score,max:r*100,lines,replay})}
