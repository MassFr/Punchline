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
