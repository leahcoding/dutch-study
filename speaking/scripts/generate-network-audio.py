"""Generate only the network deck and its optional action groups, validating every spoken word."""
import asyncio,json,re,pathlib,subprocess,hashlib,os
import edge_tts
ROOT=pathlib.Path(__file__).resolve().parents[1]
def read_node(expression):
 return json.loads(subprocess.check_output(['node','-e','process.stdout.write(JSON.stringify('+expression+'))'],cwd=ROOT))
async def main():
 cards=read_node('require("./dist/speaking.js").cards.filter(c=>c.deckId==="network")')
 groups=read_node('require("./dist/network.js").expansionGroups')
 tasks=[(f'card-{c["audioId"]}-{kind}',ROOT/'dist/audio/speaking'/f'{c["audioId"]:02d}-{kind}.mp3',c[kind])for c in cards for kind in ['question','answer']]
 tasks += [(key,ROOT/'dist/audio/expansions'/f'{key}.mp3',' '.join(item[0]for item in group['items']))for key,group in groups.items()]
 limit=asyncio.Semaphore(2);verified={}
 normalize=lambda text:re.findall(r'[^\W_]+',text.casefold())
 async def generate(key,path,text):
  async with limit:
   temp=path.with_suffix('.part');path.parent.mkdir(parents=True,exist_ok=True)
   for attempt in range(4):
    try:
     spoken=[]
     with temp.open('wb')as f:
      async for chunk in edge_tts.Communicate(text,voice='nl-NL-FennaNeural',boundary='WordBoundary').stream():
       if chunk['type']=='audio':f.write(chunk['data'])
       elif chunk['type']=='WordBoundary':spoken.append(chunk['text'])
     if normalize(' '.join(spoken))!=normalize(text):raise ValueError('Incomplete speech: '+key)
     if temp.stat().st_size<1000:raise ValueError('Empty audio: '+key)
     os.replace(temp,path)
     verified[key]={'voice':'nl-NL-FennaNeural','text':text,'spoken':' '.join(spoken),'sha256':hashlib.sha256(path.read_bytes()).hexdigest()}
     print('Verified '+key,flush=True);return
    except Exception as error:
     temp.unlink(missing_ok=True)
     if attempt==3:raise
     print('Retry '+key,flush=True);await asyncio.sleep(2)
 await asyncio.gather(*(generate(*task)for task in tasks))
 (ROOT/'sources/network-audio-validation.json').write_text(json.dumps(verified,ensure_ascii=False,indent=2)+'\n')
 p=ROOT/'sources/expansion-audio-validation.json';old=json.loads(p.read_text())
 old.update({key:verified[key]for key in groups});p.write_text(json.dumps(old,ensure_ascii=False,indent=2)+'\n')
asyncio.run(main())
