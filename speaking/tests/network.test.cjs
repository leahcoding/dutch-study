const test=require('node:test');const assert=require('node:assert/strict');const fs=require('node:fs');const path=require('node:path');const crypto=require('node:crypto');
const {cards,categories}=require('../dist/speaking.js');const network=cards.filter(c=>c.deckId==='network');const imported=require('../sources/network-import.json');
test('network deck adds only 27 new exercises and links all 9 duplicate decisions to existing cards',()=>{
 assert.equal(network.length,27);assert.equal(imported.providedExerciseCount,36);assert.equal(imported.duplicates.length,9);
 for(const match of imported.duplicates){assert.ok(cards.some(c=>c.audioId===match.existingAudioId&&c.deckId!=='network'));}
 for(const card of network){assert.ok(categories.includes(card.category));assert.equal(card.deckName,'网络题库');assert.ok(card.sceneDescription);assert.ok(card.expansionIds.length);assert.ok(!card.sourceUrl);}
 assert.deepEqual(network.map(c=>c.audioId),Array.from({length:27},(_,i)=>253+i));
});
test('network prompts preserve supplied questions and distinguish the seven scenario prompts',()=>{
 for(const card of network){const input=imported.newCards.find(c=>c.key===card.key);assert.equal(card.question,input.question);assert.equal(card.questionZh,input.questionZh);assert.equal(card.questionOrigin,card.part===4?'scenario-prompt':'user-text');}
 assert.equal(network.filter(c=>c.questionOrigin==='scenario-prompt').length,7);
 for(const card of network){const count=card.part===1?0:card.part===2?1:card.part===3?2:3;assert.equal(card.images.length,count);for(const file of card.images){assert.ok(fs.statSync(path.join(__dirname,'../dist',file)).size>500);assert.match(fs.readFileSync(path.join(__dirname,'../dist',file),'utf8'),/<svg/);}}
});
test('network answers cover every sentence in Chinese and use simple subject-first sentences',()=>{
 for(const card of network){const sentences=card.answer.split(/\.\s*/).filter(Boolean);assert.equal(card.answerZh.split('。').filter(Boolean).length,sentences.length,card.key);
 for(const sentence of sentences){assert.ok(sentence.split(/\s+/).length<=10,sentence);assert.doesNotMatch(sentence,/^(Daarna|Eerst|Morgen|Vroeger|Dan|Daar|Soms|Nu)\b|^Dat vind/);}}
});
test('all 54 new card recordings have complete verified Fenna speech',()=>{
 const checked=require('../sources/network-audio-validation.json');const words=text=>text.toLocaleLowerCase('nl').match(/[\p{L}\p{N}]+/gu);
 for(const card of network)for(const kind of ['question','answer']){const v=checked[`card-${card.audioId}-${kind}`];assert.equal(v.voice,'nl-NL-FennaNeural');assert.equal(v.text,card[kind]);assert.deepEqual(words(v.text),words(v.spoken));const data=fs.readFileSync(path.join(__dirname,`../dist/audio/speaking/${card.audioId}-${kind}.mp3`));assert.equal(crypto.createHash('sha256').update(data).digest('hex'),v.sha256);}
});
