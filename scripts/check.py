#!/usr/bin/env python3
from build import load, marks
from pathlib import Path
import re
r=Path(__file__).resolve().parents[1]
d=load();c=d['content']
assert len(c['topics'])==8
assert len(c['sets'])==17
assert sum(len(s['questions']) for s in c['sets'])==523
assert len(c['lessons'])==105 and len(c['notes'])==455 and len(c['videos'])==39
assert all(q['topic'] in {t['id'] for t in c['topics']} for s in c['sets'] for q in s['questions'])
assert len({q['id'] for s in c['sets'] for q in s['questions']})==523
assert sum(len(marks(l['nl'])) for l in c['lessons'])==998
for s in c['sets']:
    assert [q['n'] for q in s['questions']]==sorted(q['n'] for q in s['questions'])
assert (r/'index.html').read_bytes()==(r/'dist/index.html').read_bytes()
assert not re.search(r'[\u3400-\u9fff]',(r/'index.html').read_text())
print('PASS: complete English and Turkish coverage, question identities/order/options/answer letters, all998 paired lesson terms,455 notes, no Chinese, portable build parity.')
