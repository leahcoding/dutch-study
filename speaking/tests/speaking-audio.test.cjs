const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { cards } = require('../dist/speaking.js');

test('each speaking question and answer has a playable MP3 asset', () => {
  for (let index = 0; index < cards.length; index++) {
    for (const kind of ['question', 'answer']) {
      const filename = `${String(index + 1).padStart(2, '0')}-${kind}.mp3`;
      const data = fs.readFileSync(path.join(__dirname, '../dist/audio/speaking', filename));
      assert.ok(data.length > 1000, `${filename} should not be empty`);
      assert.ok(data.subarray(0, 3).toString() === 'ID3' || (data[0] === 0xff && (data[1] & 0xe0) === 0xe0), `${filename} should be MP3`);
    }
  }
});
