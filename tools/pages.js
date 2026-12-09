// Liste toutes les pages du site avec leur titre, description et contenu lisible sans JavaScript.
// Les liens internes sont écrits href="@@route@@" : build.py les remplace par la bonne adresse.
const vm=require('vm'),fs=require('fs'),path=require('path');
const P=new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>'':P,apply:()=>P,construct:()=>P});
const ctx=vm.createContext({window:P,document:P,localStorage:P,navigator:P,console});
const d=path.join(__dirname,'..','src');
const core=fs.readFileSync(d+'/core.js','utf8');
const helpers=core.match(/const esc=[^\n]*\n/)[0]+core.match(/const norm=[\s\S]*?\.trim\(\);\n/)[0]+core.match(/const slug=[^\n]*\n/)[0];
const body=`
const L=(r,t)=>'<a href="@@'+r+'@@">'+esc(t)+'</a>';
const ul=items=>'<ul>'+items.map(x=>'<li>'+x+'</li>').join('')+'</ul>';
const GROUPS=[['Rap',THEMES,ARTISTS],['Variété française',VTHEMES,VARIETE],['Rock',RTHEMES,ROCK],['Chanson française',CTHEMES,CHANSON]];
const byName=l=>[...l].sort((a,b)=>a.n.localeCompare(b.n,'fr'));
const themesBlock=()=>GROUPS.map(([g,ts])=>'<h3>Blindtests '+esc(g.toLowerCase())+'</h3>'+ul(ts.map(t=>L('bt-'+t.id,themeTitle(t))))).join('');
const gamesBlock=()=>ul(GAMES.map(g=>L('jeu-'+g.id,g.title)+' : '+esc(g.desc)));
const tiersBlock=()=>ul(TIER_PRESETS.map(p=>L('tier-p-'+p.id,'Tierlist '+p.name)));
const pages=[];
const add=(route,extra,crumbs)=>{const m=pageMeta(route);pages.push({route,path:routeToPath(route),title:m.title,desc:m.desc,index:m.index!==false,
  html:'<h1>'+esc(m.h1)+'</h1>'+(m.intro?'<p>'+esc(m.intro)+'</p>':'')+(extra||''),crumbs:crumbs||[]})};
const C={home:['','Accueil'],bt:['blindtest','Blindtest'],jx:['jeux','Mini-jeux'],tl:['tierlist','Tierlist']};
add('','<h2>Blindtests</h2>'+themesBlock()+'<h2>Mini-jeux musicaux</h2>'+gamesBlock()+'<h2>Tierlists</h2>'+tiersBlock());
add('blindtest',themesBlock()+'<h2>Blindtest par artiste</h2>'+GROUPS.map(([g,,as])=>'<h3>'+esc(g)+'</h3>'+ul(byName(as).map(a=>L('bt-a-'+slug(a.n),'Blindtest '+a.n)))).join(''),[C.home]);
for(const [g,ts,as] of GROUPS)for(const t of ts){
  const arts=t.artists.map(n=>ALL_ARTISTS.find(a=>a.n===n)).filter(Boolean);
  add('bt-'+t.id,'<h2>Les artistes de ce blindtest</h2>'+ul(arts.map(a=>L('bt-a-'+slug(a.n),'Blindtest '+a.n)))+
    '<h2>Autres blindtests '+esc(g.toLowerCase())+'</h2>'+ul(ts.filter(x=>x!==t).map(x=>L('bt-'+x.id,themeTitle(x)))),[C.home,C.bt]);
  }
for(const [g,ts,as] of GROUPS)for(const a of as){
  const inT=ALL_THEMES.filter(t=>t.artists.includes(a.n));
  const near=byName(as);const i=near.indexOf(a);const others=[...near.slice(i+1),...near.slice(0,i)].slice(0,12);
  add('bt-a-'+slug(a.n),(inT.length?'<h2>'+esc(a.n)+' dans les blindtests à thème</h2>'+ul(inT.map(t=>L('bt-'+t.id,themeTitle(t)))):'')+
    '<h2>Autres blindtests '+esc(g.toLowerCase())+'</h2>'+ul(others.map(x=>L('bt-a-'+slug(x.n),'Blindtest '+x.n)))+
    '<h2>Joue aussi avec '+esc(a.n)+'</h2>'+ul(['paroles','phrase','quiz','pixel','annee'].map(id=>GAMES.find(x=>x.id===id)).filter(Boolean).map(x=>L('jeu-'+x.id,x.title))),[C.home,C.bt]);
}
add('bt-custom','',[C.home,C.bt]);
add('jeux',gamesBlock(),[C.home]);
for(const x of GAMES)add('jeu-'+x.id,'<h2>Les autres mini-jeux</h2>'+ul(GAMES.filter(y=>y!==x).map(y=>L('jeu-'+y.id,y.title))),[C.home,C.jx]);
add('tierlist',tiersBlock(),[C.home]);
for(const p of TIER_PRESETS)add('tier-p-'+p.id,'<h2>À classer</h2>'+ul(p.items.map(it=>esc(Array.isArray(it)?(it[1]&&p.kind==='album'?it[0]+' — '+it[1]:it[0]):(it.label||it.n||it))))+
  '<h2>Autres tierlists</h2>'+ul(TIER_PRESETS.filter(y=>y!==p).map(y=>L('tier-p-'+y.id,'Tierlist '+y.name))),[C.home,C.tl]);
add('classements','',[C.home]);
const foot={blind:GROUPS.map(([g,ts])=>[('bt-'+ts[0].id),'Blindtest '+g.toLowerCase()]),games:GAMES.map(g=>['jeu-'+g.id,g.title]),tiers:TIER_PRESETS.map(p=>['tier-p-'+p.id,p.name])};
const wall=['albums-cultes','albums-rock','albums-chanson'].flatMap(id=>TIER_PRESETS.find(p=>p.id===id).items).filter(x=>x[2]).map(x=>({n:x[0],u:ART(x[2],300)}));
globalThis.__o={pages,foot,wall,routes:Object.fromEntries(pages.map(p=>[p.route,p.path])),SITE_URL};
`;
const src=helpers+['data.js','routes.js','games.js'].map(f=>fs.readFileSync(d+'/'+f,'utf8')).join('\n')+body;
vm.runInContext(src,ctx);
process.stdout.write(JSON.stringify(ctx.__o));
