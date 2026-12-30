const test=require('node:test');const assert=require('node:assert/strict');const fs=require('node:fs');const path=require('node:path');const crypto=require('node:crypto');const health=require('../dist/health-expressions.js');
test('health table covers feelings, pain, falls, injury and three practical scenarios in paired subjects',()=>{
 assert.deepEqual(health.groups.map(g=>g.id),['unwell','pain','injury','situations']);
 const phrases=health.groups.flatMap(g=>g.rows.flatMap(r=>[r[1],r[3]]));
 for(const phrase of ['Ik voel me niet lekker.','Hij voelt zich niet goed.','Ik ben ziek.','Hij heeft koorts.','Ik heb griep.','Ik ben verkouden.','Mijn benen doen pijn.','Zijn knie doet pijn.','Ik heb pijn aan mijn rug.','Hij heeft pijn aan zijn knie.','Ik ben gevallen.','Hij is gewond.','Ik heb me bezeerd.','Hij heeft zich bezeerd.'])assert.ok(phrases.includes(phrase),phrase);
 for(const group of health.groups)for(const row of group.rows){assert.equal(row.length,5);assert.ok(row.every(Boolean));for(const zh of [row[2],row[4]])assert.match(zh,/[\u4e00-\u9fff]/);}
 assert.match(health.pronounNote,/Zij/);assert.match(health.pronounNote,/haar/);
 assert.match(health.groups.at(-1).rows[0][1],/^Ik kan vandaag niet werken, want ik voel/);
 assert.match(health.groups.at(-1).rows[2][3],/^Santos is gevallen\. Zijn knie doet pijn\. Hij is gewond\.$/);
});
test('all four health recordings contain every first and third person phrase',()=>{
 const checked=require('../sources/health-audio-validation.json');const words=t=>t.toLocaleLowerCase('nl').match(/[\p{L}\p{N}]+/gu);
 for(const group of health.groups){const expected=group.rows.flatMap(row=>[row[1],row[3]]).join(' ');const v=checked[group.id];assert.equal(v.voice,'nl-NL-FennaNeural');assert.equal(v.text,expected);assert.deepEqual(words(v.text),words(v.spoken));const audio=fs.readFileSync(path.join(__dirname,'../dist',group.audio));assert.ok(audio.length>1000);assert.equal(crypto.createHash('sha256').update(audio).digest('hex'),v.sha256);}
});
