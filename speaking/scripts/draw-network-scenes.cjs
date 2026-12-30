/* Practice illustrations from user descriptions; these are not exam screenshots. */
const fs=require('fs');fs.mkdirSync('dist/images/network',{recursive:true});
const stroke='#34495b',ink='#315266',green='#72aa8f',orange='#eaa15e';
const rect=(x,y,w,h,fill='#fff',r=8)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="3"/>`;
const line=(x,y,X,Y,c=stroke,width=5)=>`<path d="M${x} ${y} L${X} ${Y}" fill="none" stroke="${c}" stroke-width="${width}" stroke-linecap="round"/>`;
const circle=(x,y,r,fill='#fff')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="3"/>`;
const text=(x,y,t,size=20)=>`<text x="${x}" y="${y}" font-family="Arial,sans-serif" font-size="${size}" fill="${ink}" text-anchor="middle">${t}</text>`;
const path=(d,fill)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="3" stroke-linejoin="round"/>`;
function person(x,y,color='#76a6c3',pose='stand',scale=1){return `<g transform="translate(${x} ${y}) scale(${scale})">`+circle(0,0,20,'#eec5a2')+path('M-20 -6 Q-18 -30 5 -22 Q24 -20 21 0 Q10 -12 -20 -6', '#615349')+path('M-23 30 Q0 18 23 30 L27 96 L-27 96 Z',color)+line(-14,96,pose==='sit'?-44:-17,pose==='sit'?108:147)+line(pose==='sit'?-44:-17,pose==='sit'?108:147,pose==='sit'?-38:-26,pose==='sit'?148:149)+line(14,96,pose==='sit'?42:18,pose==='sit'?108:147)+line(pose==='sit'?42:18,pose==='sit'?108:147,pose==='sit'?46:29,pose==='sit'?148:149)+line(-22,35,pose==='reach'?-65:-36,pose==='reach'?49:85)+line(22,35,pose==='reach'?70:39,pose==='reach'?49:82)+circle(-6,2,1.2,stroke)+circle(6,2,1.2,stroke)+`<path d="M-6 10 Q0 15 7 10" fill="none" stroke="${stroke}" stroke-width="2"/></g>`;}
const table=(x=130,y=255,w=380)=>rect(x,y,w,18,'#c6ac89',4)+line(x+22,y+18,x+22,365)+line(x+w-22,y+18,x+w-22,365);
const book=(x,y,color='#e4a266')=>rect(x,y,45,36,color,3)+line(x+8,y+3,x+8,y+33,'#fff',2);
const paper=(x,y,w=58,h=77,label='')=>rect(x,y,w,h,'#fff',3)+(label?text(x+w/2,y+24,label,17):'')+line(x+10,y+39,x+w-10,y+39,'#92a6af',2)+line(x+10,y+51,x+w-10,y+51,'#92a6af',2)+line(x+10,y+63,x+w-20,y+63,'#92a6af',2);
const laptop=(x,y)=>rect(x,y,88,58,'#bed9df',4)+path(`M${x-12} ${y+60} L${x+100} ${y+60} L${x+87} ${y+72} L${x} ${y+72} Z`,'#d8e2e4');
const cup=(x,y)=>rect(x,y,29,30,'#fff',3)+`<path d="M${x+29} ${y+5} Q${x+48} ${y+12} ${x+29} ${y+25}" fill="none" stroke="${stroke}" stroke-width="3"/>`;
const box=(x,y,w=70,h=60)=>rect(x,y,w,h,'#cda679',2)+line(x+w/2,y,x+w/2,y+h,'#e9d7b7',8);
const apple=(x,y)=>circle(x,y,12,'#df7769')+line(x,y-12,x+4,y-22,'#538b63',3);
const veg=(x,y)=>circle(x,y,15,'#7aad70')+circle(x+15,y+8,12,'#9ecb79')+path(`M${x+38} ${y-4} l-15 37 30-15 z`,'#e59a58');
const trees=()=>`<g>${line(75,120,75,300,'#977657',10)}${circle(76,100,43,'#93bfa3')}${circle(43,128,32,'#8bb89c')}${circle(104,127,35,'#9cc6a9')}${line(555,110,555,300,'#977657',10)}${circle(555,90,42,'#86b294')}${circle(524,117,29,'#a3c9a4')}${circle(582,122,29,'#8abb9a')}</g>`;
const shelves=(x=48,y=60,w=200)=>rect(x,y,w,175,'#d1b38c')+[0,1,2].map(row=>line(x+5,y+50+row*55,x+w-5,y+50+row*55)+[0,1,2,3,4,5].map((_,i)=>rect(x+12+i*29,y+7+row*55,17,40,['#86ada4','#e1a76c','#83a4bf'][i%3],1)).join('')).join('');
const shirt=(x,y,color='#a5c6dc',s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">`+path('M-18 0 L-42 18 L-28 39 L-16 30 L-18 78 L24 78 L24 30 L37 39 L49 17 L22 0 Q3 16 -18 0',color)+'</g>';
const sofa=()=>rect(138,240,340,108,'#9fb8a9',22)+rect(155,260,300,70,'#bed0c0',12)+rect(128,258,40,100,'#93ad9b',10)+rect(452,258,40,100,'#93ad9b',10);
const station=()=>rect(40,43,180,42,'#6f99ad')+text(130,72,'STATION',22)+line(0,345,640,345,'#b8b7ad',7)+line(0,370,640,370,'#7f8c91',7);
function market(){return rect(100,230,440,100,'#c7ac87')+path('M75 148 L138 80 L505 80 L568 148 Z','#e29b83')+rect(75,148,493,24,'#f4d1a1',0)+line(105,170,105,330)+line(540,170,540,330)+[170,235,300,365,430].map((x,i)=>i%2?apple(x,217):veg(x,216)).join('');}
function kitchen(){return rect(45,225,550,115,'#e5d5bd')+line(235,229,235,337)+line(418,229,418,337)+rect(420,248,150,74,'#cad3d5')+circle(455,214,18,'#8fa2a8')+circle(529,214,18,'#8fa2a8')+rect(447,189,92,26,'#536f78',4)+line(539,202,580,202,stroke,7)+veg(112,205);}
const scenes={
 'selfscan':()=>person(210,150,green,'reach')+table(100,270,420)+rect(345,130,145,120,'#d6e6e6')+rect(365,147,105,55,'#89b8b7')+rect(380,230,62,20,'#697f89')+veg(270,245)+rect(455,222,35,48,'#faf9e9')+text(473,243,'MELK',9)+line(310,229,390,229,'#df8074',3),
 'waiting-room':()=>rect(28,38,175,48,'#e2ece8')+text(115,70,'HUISARTS',24)+[70,165,260].map(x=>rect(x,260,70,66,'#c0d4db')+line(x+9,327,x+9,355)+line(x+62,327,x+62,355)).join('')+person(204,190,'#d4a189','sit',.8)+paper(212,230,42,30)+rect(370,220,210,115,'#bdcbbd')+person(475,138,'#e2ebe6','sit',.65)+circle(526,82,27)+line(526,82,526,65)+line(526,82,544,87),
 'tablet-kitchen':()=>kitchen()+person(315,113,'#d89e85','reach')+rect(180,148,72,64,'#8daab4')+rect(187,156,58,47,'#f0f0de')+line(197,168,235,168,green,4)+line(197,181,229,181,green,4),
 'park-cleanup':()=>trees()+person(300,154,orange,'reach')+rect(416,258,64,79,'#819ca3')+line(441,253,441,239)+line(370,205,412,315,'#768c94',5)+path('M395 313 L413 330 L422 311','#b9a27a')+path('M224 247 Q185 276 200 340 L257 340 Q276 286 239 247 Z','#5d7b74')+paper(399,310,23,13),
 'rain-tram':()=>rect(360,145,240,150,'#e4c75b',12)+rect(383,168,70,55,'#b9d5e0')+rect(471,168,95,55,'#b9d5e0')+line(480,145,455,100)+line(455,100,520,100)+line(70,110,70,345)+rect(30,85,80,45,'#f4f2e4')+text(70,115,'TRAM',17)+person(245,180,'#7b9db7')+path('M155 135 Q245 25 335 135 Q313 122 290 135 Q268 122 245 135 Q223 122 200 135 Q178 122 155 135 Z','#d78773')+line(245,135,245,256,stroke,4)+[45,125,355,590,535].map((x,i)=>line(x,30+i*15,x-15,63+i*15,'#94b8ca',3)).join(''),
 'birthday-party':()=>[150,320,495].map((x,i)=>person(x,153,['#92b2b6','#d99b86','#93ae83'][i],'sit',.85)).join('')+table(90,270,470)+rect(277,224,85,43,'#d6ab8c')+rect(277,215,85,16,'#f4ded5')+[292,318,345].map(x=>line(x,213,x,194,orange,3)+circle(x,189,4,'#e8bf5f')).join('')+cup(160,237)+cup(465,238)+line(70,70,570,70,'#92b1b5',2)+[90,180,270,360,450,540].map((x,i)=>path(`M${x} 70 l27 0 -14 28 z`,i%2?'#e7ac91':'#a8c8bb')).join(''),
 'market':()=>market()+person(63,167,'#87adc2','reach',.78)+person(555,170,'#d39f85','reach',.78)+rect(476,206,29,18,'#b2c6aa',2),
 'classroom':()=>rect(60,45,320,140,'#fcfff9')+line(85,80,220,80,'#86b5ac',4)+line(85,107,285,107,'#86b5ac',4)+person(460,114,'#98b598','reach',.9)+person(150,212,'#dba18a','sit',.72)+person(330,212,'#83aac0','sit',.72)+table(90,285,320)+book(150,260)+paper(295,251,54,31)+line(337,258,353,242,stroke,3),
 'moving':()=>rect(360,85,230,222,'#dce5d9')+rect(450,136,122,104,'#c0d2d5')+circle(411,317,27,'#7c8d93')+circle(559,317,27,'#7c8d93')+person(155,145,'#8dadbd','reach')+person(315,145,'#d2a27f','reach')+box(183,204,108,74),
 'flat-bike':()=>person(455,162,'#a98fb8','reach')+rect(488,183,22,38,'#5a7b87',3)+circle(288,299,48,'#e5eceb')+path('M106 333 Q72 282 102 260 Q145 234 167 277 Q184 311 159 333 Z','#e5eceb')+line(100,333,159,333,'#d47b68',6)+line(134,294,207,294)+line(207,294,167,230)+line(167,230,134,294)+line(167,230,253,230)+line(253,230,207,294)+line(253,230,288,299)+line(248,231,244,211)+line(230,211,258,211)+line(167,230,165,210)+line(150,209,180,209),
 'cafe-study':()=>text(320,60,'CAFÉ',30)+person(140,158,'#bd9da7','sit',.8)+person(435,158,'#83a7b4','sit',.8)+table(100,255,440)+laptop(270,183)+cup(170,223)+cup(460,222)+rect(45,95,100,40,'#fff',20)+text(95,120,'…',24)+rect(440,87,110,44,'#fff',20)+text(495,113,'…',24),
 'library-study':()=>shelves(35,55,180)+person(420,168,'#a3b58e','sit',.8)+table(270,268,310)+laptop(335,195)+book(470,226),
 'winter-coat':()=>line(150,70,490,70,'#9d8e76',6)+path('M320 77 L234 135 L407 135 Z','none')+path('M260 134 L220 170 L251 221 L275 201 L256 352 L388 352 L367 201 L393 222 L422 170 L380 134 L341 148 L320 185 L300 147 Z','#ba9981')+path('M299 136 L320 186 L340 136 L327 229 L313 229 Z','#e8dcc7')+[225,265,305].map(y=>circle(324,y,5,'#5a554a')).join(''),
 'rain-coat':()=>line(150,70,490,70,'#9d8e76',6)+path('M320 77 L234 135 L407 135 Z','none')+path('M267 150 Q262 85 320 82 Q378 85 374 150 L426 188 L398 224 L369 205 L380 314 L261 314 L273 205 L242 224 L217 185 Z','#8fb8c7')+path('M286 141 Q286 104 320 103 Q350 106 352 141 Z','#d3e4e5')+line(320,149,320,311,'#eaf2ed',4),
 'pancake-restaurant':()=>rect(118,35,405,54,'#f0dfc2')+text(320,71,'PANNENKOEKEN',27)+person(180,158,green,'sit',.8)+person(450,158,'#c69f92','sit',.8)+table(90,270,470)+circle(235,245,30,'#fff')+circle(235,245,23,'#e5ba73')+circle(390,245,30,'#fff')+circle(390,245,23,'#e5ba73')+cup(145,230)+cup(485,230),
 'home-dinner':()=>rect(235,43,170,110,'#e6c8a7')+rect(251,59,139,78,'#c6dfdd')+person(160,160,'#85a9be','sit',.8)+person(460,160,'#d5a27f','sit',.8)+table(90,270,470)+circle(250,239,34,'#fff')+circle(250,239,24,'#f0e8c8')+circle(382,239,30,'#fff')+veg(382,236)+path('M286 227 Q320 285 353 227 Z','#d7e1e1')+line(295,229,345,229,'#d89b64',5),
 'forest-walk':()=>trees()+path('M250 400 Q155 298 300 240 Q389 190 308 135 L355 135 Q430 200 340 263 Q244 310 400 400 Z','#d8c8a4')+person(319,184,'#d3a17a','stand',.9),
 'indoor-swim':()=>rect(35,35,570,130,'#d5e4e5')+line(35,110,605,110,'#b4c7cc',4)+rect(35,205,570,158,'#a4d6e1')+[235,275,315,345].map(y=>`<path d="M50 ${y} Q100 ${y-15} 150 ${y} T250 ${y} T350 ${y} T450 ${y} T580 ${y}" fill="none" stroke="#d9f0ef" stroke-width="4"/>`).join('')+circle(275,237,21,'#edc4a0')+line(295,254,402,276,'#7c9dba',17)+line(324,256,369,223,'#edc4a0',12)+line(400,277,454,257,'#edc4a0',10),
 'fruit-bowl':()=>table(115,300,420)+path('M165 220 Q320 405 475 220 Z','#b7d2d0')+apple(235,204)+apple(315,206)+apple(395,205)+path('M253 178 Q315 218 374 164 Q348 249 270 220 Z','#ead27b')+circle(351,228,16,'#95b16f'),
 'cake-icecream':()=>table(100,300,440)+rect(145,214,173,80,'#8a6253')+rect(145,205,173,20,'#d8b1a1')+line(145,257,318,257,'#e1c3b0',10)+path('M405 240 L460 240 L433 302 Z','#d0ad79')+circle(432,219,33,'#efdfbd')+circle(432,179,29,'#e3c2bf'),
 'card-payment':()=>table(110,290,430)+rect(350,177,120,100,'#6c8790')+rect(365,188,90,37,'#b9d5c4')+[0,1,2].map(i=>line(370,240+i*11,450,240+i*11,'#c7d9d9',4)).join('')+path('M140 202 L269 202 L340 225 L325 250 L255 235 L140 235 Z','#eac09d')+rect(275,169,92,50,'#d8b866',5)+rect(286,181,20,15,'#efe0a5',2),
 'cash-payment':()=>table(110,290,430)+rect(205,170,170,80,'#b4c9a5')+text(290,222,'10',35)+rect(160,215,165,67,'#d6bd9c')+text(242,260,'5',30)+circle(403,246,27,'#dec888')+text(403,255,'2',25)+circle(456,270,22,'#d2c9ac')+text(456,278,'1',20),
 'train-ticket':()=>station()+rect(385,105,145,225,'#809faf')+rect(401,126,113,82,'#d9e8e8')+rect(408,241,94,16,'#34495b')+paper(435,250,42,55)+person(240,162,'#8ead99','reach'),
 'train-wait':()=>station()+person(300,160,'#8ead99')+rect(339,266,57,68,'#d5b994')+line(352,265,352,248)+line(352,248,377,248)+line(377,248,377,266)+line(155,195,155,320)+rect(112,158,86,42,'#ebdeac')+text(155,187,'2',26),
 'train-seat':()=>rect(32,40,575,300,'#d8e3df')+rect(292,66,267,136,'#c2e4ea')+path('M302 185 L362 122 L412 171 L462 112 L550 182 Z','#a5bf9d')+rect(154,207,135,127,'#8eacb9')+person(231,160,'#8ead99','sit',.9)+rect(374,271,57,66,'#d6ba94'),
 'laundry-sort':()=>person(320,110,'#c89eb5','reach')+table(100,266,440)+shirt(183,228,'#fff9ed',.6)+shirt(241,232,'#d8dbe0',.5)+shirt(385,227,'#5a667b',.6)+shirt(447,231,'#737689',.5),
 'laundry-wash':()=>rect(325,115,215,225,'#f8f9f2')+circle(433,243,68,'#bdd3dc')+circle(433,243,48,'#829eaf')+shirt(420,219,'#d9c2b5',.42)+rect(349,141,75,20,'#c2d6d3')+person(200,142,'#c89eb5','reach')+rect(274,165,45,67,'#acd1bc')+text(297,202,'ZEEP',10)+path('M315 190 L354 159 L357 174 L318 211 Z','#c0d8e2'),
 'laundry-hang':()=>line(115,142,535,142,'#a5a697',6)+line(115,142,153,350)+line(535,142,497,350)+shirt(210,158,'#f7f0e3',1.1)+shirt(334,158,'#a0bccc',1.1)+shirt(445,158,'#b2b8c7',.95)+[200,330,440].map(x=>line(x,138,x,162,orange,6)).join(''),
 'job-search':()=>person(290,130,'#8eadba','sit')+table(100,268,440)+laptop(345,195)+text(389,221,'VACATURES',10),
 'job-cv':()=>person(290,130,'#8eadba','sit')+table(100,268,440)+paper(348,177,78,87,'CV')+line(346,240,370,220,stroke,4),
 'job-interview':()=>person(175,156,'#8eadba','reach',.9)+person(465,156,'#9a9daa','reach',.9)+table(188,275,260)+line(234,202,320,233,'#edc5a5',10)+line(406,202,320,233,'#edc5a5',10)+paper(276,248,59,20),
 'shopping-list':()=>person(270,130,'#d2aa83','sit')+table(100,268,440)+paper(355,174,75,90)+line(350,242,379,212,stroke,4),
 'market-vegetables':()=>market()+person(66,165,'#d2aa83','reach',.85)+person(563,164,'#8cad97','reach',.85)+veg(330,210),
 'cooking-dinner':()=>kitchen()+person(300,116,'#d2aa83','reach')+circle(450,193,26,'#739194')+veg(270,217)+line(369,168,451,190,stroke,4),
 'room-mess':()=>sofa()+shirt(115,315,'#b494a8',.65)+book(240,345,'#a8b4c8')+book(380,344)+shirt(530,292,'#799aaf',.65)+paper(440,350,52,26),
 'room-tidy':()=>shelves(50,52,160)+person(340,153,'#9cad8b','reach')+book(217,187)+path('M390 205 Q440 252 443 308', 'none')+line(443,308,490,351,stroke,6)+rect(470,345,82,14,'#8b9c9c')+rect(396,303,61,44,'#a5c4ca')+circle(409,349,9,'#5d7784'),
 'room-rest':()=>sofa()+person(299,177,'#9cad8b','sit')+cup(346,224)+rect(520,294,62,13,'#c9ad86')+line(551,307,551,365),
 'book-choose':()=>shelves(42,45,260)+person(405,155,'#b29bba','reach')+book(325,192,'#d4a279'),
 'book-borrow':()=>person(180,135,'#a4b8ad','sit',.85)+person(470,142,'#b29bba','reach',.85)+table(85,260,470)+book(317,226,'#d4a279')+rect(260,214,35,36,'#708c98')+line(277,214,300,196,'#d58a72',2),
 'book-read':()=>sofa()+person(305,176,'#b29bba','sit')+book(318,224,'#d4a279')+line(340,228,340,254,'#fff',3),
 'parcel-pack':()=>person(260,125,'#d1a17e','reach')+table(100,280,440)+box(305,210,125,67)+path('M305 210 L277 189 L331 179 L366 210 Z','#dbbd95')+path('M366 210 L402 177 L461 189 L430 210 Z','#dbbd95')+paper(447,213,55,39)+line(422,207,455,225,'#d6e2db',8),
 'parcel-send':()=>text(320,59,'PAKKETPUNT',26)+person(166,140,'#99b2ab','sit',.85)+person(473,150,'#d1a17e','reach',.85)+table(80,280,480)+box(303,205,100,72)+paper(325,220,45,26),
 'parcel-receipt':()=>rect(45,45,236,296,'#c9d8cf')+rect(77,90,160,245,'#e7ece3')+rect(95,104,123,118,'#bfdae0')+text(162,72,'PAKKETPUNT',19)+person(400,163,'#d1a17e','reach')+paper(453,207,47,74)
};
for(const [key,draw] of Object.entries(scenes)){
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="640" height="400" viewBox="0 0 640 400" role="img"><title>Oefenillustratie</title><rect width="640" height="400" fill="#f8f4e9"/><rect y="315" width="640" height="85" fill="#e7e8dc"/>${draw()}</svg>`;
 fs.writeFileSync('dist/images/network/'+key+'.svg',svg);
}
const requested=require('../dist/network.js').cards.flatMap(c=>c.images);
for(const file of requested)if(!fs.existsSync('dist/'+file.slice(2)))throw Error('Missing '+file);
console.log(Object.keys(scenes).length+' distinct illustrated panels generated.');
