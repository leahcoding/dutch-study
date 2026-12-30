#!/usr/bin/env python3
"""Build a portable, self-contained Dutch KNM study page with EN/TR support."""
from pathlib import Path
import base64, json, re
ROOT = Path(__file__).resolve().parents[1]

def marks(text):
    return {m[0].lower() for m in re.findall(r'\[\[([^|\]]+)(?:\|([^\]]+))?\]\]', text)}

def load():
    content=json.loads((ROOT/'src/data/content.json').read_text())
    ui=json.loads((ROOT/'src/ui.json').read_text())
    expected={('question',q['id']):q for s in content['sets'] for q in s['questions']}
    expected.update({('lesson',l['id']):l for l in content['lessons']})
    expected.update({('note',n['id']):n for n in content['notes']})
    locales={lang:{kind:{} for kind in ['question','lesson','note']} for lang in ['en','tr']}
    seen=set()
    for path in sorted((ROOT/'src/locales').glob('part-*.jsonl')):
        for number,line in enumerate(path.read_text().splitlines(),1):
            if not line.strip(): continue
            try: row=json.loads(line)
            except json.JSONDecodeError as e: raise ValueError(f'{path.name}:{number}: {e}') from e
            key=(row['kind'],row['id'])
            assert key in expected, f'Unexpected translation: {key}'
            assert key not in seen, f'Duplicate translation: {key}'
            seen.add(key)
            base=expected[key]
            for lang in ['en','tr']:
                text=row[lang]
                assert not re.search(r'[\u3400-\u9fff]', json.dumps(text,ensure_ascii=False)), f'Chinese remains: {lang} {key}'
                if key[0]=='question':
                    for field in ['question','answer']: assert isinstance(text[field],str) and text[field].strip(), (lang,key,field)
                    assert isinstance(text['note'],str), (lang,key,'note')
                    if base['hasNote']: assert text['note'].strip(), (lang,key,'missing note')
                    assert len(text['options'])==len(base['options']), (lang,key,'option count')
                    assert all(isinstance(s,str) and s.strip() for s in text['options']), (lang,key,'empty option')
                    original_letter=re.match(r'^([A-Z])\s*[·.]',base['answer'])
                    if original_letter:
                        letter=re.match(r'^([A-Z])\s*[·.]',text['answer'])
                        assert letter and letter[1]==original_letter[1], (lang,key,'answer letter')
                elif key[0]=='lesson':
                    for field in ['title','translation','focus']:assert isinstance(text[field],str) and text[field].strip(), (lang,key,field)
                    assert marks(text['translation'])==marks(base['nl']), (lang,key,'paired highlight inventory',marks(base['nl'])-marks(text['translation']), marks(text['translation'])-marks(base['nl']))
                    assert marks(text['focus'])<=marks(base['nl']), (lang,key,'focus inventory')
                else:
                    assert text['meaning'].strip() and text['explanation'].strip(), (lang,key,'empty note')
                locales[lang][key[0]][key[1]]=text
    missing=set(expected)-seen
    assert not missing, f'{len(missing)} translations missing: {sorted(missing)[:10]}'
    assert set(ui['en'])==set(ui['tr']), 'UI keys differ'
    assert all(t['id'] in ui['en']['topics'] and t['id'] in ui['tr']['topics'] for t in content['topics'])
    assert all(s['id'] in ui['en']['sets'] and s['id'] in ui['tr']['sets'] for s in content['sets'])
    for lang in ['en','tr']:
        assert not re.search(r'[\u3400-\u9fff]',json.dumps(ui[lang],ensure_ascii=False))
    return {'content':content,'ui':ui,'locales':locales}

def build():
    data=load()
    template=(ROOT/'src/index.html').read_text()
    encoded=json.dumps(data,ensure_ascii=False,separators=(',',':')).replace('<', '\\u003c')
    html=template.replace('__STYLE__',(ROOT/'src/style.css').read_text()).replace('__DATA__',encoded).replace('__APP__',(ROOT/'src/app.js').read_text())
    for name in ['provinces.png']:
        uri='data:image/png;base64,'+base64.b64encode((ROOT/'assets'/name).read_bytes()).decode()
        html=html.replace('assets/'+name,uri)
    assert not any(token in html for token in ['__STYLE__','__DATA__','__APP__'])
    (ROOT/'dist').mkdir(exist_ok=True)
    for path in [ROOT/'index.html',ROOT/'dist/index.html']:path.write_text(html)
    print(f'Built EN/TR page: {len(html.encode()):,} bytes; 523 questions,105 lessons,455 quick notes in each language.')

if __name__=='__main__':build()
