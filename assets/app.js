/* ============ DONNÉES : artistes, thèmes de blindtest, presets de tierlist ============ */
/* tags : c=âge d'or · d=années 2010 · n=nouvelle école · m=Marseille · b=Belgique
          t=tubes · l=lyricistes · r=drill/trap · g=groupes & duos · s=mélancolie */
const ARTISTS = [
  ['Booba','cdr'],['PNL','dgs'],['Nekfeu','dls'],['Orelsan','dlt'],['Damso','dbs'],['Ninho','dt'],
  ['Jul','dmt'],['SCH','dms'],['Niska','dtr'],['Lomepal','dls'],['Laylow','ns'],['Hamza','dbs'],
  ['Freeze Corleone','nr'],['Gazo','nr'],['Tiakola','nt'],['Werenoi','n'],['Kaaris','dr'],['Rohff','c'],
  ['IAM','cmgl'],['Suprême NTM','cg'],['MC Solaar','cl'],['Oxmo Puccino','cl'],["Diam's",'c'],['Kery James','cl'],
  ['113','cg'],['Sniper','cg'],['Fonky Family','cmg'],['Sinik','c'],['Lino','cl'],['La Fouine','c'],
  ["Sexion d'Assaut",'dg'],['GIMS','dt'],['Soprano','mt'],['Alonzo','mt'],['Naps','mt'],['Soso Maness','m'],
  ["L'Algérino",'mt'],['Keny Arkana','ml'],['Kofs','m'],['Gambino La MG','m'],['Soolking','t'],["Heuss l'Enfoiré",'t'],
  ['Bigflo & Oli','tg'],['Vald','d'],['Lacrim','d'],['MHD','dt'],['Alpha Wann','l'],['Médine','l'],
  ['Youssoupha','l'],['Dinos','ls'],['Josman','ls'],["Jok'Air",'s'],['Koba LaD','nr'],['Kalash Criminel','r'],
  ['Gradur','r'],['Leto','nr'],['Ziak','nr'],['SDM','n'],['Guy2Bezbar','n'],['Kerchak','nr'],
  ['Zola','n'],['PLK','d'],['Maes','d'],['Shay','b'],['Caballero & JeanJass','bg'],['Roméo Elvis','b'],
  ['Krisy','b'],['Green Montana','b'],['Isha','bl'],['Frenetik','b'],['Disiz','l'],['Kekra','r'],
  ["Rim'K",'c'],["L'Entourage",'g'],['1995','g'],['Lefa','d']
].map(([n,tags])=>({n,tags}));

const byTag = t => ARTISTS.filter(a=>a.tags.includes(t)).map(a=>a.n);

const THEMES = [
  {id:'age-d-or',   name:"L'âge d'or",       sub:'90s – 2000s',          col:'#ff5a36', artists:byTag('c')},
  {id:'annees-2010',name:'Les années 2010',  sub:'Streaming & bangers',  col:'#7c5cff', artists:byTag('d')},
  {id:'nouvelle',   name:'Nouvelle école',   sub:'La relève',            col:'#16c79a', artists:byTag('n')},
  {id:'marseille',  name:'Marseille',        sub:'Le son du Sud',        col:'#ffb000', artists:byTag('m')},
  {id:'belgique',   name:'Belgique',         sub:'Bruxelles arrive',     col:'#ff3d7f', artists:byTag('b')},
  {id:'tubes',      name:'Tubes de l’été',   sub:'Ça tourne en radio',   col:'#00b3ff', artists:byTag('t')},
  {id:'plumes',     name:'Les plumes',       sub:'Lyricistes',           col:'#c6f432', artists:byTag('l')},
  {id:'drill',      name:'Drill & trap',     sub:'808 qui cognent',      col:'#ff7a00', artists:byTag('r')},
  {id:'groupes',    name:'Groupes & duos',   sub:'À plusieurs',          col:'#4dd2ff', artists:byTag('g')},
  {id:'melancolie', name:'Mélancolie',       sub:'Sons de 3 h du mat’',  col:'#b388ff', artists:byTag('s')}
];

/* pochettes iTunes : chemin relatif, taille à insérer */
const ART=(p,s=600)=>p?'https://is1-ssl.mzstatic.com/image/thumb/'+p+'/'+s+'x'+s+'bb.jpg':null;

/* VARIÉTÉ FRANÇAISE — décennies d'activité : 9 = 90s, 0 = 2000s, 1 = 2010 → aujourd'hui */
const VARIETE = [
  ['Jean-Jacques Goldman','9'],['Céline Dion','90'],['Mylène Farmer','901'],['Patrick Bruel','90'],['Pascal Obispo','90'],['Florent Pagny','901'],
  ['Johnny Hallyday','90'],['Zazie','90'],['Patricia Kaas','9'],['Vanessa Paradis','90'],['Lara Fabian','90'],['Garou','0'],
  ['Alain Souchon','90'],['Francis Cabrel','90'],['Indochine','901'],['Louise Attaque','90'],['Alizée','0'],['Lorie','0'],
  ['Jenifer','01'],['Calogero','01'],['Christophe Maé','01'],['Raphaël','0'],['Bénabar','0'],['Corneille','0'],
  ['Amel Bent','01'],['Grégoire','0'],['Julien Doré','01'],['Olivia Ruiz','0'],['Tal','1'],['M. Pokora','01'],
  ['Yannick Noah','0'],['Zaz','1'],['-M-','901'],['Stromae','01'],['Indila','1'],['Louane','1'],
  ['Kendji Girac','1'],['Vianney','1'],['Angèle','1'],['Christine and the Queens','1'],['Clara Luciani','1'],['Juliette Armanet','1'],
  ['Slimane','1'],['Amir','1'],['Pomme','1'],['Aya Nakamura','1'],['Santa','1'],['Zaho de Sagazan','1'],
  ['Claudio Capéo','1'],['Boulevard des Airs','1'],['Hoshi','1'],['Jain','1'],['Pierre Garnier','1'],['Videoclub','1']
].map(([n,tags])=>({n,tags,v:true}));
const vEra=t=>VARIETE.filter(a=>a.tags.includes(t)).map(a=>a.n);
const VTHEMES = [
  {id:'variete',    name:'Variété française', sub:'De 1990 à aujourd’hui', col:'#ff8fb1', artists:VARIETE.map(a=>a.n), years:[1990,2026]},
  {id:'variete-90', name:'Variété 90s',       sub:'Les années Top 50',      col:'#ffd166', artists:vEra('9'), years:[1990,1999]},
  {id:'variete-00', name:'Variété 2000s',     sub:'Star Ac’ et tubes radio',col:'#9be564', artists:vEra('0'), years:[2000,2009]},
  {id:'variete-10', name:'Variété 2010 → 2026',sub:'La pop d’aujourd’hui',  col:'#7ad7f0', artists:vEra('1'), years:[2010,2026]}
];

/* ROCK — décennies : 8 = 80s, 9 = 90s, 0 = 2000s, 1 = 2010 → aujourd'hui ; f = rock français */
const ROCK = [
  ['Queen','8'],['U2','890'],['The Cure','89'],['Depeche Mode','89'],["Guns N' Roses",'89'],['Bon Jovi','89'],['AC/DC','89'],['Metallica','890'],
  ['Dire Straits','8'],['The Police','8'],['Téléphone','8f'],['Trust','8f'],['Noir Désir','89f'],['INXS','8'],['R.E.M.','89'],['Iron Maiden','8'],['Europe','8'],
  ['Nirvana','9'],['Pearl Jam','9'],['Red Hot Chili Peppers','901'],['Oasis','90'],['Blur','9'],['Radiohead','90'],['Green Day','901'],['The Offspring','90'],
  ['Foo Fighters','901'],['Rage Against the Machine','9'],['The Smashing Pumpkins','9'],['Placebo','90'],['Matmatah','9f'],['Garbage','9'],
  ['Linkin Park','01'],['The Strokes','0'],['Arctic Monkeys','01'],['Muse','01'],['Coldplay','01'],['The Killers','01'],['Franz Ferdinand','0'],['System of a Down','0'],
  ['Kings of Leon','01'],['Evanescence','0'],['The White Stripes','0'],['Queens of the Stone Age','0'],['Kyo','0f'],['Superbus','0f'],['BB Brunes','0f'],['Shaka Ponk','01f'],
  ['Imagine Dragons','1'],['Royal Blood','1'],['Måneskin','1'],['Twenty One Pilots','1'],['The Black Keys','01'],['Greta Van Fleet','1'],['Tame Impala','1'],
  ['Last Train','1f'],['Skip the Use','1f'],['Fall Out Boy','01'],['Paramore','01'],['Foals','1']
].map(([n,tags])=>({n,tags,rk:true}));
const rEra=t=>ROCK.filter(a=>a.tags.includes(t)).map(a=>a.n);
const RTHEMES = [
  {id:'rock',      name:'Rock',              sub:'De 1980 à aujourd’hui', col:'#e84a5f', artists:ROCK.map(a=>a.n), years:[1980,2026]},
  {id:'rock-80',   name:'Rock 80s',          sub:'Stades et synthés',     col:'#f6a04d', artists:rEra('8'), years:[1980,1989]},
  {id:'rock-90',   name:'Rock 90s',          sub:'Grunge et britpop',     col:'#8bd3c7', artists:rEra('9'), years:[1990,1999]},
  {id:'rock-00',   name:'Rock 2000s',        sub:'Le retour des guitares',col:'#b0a1ff', artists:rEra('0'), years:[2000,2009]},
  {id:'rock-10',   name:'Rock 2010 → 2026',  sub:'La nouvelle vague',     col:'#ffd23f', artists:rEra('1'), years:[2010,2026]},
  {id:'rock-fr',   name:'Rock français',     sub:'De Téléphone à Last Train', col:'#5ad1ff', artists:ROCK.filter(a=>a.tags.includes('f')).map(a=>a.n), years:[1980,2026]}
];

/* CHANSON FRANÇAISE — périodes : 5 = années 50-60, 7 = années 70, 8 = années 80 */
const CHANSON = [
  ['Charles Aznavour','57'],['Jacques Brel','5'],['Édith Piaf','5'],['Georges Brassens','57'],['Serge Gainsbourg','578'],['Barbara','57'],
  ['Léo Ferré','57'],['Jean Ferrat','57'],['Gilbert Bécaud','57'],['Yves Montand','5'],['Dalida','578'],['Claude François','57'],
  ['Joe Dassin','57'],['Michel Sardou','78'],['Françoise Hardy','57'],['Serge Reggiani','57'],
  ['Michel Polnareff','57'],['Julien Clerc','78'],['Michel Berger','78'],['France Gall','578'],['Véronique Sanson','78'],['Renaud','78'],
  ['Alain Bashung','8'],['Jacques Dutronc','57'],['Daniel Balavoine','78'],['William Sheller','78'],['Nino Ferrer','57'],['Christophe','57'],
  ['Hugues Aufray','5'],['Mireille Mathieu','57'],['Nana Mouskouri','57'],['Enrico Macias','57']
].map(([n,tags])=>({n,tags,ch:true}));
const cEra=t=>CHANSON.filter(a=>a.tags.includes(t)).map(a=>a.n);
const CTHEMES = [
  {id:'chanson',    name:'Chanson française',  sub:'Les monuments',          col:'#e9c46a', artists:CHANSON.map(a=>a.n)},
  {id:'chanson-60', name:'Années 50-60',       sub:'Piaf, Brel, Aznavour…',  col:'#f4a6a6', artists:cEra('5'), years:[1950,1969]},
  {id:'chanson-70', name:'Années 70',          sub:'Les grandes voix',       col:'#9ad1d4', artists:cEra('7'), years:[1970,1979]},
  {id:'chanson-80', name:'Années 80',          sub:'Balavoine, Renaud, Bashung…', col:'#c3a6ff', artists:cEra('8'), years:[1980,1989]}
];
const ALL_THEMES=[...THEMES,...VTHEMES,...RTHEMES,...CTHEMES], ALL_ARTISTS=[...ARTISTS,...VARIETE,...ROCK,...CHANSON];

const TIER_PRESETS = [
  {id:'legendes', name:'Les légendes du rap FR', kind:'text',
   items:['IAM','Suprême NTM','MC Solaar','Oxmo Puccino','Booba','Rohff',"Diam's",'Kery James','Fonky Family','Sniper','113','Lino','Sinik','La Fouine',"Rim'K",'Disiz']},
  {id:'generation-2010', name:'Génération 2010', kind:'text',
   items:['PNL','Nekfeu','Orelsan','Damso','Ninho','Jul','SCH','Niska','Lomepal','Vald','Kaaris','Lacrim','MHD','Hamza','Alpha Wann',"Sexion d'Assaut",'GIMS','Bigflo & Oli']},
  {id:'releve', name:'La relève', kind:'text',
   items:['Gazo','Tiakola','Werenoi','Freeze Corleone','Laylow','Ziak','SDM','Leto','Koba LaD','Guy2Bezbar','Kerchak','Zola','Green Montana','Josman','Dinos']},
  {id:'albums-cultes', name:'Albums cultes', kind:'album',
   items:[["L'école du micro d'argent",'IAM','Music114/v4/2b/49/16/2b4916bd-1b8e-d14f-8b25-bafd3ab465ae/724384699154.jpg'],['Paris sous les bombes','Suprême NTM','Music128/v4/ee/52/1d/ee521d7b-b3ef-b218-0ede-7e253c7b5a7e/5099747843280.jpg'],['Prose combat','MC Solaar','Music211/v4/3d/bc/b1/3dbcb187-7118-36cc-b99b-59c17a09d36b/21UMGIM67281.rgb.jpg'],
     ['Opéra Puccino','Oxmo Puccino','Music115/v4/bd/a3/01/bda30159-acb5-1627-cf6d-685caafa4f69/cover.jpg'],['Temps mort','Booba','Music116/v4/ea/01/a7/ea01a763-3ed4-83b4-ccfa-032ebb788de8/18UMGIM62914.rgb.jpg'],['La fierté des nôtres','Rohff','Music211/v4/7d/b2/94/7db29424-9fb4-0985-cf86-43d88e0ae09a/724357176859.jpg'],['Si Dieu veut…','Fonky Family','Music/11/5b/15/mzi.wlbbewst.jpg'],
     ['Dans ma bulle',"Diam's",'Music114/v4/59/06/48/59064806-88e7-e2e9-a0c5-02b80ce8f6ee/dj.kvxkivkc.jpg'],['Du rire aux larmes','Sniper','Music124/v4/84/ed/86/84ed863f-ec58-9ac9-22bc-858c81eb2504/mzi.nbutgxow.jpg'],["L'école des points vitaux","Sexion d'Assaut",'Music/8c/94/00/mzi.smkgyzob.jpg'],
     ['Feu','Nekfeu','Music116/v4/fc/88/29/fc8829db-b4de-a366-70e0-3cf6cb53a81b/15UMGIM20685.rgb.jpg'],['Cyborg','Nekfeu','Music126/v4/a5/d3/9b/a5d39bd2-be6a-8009-20c6-66c95bd3b0da/16UMGIM79535.rgb.jpg'],['La fête est finie','Orelsan','Music221/v4/b4/3a/b3/b43ab341-83c5-0cd8-9493-d2149122b763/3596973519320.jpg'],['Civilisation','Orelsan','Music221/v4/ce/1b/fc/ce1bfc78-00af-78ad-8b5b-cf19ff8e604b/3596974065826.jpg'],
     ['Dans la légende','PNL','Music113/v4/49/69/4d/49694dd1-bea5-e484-01da-45475b44ab60/cover.jpg'],['Ipséité','Damso','Music126/v4/2d/8b/e6/2d8be617-440c-5c4f-7a05-b960e880b548/17UMGIM88656.rgb.jpg'],['Destin','Ninho','Music115/v4/ab/c5/ea/abc5eab6-1a33-3910-6f96-3954d76c5815/190295460259.jpg'],['JVLIVS','SCH','Music124/v4/cb/33/7e/cb337e71-7227-ce0f-fb61-214637c01c28/190295538347.jpg'],['Jeannine','Lomepal','Music124/v4/7d/d3/63/7dd3633b-dd3b-d722-b123-624a116fdb1b/3663729070555_cover.jpg'],
     ['Trinity','Laylow','Music115/v4/b4/a0/e2/b4a0e2d3-7c54-497d-ea47-ab7fbae68f35/886448299769.jpg'],['Paradise','Hamza','Music124/v4/67/00/44/67004450-0769-af28-4bb1-3688b0273780/190295470937.jpg'],['LMF','Freeze Corleone','Music115/v4/c6/3f/25/c63f2595-df58-09ba-4b52-ad5baa51cb43/20UMGIM57021.rgb.jpg'],["Une main lave l'autre",'Alpha Wann','Music122/v4/4e/24/60/4e2460a7-c651-bdc8-eb8b-48b7ef64cfed/0602577009884_cover.jpg'],['KMT','Gazo','Music211/v4/93/c7/e1/93c7e142-99a9-cfc5-620b-cb8c8a2719b9/dj.zyrjnfhd.jpg'],
     ['Mélo','Tiakola','Music122/v4/4d/83/55/4d835585-8eb5-d3cf-341a-1266a5cd0b55/196589070982.jpg'],['Or noir','Kaaris','Music124/v4/33/ca/b7/33cab7a5-c7b8-72d3-a579-b8e30c0d38b6/00602537560448.rgb.jpg'],['XEU','Vald','Music221/v4/35/be/fc/35befc12-ecd5-7e75-ca49-df47d31fa337/602567361527_cover.jpg']]},
  {id:'groupes-rock', name:'Groupes de rock (1980 → 2026)', kind:'text',
   items:['Queen','U2','The Cure',"Guns N' Roses",'AC/DC','Metallica','Téléphone','Noir Désir','Nirvana','Red Hot Chili Peppers','Oasis','Radiohead','Green Day','Foo Fighters','Linkin Park','Arctic Monkeys','Muse','Coldplay','The Strokes','Imagine Dragons','Måneskin','Shaka Ponk']},
  {id:'albums-rock', name:'Albums rock cultes', kind:'album',
   items:[["Back in Black", "AC/DC", "Music115/v4/1e/14/58/1e145814-281a-58e0-3ab1-145f5d1af421/886443673441.jpg"], ["Appetite for Destruction", "Guns N' Roses", "Music125/v4/a0/4d/c4/a04dc484-03cc-02aa-fa82-5334fcb4bc16/18UMGIM24878.rgb.jpg"], ["The Joshua Tree", "U2", "Music115/v4/8f/e2/c3/8fe2c384-f6cb-9af7-371d-2b6a9b204e59/17UMGIM79292.rgb.jpg"], ["Achtung Baby", "U2", "Music116/v4/fe/5e/4f/fe5e4f79-c74f-c39e-39dc-4c8a952b9665/17UMGIM98829.rgb.jpg"], ["Disintegration", "The Cure", "Music221/v4/e0/e4/c9/e0e4c982-1faa-c619-95ed-3fd1920eac8c/09UMGIM40204.rgb.jpg"], ["Nevermind", "Nirvana", "Music115/v4/95/fd/b9/95fdb9b2-6d2b-92a6-97f2-51c1a6d77f1a/00602527874609.rgb.jpg"], ["Ten", "Pearl Jam", "Music221/v4/e0/e1/7c/e0e17cf0-62e5-6312-f3df-2462960cc8f1/884977724745.jpg"], ["Metallica (Black Album)", "Metallica", "Music125/v4/c6/9b/1d/c69b1ddb-f873-53b4-9fc9-87ca49af2062/21UMGIM48676.rgb.jpg"], ["Blood Sugar Sex Magik", "Red Hot Chili Peppers", "Music125/v4/2b/2b/56/2b2b564c-e21e-bd40-a8cf-cb47dedcb7df/093624932147.jpg"], ["OK Computer", "Radiohead", "Music116/v4/07/60/ba/0760ba0f-148c-b18f-d0ff-169ee96f3af5/634904078164.png"], ["(What's the Story) Morning Glory?", "Oasis", "Music113/v4/04/92/e0/0492e08b-cbcc-9969-9ad6-8f5a0888068c/5051961007107.jpg"], ["Dookie", "Green Day", "Music125/v4/88/83/e7/8883e74b-1b7c-0725-09de-21e4e00d54b5/093624915713.jpg"], ["Rage Against the Machine", "Rage Against the Machine", "Music115/v4/8e/08/bf/8e08bf66-8690-1ba7-affb-fe173c08623d/074645295923.jpg"], ["Tostaky", "Noir Désir", "Music128/v4/e9/0e/6f/e90e6fe7-6ae1-7c73-be27-47c913718ce7/00731451759826.rgb.jpg"], ["Hybrid Theory", "Linkin Park", "Features115/v4/f0/31/b2/f031b2b2-bcf0-6102-426f-e0b2c7437415/dj.vrgpwamf.jpg"], ["Is This It", "The Strokes", "Music221/v4/cf/18/7b/cf187bcd-029d-5167-bab6-87219f32d95a/078636804521.jpg"], ["Elephant", "The White Stripes", "Music114/v4/07/25/09/0725098a-09f4-f240-e551-94384a590371/886448799009.jpg"], ["Absolution", "Muse", "Music126/v4/4a/73/ab/4a73abdf-1d55-b3fe-484d-e023a507428e/5054197904233.jpg"], ["American Idiot", "Green Day", "Music115/v4/0e/17/f0/0e17f011-aadf-d4d1-1c7e-b61ce39f968b/093624947301.jpg"], ["Hot Fuss", "The Killers", "Music116/v4/07/1a/5a/071a5aee-6e42-060c-35b9-6a6e45b9ea59/06UMGIM10441.rgb.jpg"], ["Toxicity", "System of a Down", "Music125/v4/82/51/52/825152b4-9423-b23b-c036-cc67ead732d4/888888046775.jpg"], ["A Rush of Blood to the Head", "Coldplay", "Music115/v4/b9/b4/2a/b9b42ad1-1e25-5096-da43-497a247e69a3/190295978051.jpg"], ["AM", "Arctic Monkeys", "Music211/v4/69/9c/b5/699cb5d6-115c-ff73-9d26-e57ea4350d72/887828031795.png"], ["Night Visions", "Imagine Dragons", "Music122/v4/c1/1a/fa/c11afaa1-26fc-9829-a6cf-9d1dd228ec06/12UMGIM46901.rgb.jpg"], ["Brothers", "The Black Keys", "Music124/v4/45/98/c6/4598c6f0-b6dd-8909-ac3e-0272c4453121/075597916430.jpg"], ["Smash", "The Offspring", "Music116/v4/0a/a7/73/0aa773c6-b990-b2c8-6654-cc162501d0f3/0045778643264.png"]]},
  {id:'monuments', name:'Monuments de la chanson', kind:'text',
   items:['Charles Aznavour','Jacques Brel','Édith Piaf','Georges Brassens','Serge Gainsbourg','Barbara','Léo Ferré','Jean Ferrat','Dalida','Claude François','Joe Dassin','Michel Sardou','Françoise Hardy','Michel Polnareff','France Gall','Véronique Sanson','Renaud','Alain Bashung','Daniel Balavoine','Christophe']},
  {id:'albums-chanson', name:'Albums cultes de la chanson', kind:'album',
   items:[["La Bohème", "Charles Aznavour", "Music221/v4/a4/14/ab/a414ab4b-5f90-6ded-2f53-36ffb610ad6c/24UMGIM35045.rgb.jpg"], ["Les Marquises", "Jacques Brel", "Music125/v4/a4/9f/32/a49f3271-ae26-dbb5-e356-ff4e06647ac6/00602567778264.rgb.jpg"], ["Histoire de Melody Nelson", "Serge Gainsbourg", "Music125/v4/00/39/81/0039819b-41ce-cb07-53ea-7ecf1c523228/15UMGIM60798.rgb.jpg"], ["L'homme à tête de chou", "Serge Gainsbourg", "Music122/v4/2b/ab/46/2bab4676-d887-3c23-f486-7126849125d5/15UMGIM70660.rgb.jpg"], ["Le soleil noir", "Barbara", "Music128/v4/b2/fe/63/b2fe63f4-9f93-005d-d3b2-16a119d4566d/00602527495064.rgb.jpg"], ["Tous les garçons et les filles", "Françoise Hardy", "Music124/v4/7f/7b/dc/7f7bdc20-f53f-44d4-07fa-e6585ec60aa3/888880377333.jpg"], ["Babacar", "France Gall", "Music124/v4/65/fe/18/65fe18fa-6ebb-9ac8-1ea8-f30594a72f47/825646585038.jpg"], ["Beauséjour", "Michel Berger", "Music115/v4/89/c5/ad/89c5ad4c-444c-e9ae-5053-5df7e7420a63/825646588091.jpg"], ["Sauver l'amour", "Daniel Balavoine", "Music124/v4/7c/40/ff/7c40ff41-a6ee-1b32-60b1-1135467e1fa0/20UMGIM87780.rgb.jpg"], ["Morgane de toi", "Renaud", "Music221/v4/d8/07/14/d80714ae-18b7-0ed7-0e1e-0e2189468211/13UAAIM43707.rgb.jpg"], ["Osez Joséphine", "Alain Bashung", "Music128/v4/ee/36/52/ee3652ac-519c-88ac-5e9a-3b17113731da/00731451148521.rgb.jpg"], ["Les mots bleus", "Christophe", "Music118/v4/22/ab/4d/22ab4d32-a863-0070-a7e3-faab398f7f09/0886443867352.jpg"], ["Les Champs-Élysées", "Joe Dassin", "Music124/v4/b0/49/34/b0493458-4f94-3848-05e8-ed69f560d59a/mzi.wpxhivwn.jpg"], ["La maladie d'amour", "Michel Sardou", "Music115/v4/5d/99/07/5d990734-91e9-4051-0606-57fd3f368a3b/00602498198469.rgb.jpg"], ["Gigi l'amoroso", "Dalida", "Music211/v4/ab/cc/f5/abccf551-a067-5eaa-53ee-8aaa7167bffa/24UMGIM21844.rgb.jpg"], ["La montagne", "Jean Ferrat", "Music118/v4/75/ef/dc/75efdc50-ac82-75fa-4beb-06d27e26a3bb/00600753283790.rgb.jpg"]]}
];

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

/* ============ DÉMARRAGE ============ */
{
  const vol=$('#vol');vol.value=Player.vol;vol.oninput=()=>Player.setVol(+vol.value);
  $('.vol').insertAdjacentHTML('afterbegin',I.vol);
  $('.nojs')?.remove();paintLevel();initCursor();Analytics.init();
  if(PATH_MODE){
    /* anciens liens en # : on bascule vers la vraie adresse */
    const lh=decodeURIComponent(location.hash.slice(1));if(lh&&!document.getElementById(lh))history.replaceState(null,'',href(lh));
    linkify(document.querySelector('.top'));linkify(document.querySelector('.site-foot'));
    addEventListener('popstate',render);
    document.addEventListener('click',e=>{if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
      const a=e.target.closest('a[href]');if(!a||a.target||a.hasAttribute('download'))return;
      const raw=a.getAttribute('href');let r;
      if(raw.startsWith('#'))r=raw.slice(1);
      else if(a.origin===location.origin&&a.pathname.startsWith(BASE))r=pathToRoute(decodeURIComponent(a.pathname).slice(BASE.length))+a.search;
      else return;
      e.preventDefault();if(r===curRoute()){scrollForRoute(routeBare(r),true);return}navTo(r)});
  }else{addEventListener('hashchange',render);
    /* même rubrique recliquée : on y retourne au lieu de ne rien faire */
    document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const r=decodeURIComponent(a.getAttribute('href').slice(1));if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();if(r===curRoute())scrollForRoute(routeBare(r),true);else navTo(r)})}
  render();
}
