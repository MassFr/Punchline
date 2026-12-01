// Évalue data.js + games.js hors navigateur pour récupérer jeux, thèmes, artistes, presets
const vm=require('vm'),fs=require('fs'),path=require('path');
const P=new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>'':P,apply:()=>P,construct:()=>P});
const ctx=vm.createContext({window:P,document:P,localStorage:P,navigator:P,console});
const d=path.join(__dirname,'..','src');
const tail=`;globalThis.__o={themes:ALL_THEMES.map(t=>({id:t.id,name:t.name,sub:t.sub,artists:t.artists,years:t.years||null})),
games:GAMES.map(g=>({id:g.id,title:g.title,desc:g.desc||g.sub||g.d||''})),
presets:TIER_PRESETS.map(p=>({id:p.id,name:p.name,n:p.items.length,kind:p.kind||''})),
artists:ALL_ARTISTS.map(a=>({n:a.n,v:!!a.v,rk:!!a.rk,ch:!!a.ch}))}`;
vm.runInContext(fs.readFileSync(d+'/data.js','utf8')+'\n'+fs.readFileSync(d+'/games.js','utf8')+tail,ctx);
process.stdout.write(JSON.stringify(ctx.__o));
