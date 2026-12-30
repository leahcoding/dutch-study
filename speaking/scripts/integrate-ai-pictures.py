"""Connect generated practice pictures to existing stable card IDs; leave original prompts untouched."""
import json,pathlib,subprocess,re
ROOT=pathlib.Path(__file__).resolve().parents[1]
items=json.loads((ROOT/'sources/ai-picture-prompts.json').read_text())
pictures={}
for item in items:
 path=ROOT/'dist'/item['file'][2:]
 images=[]
 if path.exists() and item['panels']>1:
  info=subprocess.check_output(['sips','-g','pixelWidth','-g','pixelHeight',str(path)],text=True)
  width=int(re.search(r'pixelWidth: (\d+)',info)[1]);height=int(re.search(r'pixelHeight: (\d+)',info)[1])
  for i in range(item['panels']):
   # sips treats a zero horizontal offset as centered; use the first interior pixel.
   left=max(1,round(i*width/item['panels']));right=round((i+1)*width/item['panels'])
   panel=path.with_name(path.stem+f'-{i+1}.jpg')
   subprocess.run(['sips','-c',str(height),str(right-left),'--cropOffset','0',str(left),str(path),'--out',str(panel)],check=True,stdout=subprocess.DEVNULL)
   images.append('./'+str(panel.relative_to(ROOT/'dist')))
 elif item['panels']>1:
  images=[item['file'].replace('.jpg',f'-{i+1}.jpg')for i in range(item['panels'])]
 data={'imageAlt':item['alt'],'imageNote':'AI 练习示意图 · 按题意绘制，与原视频画面可能不同','aiGenerated':True}
 if item['panels']==1:data['image']=item['file']
 else:data['images']=images
 pictures[str(item['id'])]=data
out='(() => {\nconst pictures = '+json.dumps(pictures,ensure_ascii=False,indent=2)+';\nif (typeof module !== "undefined" && module.exports) module.exports = pictures;\nif (typeof window !== "undefined") window.DutchAIPictures = pictures;\n})();\n'
(ROOT/'dist/ai-pictures.js').write_text(out)
print('Mapped',len(pictures),'practice image sheets; present:',sum((ROOT/'dist'/x['file'][2:]).exists()for x in items))
