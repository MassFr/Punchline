/* ============ OUTILS ============ */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rand=n=>Math.floor(Math.random()*n);
const pick=a=>a[rand(a.length)];
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=rand(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const el=html=>{const t=document.createElement('template');t.innerHTML=html.trim();return t.content.firstElementChild};
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'')
  .replace(/\(.*?\)|\[.*?\]/g,' ').replace(/\b(feat|ft)\b.*$/,' ').replace(/[^a-z0-9]+/g,' ').trim();
const baseTitle=s=>norm(String(s).replace(/\s-\s.*$/,''));
const slug=s=>norm(s).replace(/ /g,'-');
function lev(a,b){const m=a.length,n=b.length;if(!m)return n;if(!n)return m;let p=Array.from({length:n+1},(_,i)=>i);
  for(let i=1;i<=m;i++){const c=[i];for(let j=1;j<=n;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[n]}
function fuzzy(input,target){const a=norm(input),b=baseTitle(target)||norm(target);if(!a||!b)return false;if(a===b)return true;
  if(a.replace(/ /g,'')===b.replace(/ /g,''))return true;
  const d=lev(a,b);return b.length>=4&&d/Math.max(a.length,b.length)<=0.22}
const store={get(k,d){try{const v=localStorage.getItem('pl:'+k);return v?JSON.parse(v):d}catch{return d}},
  set(k,v){try{localStorage.setItem('pl:'+k,JSON.stringify(v));return true}catch{return false}}};
/* cache des sons : si le stockage est plein, on vide l'ancien cache (jamais les tierlists ni le profil) */
function cacheSet(k,v){if(store.set(k,v))return;try{Object.keys(localStorage).filter(x=>/^pl:(s\d?|al|alb|full\d?|ac):/.test(x)).forEach(x=>localStorage.removeItem(x))}catch{}store.set(k,v)}
function toast(msg){$$('.toast').forEach(t=>t.remove());const t=el(`<div class="toast">${esc(msg)}</div>`);document.body.append(t);setTimeout(()=>t.remove(),2300)}

/* toute erreur inattendue s'affiche au lieu de laisser un écran vide */
window.addEventListener('error',e=>{const app=document.getElementById('app');if(app){app.classList.remove('leave');if(!app.children.length||app.querySelector('.nojs'))app.innerHTML=`<section class="band"><div class="wrap err"><h3>Le site a rencontré une erreur</h3><p>${String(e.message||'').replace(/[<>&]/g,'')}</p></div></section>`}});

/* ============ PROFIL LOCAL (pas de compte) ============ */
const LEVELS=['Auditeur','Freestyleur','Kickeur','Mixtapeur','Disque d’or','Platine','Diamant','Classique','Légende'];
const Profile={
  get(){return store.get('profile',{xp:0,played:0,best:{}})},
  level(xp){const l=Math.floor(Math.sqrt(xp/150));return{n:l+1,name:LEVELS[Math.min(l,LEVELS.length-1)],from:150*l*l,to:150*(l+1)*(l+1)}},
  record(id,score,xpGain){const p=this.get();const prev=p.best[id]||0;const rec=score>prev;if(rec)p.best[id]=score;p.xp+=Math.max(10,Math.round(xpGain));p.played++;store.set('profile',p);paintLevel();return{rec,prev,p}}
};
function paintLevel(){const p=Profile.get(),L=Profile.level(p.xp);const b=$('#lvl');if(b)b.innerHTML=`<b>${L.n}</b><span>${esc(L.name)}</span>`}

/* ============ API MUSIQUE (iTunes Search, JSONP ; repli Deezer) ============ */
const API=(()=>{
  const mem=new Map();let active=0,n=0;const q=[];
  const run=fn=>new Promise((res,rej)=>{q.push({fn:()=>fn().catch(async e=>{await sleep(2500);return fn()}),res,rej});pump()});
  function pump(){while(active<3&&q.length){const j=q.shift();active++;j.fn().then(j.res,j.rej).finally(()=>{active--;pump()})}}
  function jsonp(url,ms=12000){return new Promise((res,rej)=>{const cb='__pl'+(++n);const s=document.createElement('script');
    const clean=()=>{clearTimeout(t);try{delete window[cb]}catch{window[cb]=undefined}s.remove()};
    const t=setTimeout(()=>{clean();window[cb]=()=>{};rej(new Error('timeout'))},ms);
    window[cb]=d=>{clean();res(d)};s.onerror=()=>{clean();rej(new Error('network'))};
    s.src=url+(url.includes('?')?'&':'?')+'callback='+cb;document.head.append(s)})}
  const art=u=>u?u.replace(/\/\d+x\d+bb\./,'/600x600bb.'):'';
  const cleanAl=s=>String(s||'').replace(/\s*-\s*(EP|Single)$/i,'').trim();
  function matchArtist(an,qn){const a=norm(an),qq=norm(qn);if(a===qq||a.startsWith(qq+' '))return true;
    return String(an).split(/,|&| feat\.? | ft\.? | x | et /i).map(norm).includes(qq)}
  const COMPIL=/\b(dj mix|mixed by|playlist|best of 20\d\d|compil|various artists|le code\s*:|apple music|hits 20\d\d|top 20\d\d|now that'?s)\b/i;
  const isCompil=(r,name)=>{const ca=r.collectionArtistName||'';return COMPIL.test(r.collectionName||'')||(!!ca&&!matchArtist(ca,name||r.artistName))||/various|artistes multiples|apple music/i.test(ca)};
  const fromItunes=r=>({id:'i'+r.trackId,t:r.trackName,a:r.artistName,al:cleanAl(r.collectionName),alId:r.collectionId,art:art(r.artworkUrl100),
    p:r.previewUrl,y:r.releaseDate?+String(r.releaseDate).slice(0,4):null,tn:r.trackNumber,tc:r.trackCount,dn:r.discNumber||1});
  async function songs(name){
    const key=norm(name);if(mem.has(key))return mem.get(key);
    const c=store.get('s3:'+key);if(c&&Date.now()-c.t<3*864e5&&c.d.length){mem.set(key,c.d);return c.d}
    const pr=(async()=>{
      let list=[];
      /* 1) fiche artiste iTunes : discographie exacte */
      try{let id=store.get('aid:'+key);
        if(!id){const s=await run(()=>jsonp(`https://itunes.apple.com/search?term=${encodeURIComponent(name)}&country=FR&media=music&entity=musicArtist&limit=10`));
          const cands=s.results||[];const a=cands.find(x=>norm(x.artistName)===key)||cands.find(x=>norm(x.artistName).startsWith(key+' '));if(a){id=a.artistId;store.set('aid:'+key,id)}}
        if(id){const d=await run(()=>jsonp(`https://itunes.apple.com/lookup?id=${id}&entity=song&country=FR&limit=200`));
          list=(d.results||[]).filter(r=>r.wrapperType==='track'&&r.previewUrl&&matchArtist(r.artistName,name)&&!isCompil(r,name)).map(fromItunes)}}catch(e){}
      /* 2) repli : recherche par nom d'artiste */
      if(list.length<8){try{const d=await run(()=>jsonp(`https://itunes.apple.com/search?term=${encodeURIComponent(name)}&country=FR&media=music&entity=song&attribute=artistTerm&limit=200`));
        list=list.concat((d.results||[]).filter(r=>r.kind==='song'&&r.previewUrl&&matchArtist(r.artistName,name)&&!isCompil(r,name)).map(fromItunes))}catch(e){}}
      if(list.length<8){try{const d=await run(()=>jsonp(`https://api.deezer.com/search?q=${encodeURIComponent('artist:"'+name+'"')}&limit=100&output=jsonp`));
        list=list.concat((d.data||[]).filter(r=>r.preview&&matchArtist(r.artist?.name,name)).map(r=>({id:'d'+r.id,t:r.title,a:r.artist.name,al:r.album?.title||'',alId:'d'+(r.album?.id||''),
          art:r.album?.cover_xl||r.album?.cover_big||'',p:r.preview,y:null,tn:null,tc:0,dn:1})))}catch(e){}}
      list.sort((a,b)=>(a.y||9999)-(b.y||9999));
      const seen=new Set(),out=[];
      for(const s of list){const k=baseTitle(s.t);if(!k||seen.has(k)||/instrumental|a cappella|acapella|karaok/i.test(s.t+' '+s.al))continue;seen.add(k);out.push(s)}
      if(out.length)cacheSet('s3:'+key,{t:Date.now(),d:shuffle(out).slice(0,90).sort((a,b)=>(a.y||9999)-(b.y||9999))});else mem.delete(key);
      return out})();
    mem.set(key,pr);return pr}
  /* discographie complète : tous les albums, EP et singles + titres de la fiche artiste */
  async function discography(name,onProg){
    const key=norm(name),mk='full2:'+key;if(mem.has(mk))return mem.get(mk);
    const c=store.get(mk);if(c&&Date.now()-c.t<3*864e5&&c.d.length>10){mem.set(mk,c.d);return c.d}
    const pr=(async()=>{
      let id=store.get('aid:'+key);
      if(!id){try{const s=await run(()=>jsonp(`https://itunes.apple.com/search?term=${encodeURIComponent(name)}&country=FR&media=music&entity=musicArtist&limit=10`));
        const cands=s.results||[];const a=cands.find(x=>norm(x.artistName)===key)||cands.find(x=>norm(x.artistName).startsWith(key+' '));if(a){id=a.artistId;store.set('aid:'+key,id)}}catch{}}
      const base=await songs(name).catch(()=>[]);if(!id)return base;
      let list=[...base];
      try{const d=await run(()=>jsonp(`https://itunes.apple.com/lookup?id=${id}&entity=album&country=FR&limit=200`));
        const ids=[...new Set((d.results||[]).filter(r=>r.wrapperType==='collection'&&matchArtist(r.artistName,name)&&!isCompil(r,name)).map(r=>r.collectionId))];
        for(let i=0;i<ids.length;i+=10){const part=ids.slice(i,i+10);
          try{const r=await run(()=>jsonp(`https://itunes.apple.com/lookup?id=${part.join(',')}&entity=song&country=FR&limit=200`));
            list.push(...(r.results||[]).filter(x=>x.wrapperType==='track'&&x.previewUrl&&matchArtist(x.artistName,name)&&!isCompil(x,name)).map(fromItunes))}catch{}
          onProg&&onProg(Math.min(i+10,ids.length),ids.length)}}catch{}
      list.sort((a,b)=>(a.y||9999)-(b.y||9999));const seen=new Set(),out=[];
      for(const s of list){const k=baseTitle(s.t);if(!k||seen.has(k)||/instrumental|a cappella|acapella|karaok/i.test(s.t+' '+s.al))continue;seen.add(k);out.push(s)}
      if(out.length)cacheSet(mk,{t:Date.now(),d:out});return out})();
    mem.set(mk,pr);pr.catch(()=>mem.delete(mk));return pr}
  /* pochette représentative d'un artiste : l'album dont on a le plus de titres */
  async function artistCover(name){const ck=store.get('ac2:'+norm(name));if(ck)return ck;
    const l=await songs(name);const m={};for(const s of l){if(!s.art)continue;const k=s.alId||s.art;m[k]=m[k]||{art:s.art,n:0,big:s.tc>=7};m[k].n++}
    const best=Object.values(m).sort((a,b)=>(b.big-a.big)||(b.n-a.n))[0];const url=best?best.art.replace('600x600bb','300x300bb'):null;if(url)store.set('ac2:'+norm(name),url);return url}
  /* liste des albums et EP d'un artiste (pour les suggestions) */
  async function albumsList(name){const key='alist:'+norm(name);if(mem.has(key))return mem.get(key);
    const pr=(async()=>{let id=store.get('aid:'+norm(name));
      if(!id){const s=await run(()=>jsonp(`https://itunes.apple.com/search?term=${encodeURIComponent(name)}&country=FR&media=music&entity=musicArtist&limit=10`));
        const k=norm(name),c=s.results||[];const a=c.find(x=>norm(x.artistName)===k)||c.find(x=>norm(x.artistName).startsWith(k+' '));if(!a)return [];id=a.artistId;store.set('aid:'+k,id)}
      const d=await run(()=>jsonp(`https://itunes.apple.com/lookup?id=${id}&entity=album&country=FR&limit=200`));
      const m=new Map();for(const r of (d.results||[])){if(r.wrapperType!=='collection'||!matchArtist(r.artistName,name)||isCompil(r,name)||(r.trackCount||0)<3)continue;
        const k=norm(cleanAl(r.collectionName));const it={id:r.collectionId,name:cleanAl(r.collectionName),art:art(r.artworkUrl100),y:r.releaseDate?+String(r.releaseDate).slice(0,4):null,tc:r.trackCount};
        const prev=m.get(k);if(!prev||it.tc>prev.tc)m.set(k,it)}
      return [...m.values()].sort((a,b)=>(b.y||0)-(a.y||0))})();
    mem.set(key,pr);pr.catch(()=>mem.delete(key));return pr}
  async function album(id){
    const key='al:'+id;if(mem.has(key))return mem.get(key);
    const pr=run(()=>jsonp(`https://itunes.apple.com/lookup?id=${encodeURIComponent(id)}&entity=song&country=FR`)).then(d=>
      (d.results||[]).filter(r=>r.wrapperType==='track').map(fromItunes).sort((a,b)=>a.dn-b.dn||a.tn-b.tn));
    mem.set(key,pr);pr.catch(()=>mem.delete(key));return pr}
  async function searchAlbums(term,limit=12){
    const d=await run(()=>jsonp(`https://itunes.apple.com/search?term=${encodeURIComponent(term)}&country=FR&media=music&entity=album&limit=${limit}`));
    return (d.results||[]).filter(r=>!COMPIL.test(r.collectionName||'')).map(r=>({id:r.collectionId,name:cleanAl(r.collectionName),artist:r.artistName,art:art(r.artworkUrl100),y:r.releaseDate?+String(r.releaseDate).slice(0,4):null}))}
  async function pool(artists,onProg){let done=0;const res=await Promise.allSettled(artists.map(a=>songs(a).then(r=>{onProg&&onProg(++done,artists.length);return r.map(s=>({...s,q:a}))})));
    return res.flatMap(r=>r.status==='fulfilled'?r.value:[])}
  function albumsOf(list,minTc=7){const m=new Map();for(const s of list){if(!s.alId||String(s.alId).startsWith('d')||(s.tc&&s.tc<minTc)||!s.art||COMPIL.test(s.al||''))continue;
      if(!m.has(s.alId))m.set(s.alId,{id:s.alId,name:s.al,artist:s.q||s.a,art:s.art,y:s.y,tc:s.tc,tracks:[]});m.get(s.alId).tracks.push(s)}
    const seen=new Set();return [...m.values()].filter(a=>{const k=norm(a.name);if(!k||seen.has(k))return false;seen.add(k);return true})}
  async function albumPool(n,onProg){let got=[];const arts=shuffle(ARTISTS.map(a=>a.n));let i=0;
    while(got.length<n&&i<arts.length){const batch=arts.slice(i,i+6);i+=6;const tr=await pool(batch,onProg);
      const all=albumsOf(tr);const byArt={};for(const a of shuffle(all)){(byArt[a.artist]=byArt[a.artist]||[]).push(a)}
      for(const k in byArt)got.push(...byArt[k].slice(0,3));const seen=new Set();got=got.filter(a=>!seen.has(norm(a.name))&&seen.add(norm(a.name)))}
    if(got.length<4)throw new Error('empty');return shuffle(got)}
  async function trackPool(n,{needYear=false,onProg,artists}={}){let got=[];const arts=shuffle(artists||ARTISTS.map(a=>a.n));let i=0;
    while(got.length<n&&i<arts.length){const batch=arts.slice(i,i+6);i+=6;const tr=await pool(batch,onProg);
      const byArt={};for(const s of shuffle(tr)){if(needYear&&!s.y)continue;(byArt[s.q]=byArt[s.q]||[]).push(s)}
      for(const k in byArt)got.push(...byArt[k].slice(0,4))}
    if(got.length<4)throw new Error('empty');return shuffle(got)}
  return{songs,discography,artistCover,albumsList,album,searchAlbums,pool,albumsOf,albumPool,trackPool,jsonp};
})();

/* ============ PAROLES (LRCLIB, chargées à la volée, jamais stockées) ============ */
const Lyrics=(()=>{const mem=new Map();let chain=Promise.resolve();
  const get=async url=>{for(let t=0;t<2;t++){const r=await fetch(url);if(r.status===429){await sleep(2000);continue}if(!r.ok)return null;return r.json()}return null};
  const clean=s=>String(s).replace(/\s*[\(\[].*?[\)\]]/g,'').replace(/\s-\s.*$/,'').trim();
  function full(artist,title,dur){const k=norm(artist)+'|'+norm(title);if(mem.has(k))return mem.get(k);
    const p=chain=chain.then(async()=>{await sleep(350);
      try{const d=dur?`&duration=${Math.round(dur)}`:'';let j=await get(`https://lrclib.net/api/get?artist_name=${encodeURIComponent(artist)}&track_name=${encodeURIComponent(clean(title))}${d}`);
        if(!j||!(j.plainLyrics||j.syncedLyrics)){await sleep(350);const s=await get(`https://lrclib.net/api/search?q=${encodeURIComponent(artist+' '+clean(title))}`);
          const list=Array.isArray(s)?s.filter(x=>!x.instrumental&&(x.syncedLyrics||x.plainLyrics)):[];
          j=(dur&&list.find(x=>x.syncedLyrics&&Math.abs((x.duration||0)-dur)<4))||list.find(x=>x.syncedLyrics)||list[0]||null}
        return j}catch{return null}});
    mem.set(k,p);return p}
  const load=(artist,title)=>full(artist,title).then(j=>j&&j.plainLyrics||null);
  return{load,full}})();

/* ============ LECTEUR AUDIO ============ */
/* Safari (iPad, iPhone) ne lit un son lancé par script que si l'élément audio a déjà été "débloqué" par un geste :
   on le débloque au premier toucher/clic, puis on lance la lecture tout de suite (sans attendre "canplay", que Safari ne déclenche pas). */
const Player=(()=>{
  const a=new Audio();a.preload='auto';a.setAttribute('playsinline','');let vol=store.get('vol',.8),raf=0,token=0,unlocked=false;
  const SILENT='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
  const unlock=()=>{if(unlocked)return;unlocked=true;if(a.src&&!a.paused)return;try{a.src=SILENT;const p=a.play();if(p)p.then(()=>a.pause()).catch(()=>{})}catch{}};
  ['pointerdown','touchend','click','keydown'].forEach(ev=>document.addEventListener(ev,unlock,{capture:true,passive:true}));
  const canFade=(()=>{try{const t=new Audio();t.volume=.5;return t.volume===.5}catch{return false}})();
  const fade=(to,ms)=>new Promise(res=>{cancelAnimationFrame(raf);if(!canFade){a.volume=1;return res()}const from=a.volume,t0=performance.now();
    const step=t=>{const k=Math.min(1,(t-t0)/ms);a.volume=Math.max(0,Math.min(1,from+(to-from)*k));k<1?raf=requestAnimationFrame(step):res()};raf=requestAnimationFrame(step)});
  const meta=()=>new Promise(res=>{if(a.readyState>=1)return res();const f=()=>{a.removeEventListener('loadedmetadata',f);res()};a.addEventListener('loadedmetadata',f);setTimeout(f,4000)});
  return{
    el:a,
    async play(url,from=0){const my=++token;cancelAnimationFrame(raf);a.pause();a.src=url;if(canFade)a.volume=0;
      const started=a.play();
      try{await Promise.race([started,new Promise((_,rej)=>setTimeout(()=>rej(new Error('audio-timeout')),10000))])}catch(e){if(my!==token)return;throw e}
      if(my!==token)return;
      if(from>0){await meta();if(my!==token)return;try{a.currentTime=Math.min(from,Math.max(0,(a.duration||30)-12))}catch{}}
      fade(vol,400)},
    /* extrait court et précis (quiz éclair) : pas de fondu, démarrage exactement à "from", arrêt après "len" secondes */
    async clip(url,from,len,onp){const my=++token;cancelAnimationFrame(raf);
      if(a.src!==url)a.src=url;a.muted=true;
      try{await Promise.race([a.play(),new Promise((_,rej)=>setTimeout(()=>rej(new Error('audio-timeout')),10000))])}catch(e){a.muted=false;throw e}
      a.pause();await meta();if(my!==token){a.muted=false;return}
      await new Promise(r=>{let ok=false;const f=()=>{if(ok)return;ok=true;a.removeEventListener('seeked',f);r()};a.addEventListener('seeked',f);try{a.currentTime=from}catch{f()}setTimeout(f,1500)});
      if(my!==token){a.muted=false;return}a.muted=false;if(canFade)a.volume=vol;await a.play();const t0=a.currentTime;
      return new Promise(res=>{const chk=()=>{if(my!==token)return res();const el=a.currentTime-t0;onp&&onp(Math.min(1,el/len));
        if(el>=len||a.paused){a.pause();onp&&onp(1);return res()}raf=requestAnimationFrame(chk)};raf=requestAnimationFrame(chk)})},
    async stop(ms=250){++token;if(a.paused)return;if(!ms){a.pause();return}await fade(0,ms);a.pause()},
    setVol(v){vol=v;store.set('vol',v);if(!a.paused&&canFade)a.volume=v},get vol(){return vol}
  }})();

/* pochette qui ne charge pas : 2e essai, puis tailles plus petites ; en dernier recours, fond coloré avec le titre */
document.addEventListener('error',e=>{const im=e.target;if(!im||im.tagName!=='IMG')return;const s=im.getAttribute('src')||'';if(!s||s.startsWith('data:'))return;
  const n=+(im.dataset.try||0);im.dataset.try=n+1;
  if(n===0){setTimeout(()=>{im.src=s.includes('?')?s:s+'?r=1'},700);return}
  const base=s.replace(/\?r=1$/,'');
  if(/\/600x600bb\./.test(base)){im.src=base.replace('/600x600bb.','/300x300bb.');return}
  if(/\/300x300bb\./.test(base)){im.src=base.replace('/300x300bb.','/100x100bb.');return}
  im.classList.add('img-fail');im.closest('.bt-back,.q-visual,.reveal,.tile-c,.rank,.tchip,.sort-item')?.classList.add('no-cover')},true);

/* ============ ICÔNES & VISUELS ============ */
const I={
  back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
  play:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l13-7.5z"/></svg>',
  stop:'<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>',
  up:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M6 15l6-6 6 6"/></svg>',
  down:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M6 9l6 6 6-6"/></svg>',
  grip:'<svg width="16" height="22" viewBox="0 0 16 22" fill="currentColor"><circle cx="4" cy="4" r="2"/><circle cx="12" cy="4" r="2"/><circle cx="4" cy="11" r="2"/><circle cx="12" cy="11" r="2"/><circle cx="4" cy="18" r="2"/><circle cx="12" cy="18" r="2"/></svg>',
  vol:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16 8.5a5 5 0 010 7M18.5 6a8.5 8.5 0 010 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  // icônes de jeux
  top10:'<svg viewBox="0 0 32 32" fill="currentColor"><rect x="4" y="18" width="7" height="10" rx="1.5"/><rect x="12.5" y="8" width="7" height="20" rx="1.5"/><rect x="21" y="13" width="7" height="15" rx="1.5"/><path d="M16 1l1.6 3.3 3.6.5-2.6 2.5.6 3.6L16 9.2l-3.2 1.7.6-3.6-2.6-2.5 3.6-.5z"/></svg>',
  pixel:'<svg viewBox="0 0 32 32" fill="currentColor"><rect x="4" y="4" width="8" height="8"/><rect x="12" y="4" width="8" height="8" opacity=".5"/><rect x="20" y="4" width="8" height="8"/><rect x="4" y="12" width="8" height="8" opacity=".5"/><rect x="12" y="12" width="8" height="8"/><rect x="20" y="12" width="8" height="8" opacity=".5"/><rect x="4" y="20" width="8" height="8"/><rect x="12" y="20" width="8" height="8" opacity=".5"/><rect x="20" y="20" width="8" height="8"/></svg>',
  mix:'<svg viewBox="0 0 32 32" fill="currentColor"><rect x="3" y="3" width="17" height="17" rx="3" opacity=".55"/><rect x="12" y="12" width="17" height="17" rx="3"/></svg>',
  vraie:'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="6" width="12" height="20" rx="2"/><rect x="17.5" y="6" width="12" height="20" rx="2" stroke-dasharray="3 3"/><path d="M5.5 16l3 3 4-6"/></svg>',
  ordre:'<svg viewBox="0 0 32 32" fill="currentColor"><rect x="10" y="4" width="19" height="5" rx="2"/><rect x="10" y="13.5" width="19" height="5" rx="2"/><rect x="10" y="23" width="19" height="5" rx="2"/><path d="M5 3v26M2 25l3 4 3-4" stroke="currentColor" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>',
  timeline:'<svg viewBox="0 0 32 32" fill="currentColor"><rect x="2" y="15" width="28" height="2.5" rx="1"/><circle cx="7" cy="16" r="4"/><circle cx="16" cy="16" r="4"/><circle cx="25" cy="16" r="4"/></svg>',
  lettres:'<svg viewBox="0 0 32 32"><rect x="2" y="8" width="13" height="15" rx="3" fill="currentColor"/><rect x="17" y="10" width="13" height="15" rx="3" fill="currentColor" opacity=".55" transform="rotate(8 23 17)"/><text x="8.5" y="20" font-size="11" font-weight="900" text-anchor="middle" fill="#2a33ff" font-family="sans-serif">R</text></svg>',
  annee:'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><rect x="4" y="6" width="24" height="22" rx="4"/><path d="M4 13h24M11 3v6M21 3v6"/><path d="M11 20h10" stroke-width="3.4"/></svg>',
  zoom:'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><circle cx="14" cy="14" r="9"/><path d="M21 21l7 7M14 10v8M10 14h8"/></svg>',
  mots:'<svg viewBox="0 0 32 32" fill="currentColor"><g opacity=".45"><rect x="3" y="3" width="6" height="6" rx="1.5"/><rect x="13" y="3" width="6" height="6" rx="1.5"/><rect x="23" y="13" width="6" height="6" rx="1.5"/><rect x="3" y="23" width="6" height="6" rx="1.5"/><rect x="13" y="23" width="6" height="6" rx="1.5"/></g><rect x="3" y="12" width="26" height="8" rx="4"/></svg>',
  indices:'<svg viewBox="0 0 32 32" fill="currentColor"><circle cx="16" cy="13" r="9" opacity=".5"/><path d="M12 24h8v3a2 2 0 01-2 2h-4a2 2 0 01-2-2z"/><path d="M16 7v8M16 18v1.5" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>',
  paroles:'<svg viewBox="0 0 32 32" fill="currentColor"><path d="M5 6h22a2 2 0 012 2v12a2 2 0 01-2 2H14l-6 5v-5H5a2 2 0 01-2-2V8a2 2 0 012-2z" opacity=".5"/><rect x="8" y="11" width="10" height="2.6" rx="1.3" fill="#fff"/><rect x="8" y="15.5" width="6" height="2.6" rx="1.3" fill="#fff"/><rect x="16" y="15.5" width="8" height="2.6" rx="1.3" fill="#fff" stroke="#fff" stroke-dasharray="2 2"/></svg>',
  quiz:'<svg viewBox="0 0 32 32" fill="currentColor"><rect x="3" y="13" width="3" height="6" rx="1.5"/><rect x="8" y="9" width="3" height="14" rx="1.5"/><rect x="13" y="5" width="3" height="22" rx="1.5"/><rect x="18" y="10" width="3" height="12" rx="1.5" opacity=".5"/><rect x="23" y="7" width="3" height="18" rx="1.5" opacity=".5"/><rect x="28" y="12" width="2" height="8" rx="1" opacity=".5"/></svg>',
  phrase:'<svg viewBox="0 0 32 32" fill="currentColor"><path d="M4 9c0-3 2-5 5-5v3c-1.5 0-2 1-2 2h2v6H4zM13 9c0-3 2-5 5-5v3c-1.5 0-2 1-2 2h2v6h-5z"/><rect x="4" y="19" width="24" height="3" rx="1.5" opacity=".55"/><rect x="4" y="25" width="16" height="3" rx="1.5" opacity=".55"/></svg>',
  vfl:'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="26" height="16" rx="4" fill="currentColor" fill-opacity=".35" stroke="none"/><path d="M6 26l4 3 6-8"/><path d="M20 22l7 7M27 22l-7 7"/></svg>',
  blind:'<svg viewBox="0 0 32 32" fill="currentColor"><path d="M5 18a11 11 0 0122 0v6a3 3 0 01-3 3h-2v-9h3a8 8 0 00-18 0h3v9H8a3 3 0 01-3-3z"/></svg>',
  tier:'<svg viewBox="0 0 32 32" fill="currentColor"><rect x="3" y="4" width="6" height="6" rx="1.5"/><rect x="11" y="4" width="18" height="6" rx="1.5" opacity=".5"/><rect x="3" y="13" width="6" height="6" rx="1.5"/><rect x="11" y="13" width="12" height="6" rx="1.5" opacity=".5"/><rect x="3" y="22" width="6" height="6" rx="1.5"/><rect x="11" y="22" width="7" height="6" rx="1.5" opacity=".5"/></svg>'
};
function vinyl(label='PUNCHLINE',col='#ff5a36'){const grooves=Array.from({length:14},(_,i)=>`<circle cx="100" cy="100" r="${92-i*3.6}" fill="none" stroke="#ffffff${i%3?'0c':'18'}" stroke-width="1"/>`).join('');
  return `<svg viewBox="0 0 200 200" class="disc" aria-hidden="true"><defs><radialGradient id="vg${col.slice(1)}" cx="35%" cy="30%"><stop offset="0" stop-color="#2b2f63"/><stop offset=".6" stop-color="#0d0f2c"/><stop offset="1" stop-color="#05061a"/></radialGradient></defs>
  <circle cx="100" cy="100" r="98" fill="url(#vg${col.slice(1)})"/>${grooves}<path d="M40 52 A70 70 0 0 1 100 30" stroke="#ffffff33" stroke-width="5" fill="none" stroke-linecap="round"/>
  <circle cx="100" cy="100" r="36" fill="${col}"/><circle cx="100" cy="100" r="36" fill="none" stroke="#0c0f3a" stroke-width="1.5" stroke-dasharray="2 3"/>
  <text x="100" y="97" text-anchor="middle" font-family="Unbounded,sans-serif" font-weight="800" font-size="10" fill="#0c0f3a">${esc(label)}</text>
  <text x="100" y="112" text-anchor="middle" font-family="Archivo,sans-serif" font-weight="700" font-size="6.5" fill="#0c0f3a">FACE A · 33 TOURS</text><circle cx="100" cy="100" r="3.2" fill="#0c0f3a"/></svg>`}
const loader=(t='Chargement des sons…')=>`<div class="loading"><div class="dots"><i></i><i></i><i></i></div><div><b class="lp">${esc(t)}</b></div></div>`;
const errBox=(msg)=>`<div class="err"><h3>Impossible de charger la musique</h3><p>${esc(msg)}</p><p>Vérifie ta connexion internet puis réessaie.</p><a class="btn sm" href="#">Retour à l’accueil</a></div>`;


/* ============ MESURE D'AUDIENCE (Google Analytics, avec accord) ============
   Les changements de page sont comptés par Analytics (mesure améliorée : historique du navigateur). */
const Analytics={
  /* conforme CNIL : rien n'est chargé ni envoyé à Google avant un clic sur « Accepter » */
  load(){if(this.on||!window.PL_GA)return;this.on=true;window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};
    gtag('js',new Date());gtag('config',window.PL_GA);
    const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(window.PL_GA);document.head.append(s)},
  ask(){document.querySelector('.consent')?.remove();
    const b=el(`<div class="consent" role="dialog" aria-label="Cookies"><p>Punchline utilise Google Analytics pour compter les visites. Tu acceptes les cookies de mesure ?</p><div><button class="btn sm ghost" data-c="no">Refuser</button><button class="btn sm" data-c="yes">Accepter</button></div></div>`);
    b.onclick=e=>{const k=e.target.closest('[data-c]')?.dataset.c;if(!k)return;const was=store.get('consent',null);store.set('consent',k);b.remove();
      if(k==='yes')this.load();else if(was==='yes')location.reload()};document.body.append(b)},
  init(){if(!window.PL_GA)return;const c=store.get('consent',null);if(c==='yes')this.load();else if(c===null)setTimeout(()=>this.ask(),1200);
    document.addEventListener('click',e=>{if(e.target.closest('[data-cookies]')){e.preventDefault();this.ask()}})}};

/* ============ ROUTEUR ============ */
let cleanups=[],navTok=0;
const onCleanup=fn=>cleanups.push(fn);
const isLive=t=>t===navTok;
/* Deux modes : vraies adresses (site en ligne, window.PL_BASE défini) ou ancres # (fichier unique) */
const PATH_MODE=!!window.PL_BASE,BASE=window.PL_BASE||'';
const href=r=>PATH_MODE?BASE+routeToPath(r):'#'+r;
const curRoute=()=>{
  if(PATH_MODE){let p=decodeURIComponent(location.pathname);p=p.startsWith(BASE)?p.slice(BASE.length):p.replace(/^\//,'');return pathToRoute(p)+location.search}
  return decodeURIComponent(location.hash.slice(1))};
function navTo(r,o={}){
  if(PATH_MODE){history[o.replace?'replaceState':'pushState'](null,'',href(r));if(!o.silent)render()}
  else{history[o.replace||o.silent?'replaceState':'pushState'](null,'','#'+r);if(!o.silent)render()}}
/* liens internes : vraie adresse dans le href (lisible par Google), navigation sans rechargement */
function linkify(root){if(!PATH_MODE)return;$$('a[href^="#"]',root).forEach(a=>{a.setAttribute('href',href(a.getAttribute('href').slice(1)))})}
function setMeta(r){const m=pageMeta(r);document.title=m.title;
  const set=(sel,attr,val)=>{const e=document.head.querySelector(sel);if(e)e.setAttribute(attr,val)};
  set('meta[name="description"]','content',m.desc);set('meta[property="og:title"]','content',m.title);set('meta[property="og:description"]','content',m.desc);
  const u=SITE_URL+routeToPath(routeBare(r));set('link[rel="canonical"]','href',u);set('meta[property="og:url"]','content',u);
  set('meta[name="robots"]','content',m.index===false?'noindex,follow':'index,follow,max-image-preview:large')}
/* position de la page pour une rubrique (Mini-jeux = section des jeux de l'accueil) */
function scrollForRoute(h,smooth){const b=smooth?'smooth':'instant';
  const t=h==='jeux'&&$('#jeux');if(t){const y=t.getBoundingClientRect().top+scrollY-($('.top')?.offsetHeight||0)-8;window.scrollTo({top:Math.max(0,y),behavior:b})}
  else window.scrollTo({top:0,behavior:b})}
async function render(){
  const tok=++navTok;cleanups.splice(0).forEach(f=>{try{f()}catch{}});Player.stop(150);
  const full=curRoute(),h=routeBare(full);const app=$('#app');
  if(render.done){app.classList.add('leave');await sleep(160);if(!isLive(tok))return}render.done=true;
  $$('.nav a').forEach(a=>a.classList.toggle('on',(a.dataset.r==='home'&&!h)||(h&&h.startsWith(a.dataset.r))));
  let v;
  try{setMeta(h);
  if(h==='blindtest')v=BlindList();
  else if(h.startsWith('bt-'))v=BlindGame(h.slice(3),tok);
  else if(h.startsWith('jeu-'))v=GameView(h.slice(4),tok);
  else if(h==='jeux')v=Home('jeux');
  else if(h==='tierlist')v=TierHome();
  else if(h==='classements')v=BoardPage();
  else if(h.startsWith('tier-'))v=TierEdit(h.slice(5));
  else v=Home();
  }catch(e){console.error(e);v=el(`<section class="band"><div class="wrap err"><h3>Oups, cette page a planté</h3><p>${esc(e&&e.message||e)}</p><a class="btn sm" href="#">Accueil</a></div></section>`)}
  if(v&&(h==='jeux'||!v.querySelector('h1'))){const m=pageMeta(h);v.prepend(el(`<h1 class="sr-only">${esc(m.h1)}</h1>`))}
  linkify(v);app.replaceChildren(v);app.classList.remove('leave');
  scrollForRoute(h,false);
}
/* ============ COQUILLE DE JEU (HUD, timer, score) ============ */
function Shell({title,rounds,color}){
  const root=el(`<section class="game" style="--gc:${color}"><header class="hud">
    <a class="back" href="#" aria-label="Retour">${I.back}</a><div class="hud-title">${esc(title)}</div>
    <div class="hud-round" ${rounds?'':'hidden'}>Manche <b class="r">0</b>/${rounds||0}</div>
    <div class="hud-score"><b class="s">0</b> pts</div>
    <div class="timer" hidden><svg viewBox="0 0 44 44"><circle class="tt" cx="22" cy="22" r="19"/><circle class="tf" cx="22" cy="22" r="19"/></svg><span>0</span></div>
  </header><div class="progress"><i></i></div><div class="stage"></div></section>`);
  const sEl=$('.s',root);let rEl=$('.r',root);const tW=$('.timer',root),tf=$('.tf',root),tN=$('.timer span',root),bar=$('.progress i',root);
  let score=0,shown=0,cRaf=0;
  const timer={raf:0,t0:0,dur:0,on:false,cb:null,
    start(sec,cb){this.stop();this.dur=sec*1000;this.t0=performance.now();this.on=true;this.cb=cb;tW.hidden=false;let last=-1;
      const step=t=>{if(!this.on)return;const left=Math.max(0,this.dur-(t-this.t0));tf.style.strokeDashoffset=119.4*(1-left/this.dur);
        const s=Math.ceil(left/1000);if(s!==last){last=s;tN.textContent=s;tW.classList.toggle('low',s<=3)}
        if(left<=0){this.on=false;cb&&cb();return}this.raf=requestAnimationFrame(step)};this.raf=requestAnimationFrame(step)},
    cut(sec){if(!this.on)return 0;const left=this.dur-(performance.now()-this.t0);const s=Math.min(sec,Math.max(0,left/1000));this.t0-=s*1000;
      tW.classList.remove('cut');void tW.offsetWidth;tW.classList.add('cut');return s},
    left(){return this.on?Math.max(0,(this.dur-(performance.now()-this.t0))/1000):0},
    stop(){const was=this.on;this.on=false;cancelAnimationFrame(this.raf);tW.classList.remove('low');return was?Math.max(0,(this.dur-(performance.now()-this.t0))/this.dur):0},
    hide(){this.stop();tW.hidden=true}};
  onCleanup(()=>{timer.stop();cancelAnimationFrame(cRaf)});
  return{root,stage:$('.stage',root),timer,
    get score(){return score},
    /* garde le haut du jeu visible (téléphone : on a souvent défilé pour atteindre « Lancer ») */
    top(){const r=root.getBoundingClientRect(),h=$('.top')?.offsetHeight||0;if(r.top<h-4||r.top>innerHeight*.3)window.scrollTo({top:Math.max(0,scrollY+r.top-h-8),behavior:'smooth'})},
    round(i){rEl.textContent=i;if(rounds)bar.style.transform=`scaleX(${(i-1)/rounds})`;this.top()},
    setRounds(n){rounds=n;$('.hud-round',root).innerHTML=`Manche <b class="r">0</b>/${n}`;rEl=$('.r',root)},
    add(n){if(!n)return;score+=n;const f=el(`<span class="float-pts">+${n}</span>`);$('.hud-score',root).append(f);setTimeout(()=>f.remove(),1000);
      const from=shown,to=score,t0=performance.now();cancelAnimationFrame(cRaf);const step=t=>{const k=Math.min(1,(t-t0)/600);shown=Math.round(from+(to-from)*(1-(1-k)**3));sEl.textContent=shown;if(k<1)cRaf=requestAnimationFrame(step)};cRaf=requestAnimationFrame(step)},
    done(){bar.style.transform='scaleX(1)';timer.hide()}
  }}

/* attend un clic "Suivant" ou l'auto-avance */
function nextBtn(box,ms=2800,label='Suivant'){return new Promise(res=>{const b=el(`<button class="btn next" style="--t:${ms}ms">${label} →</button>`);box.append(b);
  let done=false;const go=()=>{if(done)return;done=true;clearTimeout(t);document.removeEventListener('keydown',kd);b.disabled=true;b.classList.add('wait');b.textContent='Chargement…';res()};
  const kd=e=>{if(e.key==='Enter'&&e.target.tagName!=='INPUT'){e.preventDefault();go()}};const t=setTimeout(go,ms);
  b.onclick=go;document.addEventListener('keydown',kd);onCleanup(()=>{clearTimeout(t);document.removeEventListener('keydown',kd)});b.focus({preventScroll:true})})}

/* question à choix multiples, renvoie {ok, rem, i} */
function askChoices(sh,box,opts,sec){return new Promise(res=>{
  box.innerHTML=`<div class="opts fresh">${opts.map((o,i)=>`<button class="opt" data-i="${i}" style="--d:${i*55}ms"><kbd>${i+1}</kbd><span>${esc(o.label)}${o.sub?`<small>${esc(o.sub)}</small>`:''}</span></button>`).join('')}</div>`;
  let done=false;const fin=i=>{if(done)return;done=true;const rem=sh.timer.stop();const ok=i>=0&&!!opts[i].correct;
    $$('.opt',box).forEach((b,j)=>{b.disabled=true;if(opts[j].correct)b.classList.add('good');else if(j===i)b.classList.add('bad')});document.removeEventListener('keydown',kd);res({ok,rem,i})};
  /* pas de survol hérité de la question précédente : le contour n'apparaît qu'après un vrai mouvement de souris */
  const fr=$('.opts',box);let mv=0;fr.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&++mv>2)fr.classList.remove('fresh')});
  box.onclick=e=>{const b=e.target.closest('.opt');if(b)fin(+b.dataset.i)};
  const kd=e=>{const k=+e.key;if(k>=1&&k<=opts.length&&e.target.tagName!=='INPUT')fin(k-1)};document.addEventListener('keydown',kd);
  onCleanup(()=>document.removeEventListener('keydown',kd));if(sec)sh.timer.start(sec,()=>fin(-1))})}

/* options : 1 bonne + 3 leurres, stratégie variée, position de la bonne réponse jamais 3 fois de suite au même endroit */
let lastPos=[];
function placeCorrect(arr,correct){let out=shuffle(arr);for(let t=0;t<6;t++){const p=out.indexOf(correct);if(!(lastPos.length>=2&&lastPos.slice(-2).every(x=>x===p)))break;out=shuffle(arr)}
  lastPos.push(out.indexOf(correct));if(lastPos.length>4)lastPos.shift();return out}
function makeOpts(correct,pool,labelFn,subFn,n=4){const key=x=>norm(labelFn(x));const ck=key(correct);const seen=new Set([ck]);const out=[];
  const art=x=>norm(x.q||x.a||x.artist||'');const ca=art(correct);
  const same=pool.filter(x=>ca&&art(x)===ca),other=pool.filter(x=>!ca||art(x)!==ca);
  const mode=pick(['mix','mix','same','other']);const want=mode==='same'?[...shuffle(same),...shuffle(other)]:mode==='other'?[...shuffle(other),...shuffle(same)]:shuffle(pool);
  for(const x of want){const k=key(x);if(!k||seen.has(k))continue;seen.add(k);out.push(x);if(out.length>=n-1)break}
  return placeCorrect([correct,...out],correct).map(x=>({label:labelFn(x),sub:subFn?subFn(x):'',correct:x===correct}))}
const PHR={
  ok:['Bien vu !','Propre !','Tu connais !','Validé !','Facile pour toi','Classique !','Joli !','C’est ça !','Respect','Tu gères !'],
  fast:['Instantané !','Éclair !','Direct !','Même pas besoin de réfléchir','Réflexe !'],
  ko:['Raté…','Pas cette fois','Dommage…','Presque…','Aïe…','On repassera','Loupé…'],
  late:['Temps écoulé…','Trop tard…','Le chrono a gagné…']};
const say=k=>pick(PHR[k]);

/* ============ RÉSULTATS ============ */
function showResults(sh,{id,score,max,lines=[],replay,xp,noBoard}){
  sh.done();Player.stop(400);
  const {rec,prev,p}=Profile.record(id,score,xp??score/8);const L=Profile.level(p.xp);
  sh.stage.innerHTML=`<div class="results"><p class="q-sub">Partie terminée</p><div class="big">${score}<small> pts${max?' / '+max:''}</small></div>
    ${rec&&score>0?`<div class="rec">Nouveau record${prev?` (ancien : ${prev})`:''}</div>`:`<p class="q-sub">Record : ${Math.max(prev,score)} pts</p>`}
    <div class="xp-bar"><i style="transform:scaleX(0)"></i></div><p class="q-sub">Niveau ${L.n} · ${esc(L.name)} · ${p.xp} XP</p>
    ${lines.length?`<ul>${lines.map((l,i)=>`<li style="animation-delay:${i*45}ms">${l.img?`<img src="${esc(l.img)}" alt="" loading="lazy">`:''}<span>${l.html}</span><span class="k" style="color:${l.ok===false?'var(--ko)':l.ok?'var(--ok)':'inherit'}">${esc(l.k??'')}</span></li>`).join('')}</ul>`:''}
    <div class="lb"></div>
    <div class="cta"><button class="btn" id="again">Rejouer</button><a class="btn ghost" href="#jeux">Autres jeux</a><a class="btn ghost" href="#classements">Classements</a></div></div>`;
  if(!noBoard)boardForm($('.lb',sh.stage),id,score,max);
  requestAnimationFrame(()=>requestAnimationFrame(()=>{const i=$('.xp-bar i',sh.stage);if(i)i.style.transform=`scaleX(${(p.xp-L.from)/(L.to-L.from)})`}));
  $('#again',sh.stage).onclick=replay;if(rec&&score>0)confetti();window.scrollTo({top:0,behavior:'smooth'})}

/* ============ CONFETTIS (canvas, 60 fps) ============ */
function confetti(){const c=el('<canvas style="position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:150"></canvas>');document.body.append(c);
  const ctx=c.getContext('2d'),dpr=Math.min(2,devicePixelRatio||1);c.width=innerWidth*dpr;c.height=innerHeight*dpr;ctx.scale(dpr,dpr);
  const cols=['#ff5a36','#f4f1ff','#2fe39b','#2a33ff','#ffb000'];
  const P=Array.from({length:140},()=>({x:innerWidth/2,y:innerHeight*.35,vx:(Math.random()-.5)*16,vy:-Math.random()*14-4,r:Math.random()*6+4,a:Math.random()*6,va:(Math.random()-.5)*.4,c:pick(cols)}));
  const t0=performance.now();const step=t=>{ctx.clearRect(0,0,innerWidth,innerHeight);for(const p of P){p.vy+=.38;p.vx*=.99;p.x+=p.vx;p.y+=p.vy;p.a+=p.va;
    ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.a);ctx.fillStyle=p.c;ctx.fillRect(-p.r/2,-p.r/4,p.r,p.r/2);ctx.restore()}
    t-t0<2600?requestAnimationFrame(step):c.remove()};requestAnimationFrame(step)}

/* ============ LISTE TRIABLE (glisser-déposer + boutons) ============ */
function sortable(list,onChange){
  let d=null;
  const flip=fn=>{const items=[...list.children],r0=items.map(i=>i.getBoundingClientRect().top);fn();
    items.forEach((it,k)=>{const dy=r0[k]-it.getBoundingClientRect().top;if(!dy)return;it.style.transition='none';it.style.transform=`translate3d(0,${dy}px,0)`;
      requestAnimationFrame(()=>{it.style.transition='';it.style.transform=''})});onChange&&onChange()};
  list.addEventListener('click',e=>{const b=e.target.closest('[data-mv]');if(!b||list.dataset.lock)return;const it=b.closest('.sort-item');
    flip(()=>{if(b.dataset.mv==='up'&&it.previousElementSibling)list.insertBefore(it,it.previousElementSibling);
      if(b.dataset.mv==='down'&&it.nextElementSibling)list.insertBefore(it.nextElementSibling,it)})});
  list.addEventListener('pointerdown',e=>{const it=e.target.closest('.sort-item');if(!it||e.target.closest('button')||list.dataset.lock)return;e.preventDefault();
    const items=[...list.children],rects=items.map(i=>i.getBoundingClientRect()),idx=items.indexOf(it);
    const gap=rects.length>1?rects[1].top-rects[0].bottom:10;d={it,items,rects,idx,to:idx,y0:e.clientY,h:rects[idx].height+gap,id:e.pointerId};
    it.setPointerCapture(e.pointerId);it.classList.add('dragging');list.classList.add('sorting')});
  list.addEventListener('pointermove',e=>{if(!d||e.pointerId!==d.id)return;const dy=e.clientY-d.y0;d.it.style.transform=`translate3d(0,${dy}px,0) scale(1.03)`;
    const c=d.rects[d.idx].top+d.rects[d.idx].height/2+dy;d.to=d.items.filter((x,i)=>i!==d.idx&&d.rects[i].top+d.rects[i].height/2<c).length;
    d.items.forEach((x,i)=>{if(i===d.idx)return;let s=0;if(d.idx<d.to&&i>d.idx&&i<=d.to)s=-d.h;else if(d.idx>d.to&&i>=d.to&&i<d.idx)s=d.h;x.style.transform=s?`translate3d(0,${s}px,0)`:''})});
  const end=e=>{if(!d||e.pointerId!==d.id)return;const {it,items,to,idx}=d;d=null;
    list.classList.add('no-anim');items.forEach(x=>x.style.transform='');it.classList.remove('dragging');list.classList.remove('sorting');
    if(to!==idx){const others=items.filter(x=>x!==it);list.insertBefore(it,others[to]||null)}
    void list.offsetHeight;list.classList.remove('no-anim');onChange&&onChange()};
  list.addEventListener('pointerup',end);list.addEventListener('pointercancel',end)}

/* réordonne une liste avec animation FLIP */
function flipTo(list,sorter){const items=[...list.children];const r0=new Map(items.map(x=>[x,x.getBoundingClientRect().top]));items.sort(sorter).forEach(x=>list.append(x));
  items.forEach(x=>{const dy=r0.get(x)-x.getBoundingClientRect().top;if(!dy)return;x.style.transition='none';x.style.transform=`translate3d(0,${dy}px,0)`;
    requestAnimationFrame(()=>requestAnimationFrame(()=>{x.style.transition='transform .6s cubic-bezier(.2,.8,.2,1)';x.style.transform=''}))})}

/* bouton d'écoute d'extrait (un seul à la fois) */
function bindPreview(root){if(root._pv)return;root._pv=true;root.addEventListener('click',async e=>{const b=e.target.closest('[data-prev]');if(!b)return;e.stopPropagation();
  const on=b.classList.contains('on');$$('[data-prev].on',root).forEach(x=>{x.classList.remove('on');x.innerHTML=I.play});
  if(on){Player.stop();return}b.classList.add('on');b.innerHTML=I.stop;try{await Player.play(b.dataset.prev,b.dataset.from?+b.dataset.from:5)}catch(err){b.classList.remove('on');b.innerHTML=I.play;if(err&&err.name!=='AbortError')toast('Extrait indisponible')}})}

/* ============ CURSEUR PERSO ============ */
/* Lissage indépendant du framerate, étirement selon la vitesse, tout en transform (GPU) */
/* pointeur « comète » : un point corail suivi d'une traînée qui s'efface.
   Dessiné dans un seul canvas, à la cadence de l'écran, et arrêté dès que la souris ne bouge plus. */
function initCursor(){if(!matchMedia('(pointer:fine) and (hover:hover)').matches||navigator.maxTouchPoints>0||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  const root=document.documentElement;root.classList.add('cc');
  const cv=el('<canvas class="cur-comet" aria-hidden="true"></canvas>');document.body.append(cv);const g=cv.getContext('2d');
  let W=0,H=0,dpr=1;const size=()=>{dpr=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;g.setTransform(dpr,0,0,dpr,0,0)};size();
  addEventListener('resize',()=>{size();wake()},{passive:true});
  let px=W/2,py=H/2,hx=px,hy=py,last=0,raf=0,hot=0,hotT=0,down=0,downT=0,txt=false,out=false,vis=0;const pts=[];
  const LIFE=170,COL='255,90,54';
  const frame=t=>{const dt=Math.min(.05,(t-(last||t))/1000)||.016;last=t;
    const k=1-Math.exp(-dt*34);hx+=(px-hx)*k;hy+=(py-hy)*k;
    hot+=(hotT-hot)*(1-Math.exp(-dt*14));down+=(downT-down)*(1-Math.exp(-dt*22));vis+=((out||txt?0:1)-vis)*(1-Math.exp(-dt*16));
    const lp=pts[pts.length-1];if(!lp||Math.hypot(hx-lp.x,hy-lp.y)>.6)pts.push({x:hx,y:hy,t});
    while(pts.length&&t-pts[0].t>LIFE*(1+hot*.35))pts.shift();
    g.clearRect(0,0,W,H);
    const R=(5+hot*3.5)*(1-down*.3);
    if(pts.length>2&&vis>.01){/* ruban effilé d'un seul tenant : pas de perles aux jointures */
      const n=pts.length,L=[],Rt=[];
      for(let a=0;a<n;a++){const p=pts[a],q=pts[Math.min(n-1,a+1)],o=pts[Math.max(0,a-1)];let nx=-(q.y-o.y),ny=q.x-o.x;const d=Math.hypot(nx,ny)||1;nx/=d;ny/=d;
        const w=R*.95*Math.pow(a/(n-1),.8);L.push([p.x+nx*w,p.y+ny*w]);Rt.push([p.x-nx*w,p.y-ny*w])}
      g.beginPath();g.moveTo(L[0][0],L[0][1]);for(let a=1;a<n;a++)g.lineTo(L[a][0],L[a][1]);
      g.arc(hx,hy,R*.95,Math.atan2(L[n-1][1]-hy,L[n-1][0]-hx),Math.atan2(Rt[n-1][1]-hy,Rt[n-1][0]-hx));
      for(let a=n-1;a>=0;a--)g.lineTo(Rt[a][0],Rt[a][1]);g.closePath();
      const gr=g.createLinearGradient(pts[0].x,pts[0].y,hx,hy);gr.addColorStop(0,`rgba(${COL},0)`);gr.addColorStop(1,`rgba(${COL},${.75*vis})`);g.fillStyle=gr;g.fill()}
    if(vis>.01){if(hot>.02){g.beginPath();g.arc(hx,hy,R+7*hot,0,7);g.strokeStyle=`rgba(${COL},${.55*hot*vis})`;g.lineWidth=1.5;g.stroke()}
      g.beginPath();g.arc(hx,hy,R,0,7);g.fillStyle=`rgba(${COL},${vis})`;g.fill()}
    const moving=Math.abs(px-hx)+Math.abs(py-hy)>.3||pts.length>1||Math.abs(hotT-hot)>.01||Math.abs(downT-down)>.01||Math.abs((out||txt?0:1)-vis)>.01;
    if(moving)raf=requestAnimationFrame(frame);else{raf=0;last=0}};
  const wake=()=>{if(!raf)raf=requestAnimationFrame(frame)};
  addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;px=e.clientX;py=e.clientY;out=false;wake()},{passive:true});
  document.addEventListener('pointerover',e=>{const t=e.target;
    hotT=t.closest('a,button,.tchip,.sort-item,.ws span,.seg,.rank,input[type=range],label,[role=button]')?1:0;
    txt=!!t.closest('input:not([type=range]),textarea,[contenteditable=true]');wake()},{passive:true});
  addEventListener('pointerdown',()=>{downT=1;wake()},{passive:true});
  addEventListener('pointerup',()=>{downT=0;wake()},{passive:true});
  document.addEventListener('mouseleave',()=>{out=true;wake()});
  document.addEventListener('mouseenter',()=>{out=false;wake()})}
