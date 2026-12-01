/* ============ TIERLISTS (sauvegarde locale) ============ */
const TIER_COLS=['#ff5a36','#ffb000','#ffe14d','#2fe39b','#4dd2ff','#b388ff','#ff3d7f'];
const uid=()=>Math.random().toString(36).slice(2,9);
const Tiers={all(){return store.get('tiers',[])},get(id){return this.all().find(t=>t.id===id)},
  save(m){m.upd=Date.now();const a=this.all().filter(t=>t.id!==m.id);a.unshift(m);if(!store.set('tiers',a))toast('Stockage du navigateur plein')},
  del(id){store.set('tiers',this.all().filter(t=>t.id!==id))}};
const blankTiers=()=>['S','A','B','C','D'].map((n,i)=>({n,c:TIER_COLS[i],items:[]}));
function fromPreset(p){return{id:uid(),name:p.name,preset:p.id,tiers:blankTiers(),
  pool:p.items.map(x=>Array.isArray(x)?{id:uid(),label:`${x[0]} — ${x[1]}`,q:`${x[1]} ${x[0]}`,al:x[0],img:ART(x[2],300)}:{id:uid(),label:x,img:null,ar:1})}}

function TierHome(){
  const mine=Tiers.all();const fmt=t=>new Date(t).toLocaleDateString('fr-FR',{day:'numeric',month:'short'});
  const v=el(`<div class="enter"><section class="band"><div class="wrap">
    <div class="sec-h"><div><h2>Tierlists</h2><p>Classe tes artistes et tes albums de S à D. Tout reste enregistré dans ce navigateur, sans compte.</p></div><button class="btn" id="new">+ Nouvelle tierlist</button></div>
    <h3 style="margin:10px 0 18px">Modèles</h3>
    <div class="grid">${TIER_PRESETS.map((p,i)=>`<a class="card" href="#tier-p-${p.id}" style="--gc:${TIER_COLS[i]};--rot:${ROT[i]}deg"><div class="ic">${I.tier}</div><h3>${esc(p.name)}</h3><p>${p.items.length} ${p.kind==='album'?'albums avec pochettes':'artistes'}</p><div class="meta"><span>Modèle</span><span class="go">Classer</span></div></a>`).join('')}</div>
    <h3 style="margin:44px 0 18px">Mes tierlists</h3>
    ${mine.length?`<div class="tl-list">${mine.map(t=>`<a class="tl-row" href="#tier-m-${t.id}"><b>${esc(t.name)}</b><span>${t.tiers.reduce((n,x)=>n+x.items.length,0)} classés · ${t.pool.length} restants · ${fmt(t.upd)}</span></a>`).join('')}</div>`:'<p class="q-sub">Aucune pour l’instant. Ouvre un modèle ou crée une liste vide : elle apparaîtra ici dès ton premier classement.</p>'}
  </div></section></div>`);
  $('#new',v).onclick=()=>{const m={id:uid(),name:'Ma tierlist',tiers:blankTiers(),pool:[]};Tiers.save(m);navTo('tier-m-'+m.id)};
  return v}

function TierEdit(key){
  let m;if(key.startsWith('m-'))m=Tiers.get(key.slice(2));else{const p=TIER_PRESETS.find(x=>x.id===key.slice(2));if(p)m=fromPreset(p)}
  if(!m)return TierHome();let saved=key.startsWith('m-');
  const v=el(`<div class="enter"><section class="band"><div class="wrap">
    <div class="tl-bar"><a class="back" href="#tierlist" aria-label="Retour">${I.back}</a><input class="tl-name" value="${esc(m.name)}" aria-label="Nom de la tierlist">
      <button class="btn sm ghost" id="copy">Copier en texte</button><button class="btn sm ghost" id="reset">Tout remettre</button><button class="btn sm ghost" id="addt">+ Rang</button><button class="btn sm ghost" id="del" ${saved?'':'hidden'}>Supprimer</button></div>
    <div class="tiers"></div>
    <div class="pool-h"><h3>À classer <span class="q-sub" id="cnt"></span></h3>
      <div class="addbox"><input id="txt" placeholder="Ajouter un nom…" aria-label="Ajouter un élément"><button class="btn sm" id="addx">Ajouter</button><input id="srch" placeholder="Chercher un album…" aria-label="Chercher un album"><button class="btn sm paper" id="go">Chercher</button></div></div>
    <div class="found"></div><div class="drop pool" data-z="pool"></div>
    <p class="q-sub" style="margin-top:14px">Glisse les cartes dans les rangs. Clique sur une lettre de rang pour la renommer.</p></div></section></div>`);
  const tiersEl=$('.tiers',v),poolEl=$('.pool',v);
  const save=()=>{m.name=$('.tl-name',v).value.trim()||'Ma tierlist';Tiers.save(m);if(!saved){saved=true;navTo('tier-m-'+m.id,{replace:true,silent:true});$('#del',v).hidden=false}};
  const chip=it=>`<div class="tchip ${it.img?'img':''}" data-id="${it.id}" title="${esc(it.label)}">${it.img?`<img src="${esc(it.img)}" alt="${esc(it.label)}" draggable="false">${it.ar?`<b class="cap">${esc(it.label)}</b>`:''}`:esc(it.label)}<button class="x" data-del aria-label="Retirer">×</button></div>`;
  const paint=()=>{tiersEl.innerHTML=m.tiers.map((t,i)=>`<div class="tier" style="--tc:${t.c}"><div class="tier-lab" contenteditable="true" spellcheck="false" data-ti="${i}">${esc(t.n)}</div><div class="drop" data-z="${i}">${t.items.map(chip).join('')}</div></div>`).join('');
    poolEl.innerHTML=m.pool.map(chip).join('');$('#cnt',v).textContent=m.pool.length?`· ${m.pool.length}`:'· tout est classé'};
  const zoneArr=z=>z==='pool'?m.pool:m.tiers[+z].items;
  const findItem=id=>{for(const z of ['pool',...m.tiers.map((_,i)=>String(i))]){const a=zoneArr(z),i=a.findIndex(x=>x.id===id);if(i>=0)return{a,i}}};
  paint();

  // pochettes des modèles "albums"
  (async()=>{for(const it of m.pool.concat(...m.tiers.map(t=>t.items)).filter(x=>x.q&&!x.img)){
    const ck=store.get('alb:'+norm(it.q));if(ck){it.img=ck}else{try{const r=await API.searchAlbums(it.q,6);const best=r.find(x=>norm(x.name).startsWith(norm(it.al)))||r.find(x=>norm(x.name).includes(norm(it.al)));
      if(best){it.img=best.art;store.set('alb:'+norm(it.q),best.art)}}catch{}await sleep(250)}
    if(it.img&&v.isConnected){const c=$(`.tchip[data-id="${it.id}"]`,v);if(c)c.outerHTML=chip(it)}}if(saved)Tiers.save(m)})();

  // pochettes des modèles "artistes"
  (async()=>{for(const it of m.pool.concat(...m.tiers.map(t=>t.items)).filter(x=>x.ar&&!x.img)){
    try{it.img=await API.artistCover(it.label)}catch{}
    if(it.img&&v.isConnected){const c=$(`.tchip[data-id="${it.id}"]`,v);if(c)c.outerHTML=chip(it)}}if(saved)Tiers.save(m)})();

  // glisser-déposer
  let d=null;
  v.addEventListener('pointerdown',e=>{const c=e.target.closest('.tchip');if(!c||e.target.closest('[data-del]'))return;e.preventDefault();
    const r=c.getBoundingClientRect();d={c,id:c.dataset.id,x0:e.clientX,y0:e.clientY,ox:e.clientX-r.left,oy:e.clientY-r.top,on:false,pid:e.pointerId};c.setPointerCapture(e.pointerId)});
  /* défilement auto quand on glisse près du haut ou du bas de l'écran (téléphone : rangs hors écran) */
  let asRaf=0,lastPt=null;const autoScroll=()=>{asRaf=0;if(!d||!d.on||!lastPt)return;const top=($('.top')?.offsetHeight||0)+70,bot=innerHeight-(matchMedia('(max-width:600px)').matches?150:80);
    const y=lastPt.clientY;const v=y<top?-Math.min(22,(top-y)/3+4):y>bot?Math.min(22,(y-bot)/3+4):0;if(v){scrollBy(0,v);move(lastPt)}if(v)asRaf=requestAnimationFrame(autoScroll)};
  onCleanup(()=>cancelAnimationFrame(asRaf));
  v.addEventListener('pointermove',e=>{if(!d||e.pointerId!==d.pid)return;lastPt={clientX:e.clientX,clientY:e.clientY,pointerId:e.pointerId};move(lastPt);if(d&&d.on&&!asRaf)asRaf=requestAnimationFrame(autoScroll)});
  const move=e=>{if(!d)return;
    if(!d.on){if(Math.hypot(e.clientX-d.x0,e.clientY-d.y0)<5)return;d.on=true;d.g=d.c.cloneNode(true);d.g.classList.add('drag-ghost');d.g.style.width=d.c.offsetWidth+'px';document.body.append(d.g);d.c.classList.add('ghost-src');d.ph=el('<div class="ph"></div>')}
    d.g.style.transform=`translate3d(${e.clientX-d.ox}px,${e.clientY-d.oy}px,0) rotate(-4deg) scale(1.08)`;
    const t=document.elementFromPoint(e.clientX,e.clientY),z=t&&t.closest('.drop');$$('.drop.over',v).forEach(x=>x!==z&&x.classList.remove('over'));
    if(!z){d.ph.remove();d.z=null;return}z.classList.add('over');d.z=z;
    const cs=[...z.querySelectorAll('.tchip')].filter(x=>x!==d.c);let before=null;
    for(const x of cs){const r=x.getBoundingClientRect();if(e.clientY<r.top||(e.clientY<=r.bottom&&e.clientX<r.left+r.width/2)){before=x;break}}
    if(before)z.insertBefore(d.ph,before);else z.append(d.ph)};
  const end=e=>{if(!d||e.pointerId!==d.pid)return;const s=d;d=null;if(!s.on)return;s.g.remove();$$('.drop.over',v).forEach(x=>x.classList.remove('over'));
    if(s.z){const nextChip=s.ph.nextElementSibling;const f=findItem(s.id);const [it]=f.a.splice(f.i,1);const arr=zoneArr(s.z.dataset.z);
      let idx=nextChip?arr.findIndex(x=>x.id===nextChip.dataset.id):arr.length;if(idx<0)idx=arr.length;arr.splice(idx,0,it);save()}
    s.ph.remove();paint()};
  v.addEventListener('pointerup',end);v.addEventListener('pointercancel',end);

  v.addEventListener('click',e=>{const x=e.target.closest('[data-del]');if(!x)return;const f=findItem(x.closest('.tchip').dataset.id);if(f){f.a.splice(f.i,1);save();paint()}});
  tiersEl.addEventListener('focusout',e=>{const l=e.target.closest('.tier-lab');if(!l)return;m.tiers[+l.dataset.ti].n=l.textContent.trim().slice(0,14)||'?';save()});
  tiersEl.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.closest('.tier-lab')){e.preventDefault();e.target.blur()}});
  $('.tl-name',v).addEventListener('change',save);
  $('#addt',v).onclick=()=>{m.tiers.push({n:String.fromCharCode(65+m.tiers.length),c:TIER_COLS[m.tiers.length%TIER_COLS.length],items:[]});save();paint()};
  $('#reset',v).onclick=()=>{m.tiers.forEach(t=>{m.pool.push(...t.items);t.items=[]});save();paint()};
  $('#copy',v).onclick=()=>navigator.clipboard.writeText(m.name+'\n'+m.tiers.map(t=>`${t.n} : ${t.items.map(i=>i.label).join(', ')||'—'}`).join('\n')).then(()=>toast('Tierlist copiée'),()=>toast('Copie impossible'));
  const del=$('#del',v);let arm=false;del.onclick=()=>{if(!arm){arm=true;del.textContent='Confirmer la suppression';setTimeout(()=>{arm=false;del.textContent='Supprimer'},3000);return}Tiers.del(m.id);navTo('tierlist')};
  const addTxt=()=>{const i=$('#txt',v);const t=i.value.trim();if(!t)return;m.pool.push({id:uid(),label:t,img:null});i.value='';save();paint()};
  $('#addx',v).onclick=addTxt;$('#txt',v).onkeydown=e=>{if(e.key==='Enter')addTxt()};
  const found=$('.found',v);
  const srch=async()=>{const q=$('#srch',v).value.trim();if(!q)return;found.innerHTML='<span class="q-sub">Recherche…</span>';
    try{const r=await API.searchAlbums(q,14);found.innerHTML=r.length?r.map((a,i)=>`<button data-i="${i}" title="${esc(a.name+' — '+a.artist)}"><img src="${esc(a.art)}" alt="${esc(a.name)}"></button>`).join(''):'<span class="q-sub">Aucun album trouvé.</span>';
      found.onclick=e=>{const b=e.target.closest('button');if(!b)return;const a=r[+b.dataset.i];m.pool.push({id:uid(),label:`${a.name} — ${a.artist}`,img:a.art});b.remove();save();paint();toast('Ajouté à « À classer »')}}
    catch{found.innerHTML='<span class="q-sub">Recherche impossible (connexion ?).</span>'}};
  $('#go',v).onclick=srch;$('#srch',v).onkeydown=e=>{if(e.key==='Enter')srch()};
  return v}
