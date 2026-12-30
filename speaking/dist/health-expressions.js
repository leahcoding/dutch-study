(function(root){
const groups=[
 {id:'unwell',title:'不舒服和生病',note:'“我”用 voel me；“他”用 voelt zich。griep 是流感，普通感冒用 verkouden。对医生可直接说：Dokter, ik voel me niet goed。',rows:[
  ['身体不舒服','Ik voel me niet lekker.','我身体不舒服。','Hij voelt zich niet lekker.','他身体不舒服。'],
  ['感觉不太好','Ik voel me niet goed.','我感觉不太好。','Hij voelt zich niet goed.','他感觉不太好。'],
  ['生病','Ik ben ziek.','我生病了。','Hij is ziek.','他生病了。'],
  ['发烧','Ik heb koorts.','我发烧了。','Hij heeft koorts.','他发烧了。'],
  ['流感','Ik heb griep.','我得了流感。','Hij heeft griep.','他得了流感。'],
  ['普通感冒','Ik ben verkouden.','我感冒了。','Hij is verkouden.','他感冒了。']
 ]},
 {id:'pain',title:'哪里疼：换身体部位',note:'一个部位用 doet pijn；复数用 doen pijn。mijn 是“我的”，zijn 是“他的”。',rows:[
  ['膝盖','Mijn knie doet pijn.','我膝盖疼。','Zijn knie doet pijn.','他膝盖疼。'],
  ['头','Mijn hoofd doet pijn.','我头疼。','Zijn hoofd doet pijn.','他头疼。'],
  ['肚子','Mijn buik doet pijn.','我肚子疼。','Zijn buik doet pijn.','他肚子疼。'],
  ['喉咙','Mijn keel doet pijn.','我喉咙疼。','Zijn keel doet pijn.','他喉咙疼。'],
  ['背','Mijn rug doet pijn.','我背疼。','Zijn rug doet pijn.','他背疼。'],
  ['腿','Mijn been doet pijn.','我腿疼。','Zijn been doet pijn.','他腿疼。'],
  ['胳膊','Mijn arm doet pijn.','我胳膊疼。','Zijn arm doet pijn.','他胳膊疼。'],
  ['双腿（复数）','Mijn benen doen pijn.','我双腿疼。','Zijn benen doen pijn.','他双腿疼。'],
  ['另一种说法：背','Ik heb pijn aan mijn rug.','我背疼。','Hij heeft pijn aan zijn rug.','他背疼。'],
  ['另一种说法：膝盖','Ik heb pijn aan mijn knie.','我膝盖疼。','Hij heeft pijn aan zijn knie.','他膝盖疼。']
 ]},
 {id:'injury',title:'摔倒和受伤',note:'gevallen 是摔倒；gewond 是受伤的状态；zich bezeerd 表示弄伤了自己。',rows:[
  ['摔倒了','Ik ben gevallen.','我摔倒了。','Hij is gevallen.','他摔倒了。'],
  ['受伤了','Ik ben gewond.','我受伤了。','Hij is gewond.','他受伤了。'],
  ['弄伤了自己','Ik heb me bezeerd.','我弄伤了自己。','Hij heeft zich bezeerd.','他弄伤了自己。']
 ]},
 {id:'situations',title:'请假、看医生和看图连用句',note:'want 后面保持主语在动词前面。看图时按画面选择句子；没有明显受伤时，不必加 gewond。',rows:[
  ['请假不上班','Ik kan vandaag niet werken, want ik voel me niet lekker.','我今天不能上班，因为我身体不舒服。','Hij kan vandaag niet werken, want hij voelt zich niet lekker.','他今天不能上班，因为他身体不舒服。'],
  ['去看家庭医生','Ik ga naar de huisarts, want ik ben ziek.','我去看家庭医生，因为我生病了。','Hij gaat naar de huisarts, want hij is ziek.','他去看家庭医生，因为他生病了。'],
  ['摔倒图片：三句连用','Ik ben gevallen. Mijn knie doet pijn. Ik ben gewond.','我摔倒了。我膝盖疼。我受伤了。','Santos is gevallen. Zijn knie doet pijn. Hij is gewond.','Santos 摔倒了。他膝盖疼。他受伤了。']
 ]}
].map(group=>({...group,audio:'./audio/health/'+group.id+'.mp3'}));
const data={groups,pronounNote:'说“她”时，把 Hij 换成 Zij，把 zijn 换成 haar；zich 不变。例如：Zij voelt zich niet lekker. Haar knie doet pijn.'};
if(typeof module!=='undefined'&&module.exports)module.exports=data;
if(root)root.DutchHealth=data;
})(typeof window!=='undefined'?window:null);
