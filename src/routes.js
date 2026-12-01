/* ============ ADRESSES DES PAGES + TITRES GOOGLE ============
   Une « route » interne (ex. jeu-paroles, bt-a-nekfeu) correspond à une vraie adresse
   (jeux/termine-les-paroles/, blindtest/nekfeu/). Ce fichier sert aussi au script de
   génération des pages : il ne doit dépendre que des données. */
const SITE_URL='https://massfr.github.io/Punchline/';
const SITE_NAME='Punchline';
const gameSlug=g=>slug(g.title);
const GAME_KW={top10:'fais ton top 10 à l’aveugle',pixel:'devine l’album à partir de la pochette',mix:'devine les deux pochettes mélangées',
  vraie:'trouve la vraie pochette',ordre:'retrouve l’ordre de la tracklist',timeline:'range les sons par année',lettres:'retrouve le nom de l’artiste',
  annee:'devine l’année de sortie',zoom:'devine la pochette en gros plan',mots:'mots mêlés musique',paroles:'jeu de paroles de chansons',
  quiz:'quiz musical en 0,1 seconde',phrase:'devine la chanson avec les paroles',vraiefausse:'vraies ou fausses paroles',indices:'devine l’album en trois indices'};
const themeGenre=t=>THEMES.includes(t)?'rap':VTHEMES.includes(t)?'variete':RTHEMES.includes(t)?'rock':'chanson';
const artistGenre=a=>a.v?'variété française':a.rk?'rock':a.ch?'chanson française':'rap';
const themeTitle=t=>{const g=themeGenre(t);
  return g==='rap'?`Blindtest rap : ${t.name}`:g==='chanson'&&t.id!=='chanson'?`Blindtest chanson française : ${t.name}`:`Blindtest ${t.name}`};
const artistBySlug=s=>ALL_ARTISTS.find(a=>slug(a.n)===s);
const routeQuery=r=>{const i=(r||'').indexOf('?');return i<0?'':r.slice(i)};
const routeBare=r=>{const i=(r||'').indexOf('?');return i<0?(r||''):r.slice(0,i)};

function routeToPath(r){
  const q=routeQuery(r);r=routeBare(r);let p='';
  if(['blindtest','jeux','tierlist','classements'].includes(r))p=r+'/';
  else if(r==='bt-custom')p='blindtest/perso/';
  else if(r.startsWith('bt-a-'))p='blindtest/'+r.slice(5)+'/';
  else if(r.startsWith('bt-'))p='blindtest/'+r.slice(3)+'/';
  else if(r.startsWith('jeu-')){const g=GAMES.find(x=>x.id===r.slice(4));p='jeux/'+(g?gameSlug(g):r.slice(4))+'/'}
  else if(r.startsWith('tier-p-'))p='tierlist/'+r.slice(7)+'/';
  else if(r.startsWith('tier-m-'))p='tierlist/perso/'+r.slice(7)+'/';
  return p+q}

function pathToRoute(p){
  const s=String(p||'').replace(/index\.html$/,'').split('/').filter(Boolean);const [a,b,c]=s;
  if(!a)return '';
  if(a==='blindtest'){if(!b)return 'blindtest';if(b==='perso')return 'bt-custom';
    if(ALL_THEMES.some(t=>t.id===b))return 'bt-'+b;return artistBySlug(b)?'bt-a-'+b:'blindtest'}
  if(a==='jeux'){if(!b)return 'jeux';const g=GAMES.find(x=>gameSlug(x)===b||x.id===b);return g?'jeu-'+g.id:'jeux'}
  if(a==='tierlist'){if(!b)return 'tierlist';if(b==='perso')return c?'tier-m-'+c:'tierlist';
    return TIER_PRESETS.some(x=>x.id===b)?'tier-p-'+b:'tierlist'}
  if(a==='classements')return 'classements';
  return ''}

/* titre, description et texte d'intro de chaque page (index:false = pas dans Google) */
function pageMeta(r){
  r=routeBare(r);const S=' | '+SITE_NAME,FREE='Gratuit, sans inscription.';
  const D='Blindtest rap, rock, variété et chanson française, quiz musical, termine les paroles, devine la pochette : 15 jeux musicaux gratuits, sans inscription.';
  if(!r)return{title:'Punchline — blindtest et jeux musicaux gratuits',h1:'Punchline : blindtest et jeux musicaux gratuits',desc:D,
    intro:'Blindtests de rap, de rock, de variété et de chanson française, mini-jeux musicaux et tierlists. Choisis un thème, un artiste ou un album, écoute les extraits et trouve le titre.'};
  if(r==='blindtest')return{title:'Blindtest musical gratuit : rap, rock, variété, chanson'+S,h1:'Blindtest musical gratuit',
    desc:`${ALL_THEMES.length} blindtests à thème et un blindtest pour chacun des ${ALL_ARTISTS.length} artistes : rap, rock, variété et chanson française. Crée aussi le tien. ${FREE}`,
    intro:`Un extrait de 30 secondes se lance : trouve le titre le plus vite possible. Choisis un thème par genre et par époque, un artiste, ou crée ton blindtest avec les artistes et les albums de ton choix.`};
  if(r==='bt-custom')return{title:'Crée ton blindtest'+S,h1:'Crée ton blindtest',index:false,
    desc:'Choisis tes artistes et tes albums, et joue à ton propre blindtest. '+FREE,intro:'Ton blindtest personnalisé, avec les artistes et les albums de ton choix.'};
  if(r.startsWith('bt-a-')){const a=artistBySlug(r.slice(5));if(a){const g=artistGenre(a);
    return{title:`Blindtest ${a.n} : devine ses morceaux`+S,h1:`Blindtest ${a.n}`,
      desc:`Blindtest ${a.n} gratuit : écoute des extraits de 30 secondes et retrouve les titres de ${a.n}. Choisis tes albums, joue en 4 choix ou en saisie libre. Sans inscription.`,
      intro:`Toute la discographie de ${a.n} en blindtest : albums, EP et singles. Écoute l’extrait, trouve le titre. Tu peux cibler un ou plusieurs albums, et jouer 10, 20, 50 sons ou toute la discographie.`,genre:g}}}
  if(r.startsWith('bt-')){const t=ALL_THEMES.find(x=>x.id===r.slice(3));if(t){const ex=t.artists.slice(0,4).join(', ');
    const yr=t.years?` sortis entre ${t.years[0]} et ${t.years[1]}`:'';
    return{title:themeTitle(t)+S,h1:themeTitle(t),
      desc:`${themeTitle(t)} : 10 extraits${yr}, chez ${t.artists.length} artistes dont ${ex}. ${FREE}`,
      intro:`${t.sub}. 10 extraits${yr}, piochés chez ${t.artists.length} artistes : ${t.artists.join(', ')}.`}}}
  if(r==='jeux')return{title:'Mini-jeux musicaux gratuits : quiz, paroles, pochettes'+S,h1:'Mini-jeux musicaux',
    desc:`${GAMES.length} jeux musicaux gratuits : termine les paroles, quiz éclair, devine la pochette, l’année, l’artiste… Rap, rock, variété et chanson française. ${FREE}`,
    intro:`${GAMES.length} façons de prouver que tu connais tes classiques. Chaque jeu se joue au hasard, par artiste ou par album, et garde ton record.`};
  if(r.startsWith('jeu-')){const g=GAMES.find(x=>x.id===r.slice(4));if(g){const kw=GAME_KW[g.id];
    return{title:`${g.title}${kw?(/[?!]$/.test(g.title)?' — ':' : ')+kw:''}`+S,h1:g.title,
      desc:`${g.desc} Rap, rock, variété ou chanson française, au hasard, par artiste ou par album. ${FREE}`,intro:g.desc}}}
  if(r==='tierlist')return{title:'Tierlist rap, rock et chanson française'+S,h1:'Tierlists musique',
    desc:'Classe les légendes du rap, les groupes de rock, les monuments de la chanson et les albums cultes de S à D, ou crée ta propre tierlist. '+FREE,
    intro:'Glisse les artistes et les albums dans les rangs S, A, B, C et D. Tes tierlists restent enregistrées dans ton navigateur.'};
  if(r.startsWith('tier-p-')){const p=TIER_PRESETS.find(x=>x.id===r.slice(7));if(p){const k=p.kind==='album'?'albums':'artistes';
    return{title:`Tierlist ${p.name}`+S,h1:`Tierlist : ${p.name}`,
      desc:`Classe ${p.items.length} ${k} de S à D : ${p.name}. Glisse, range, compare. ${FREE}`,
      intro:`${p.items.length} ${k} à classer de S à D.`}}}
  if(r.startsWith('tier-m-'))return{title:'Ma tierlist'+S,h1:'Ma tierlist',index:false,desc:'Ta tierlist personnalisée.',intro:''};
  if(r==='classements')return{title:'Classements'+S,h1:'Classements',index:false,desc:'Le top 5 de chaque jeu.',intro:'Le top 5 de chaque jeu.'};
  return pageMeta('')}
