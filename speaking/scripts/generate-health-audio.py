"""Generate paired health phrases with the existing Dutch female voice."""
import asyncio,json,pathlib,subprocess,re,hashlib,os
import edge_tts
ROOT=pathlib.Path(__file__).resolve().parents[1]
async def main():
 groups=json.loads(subprocess.check_output(['node','-e','process.stdout.write(JSON.stringify(require("./dist/health-expressions.js").groups))'],cwd=ROOT))
 checked={};limit=asyncio.Semaphore(2);norm=lambda text:re.findall(r'[^\W_]+',text.casefold())
 async def generate(g):
  async with limit:
   text=' '.join(sentence for row in g['rows']for sentence in (row[1],row[3]))
   target=ROOT/'dist/audio/health'/f'{g["id"]}.mp3';target.parent.mkdir(parents=True,exist_ok=True);temp=target.with_suffix('.part')
   for attempt in range(4):
    try:
     spoken=[]
     with temp.open('wb')as f:
      async for chunk in edge_tts.Communicate(text,voice='nl-NL-FennaNeural',boundary='WordBoundary').stream():
       if chunk['type']=='audio':f.write(chunk['data'])
       elif chunk['type']=='WordBoundary':spoken.append(chunk['text'])
     if norm(' '.join(spoken))!=norm(text)or temp.stat().st_size<1000:raise ValueError('Incomplete audio')
     os.replace(temp,target)
     checked[g['id']]={'text':text,'spoken':' '.join(spoken),'voice':'nl-NL-FennaNeural','sha256':hashlib.sha256(target.read_bytes()).hexdigest()}
     print('Verified '+g['id'],flush=True);return
    except Exception:
     temp.unlink(missing_ok=True)
     if attempt==3:raise
     await asyncio.sleep(2)
 await asyncio.gather(*(generate(g)for g in groups))
 (ROOT/'sources/health-audio-validation.json').write_text(json.dumps(checked,ensure_ascii=False,indent=2)+'\n')
asyncio.run(main())
