from pathlib import Path
import json, urllib.request, urllib.parse, hashlib, concurrent.futures
ROOT = Path(__file__).resolve().parents[1]
items = json.loads((ROOT/'DIRECAO/REFERENCIAS_GITHUB.json').read_text(encoding='utf-8'))
def fetch(item):
    target=ROOT/item['destination']; target.parent.mkdir(parents=True,exist_ok=True)
    url='https://raw.githubusercontent.com/'+item['repo']+'/'+item['ref']+'/'+urllib.parse.quote(item['path'],safe='/')
    try:
        with urllib.request.urlopen(urllib.request.Request(url,headers={'User-Agent':'SEEDS-retrospectiva'}),timeout=45) as r: data=r.read()
        if not data or data.startswith(b'version https://git-lfs.github.com/spec/v1'): raise ValueError('arquivo vazio ou ponteiro Git LFS; recuperar via GitHub')
        if target.suffix=='.png' and not data.startswith(b'\x89PNG\r\n\x1a\n'): raise ValueError('PNG inválido')
        if target.suffix=='.jpg' and not data.startswith(b'\xff\xd8'): raise ValueError('JPEG inválido')
        if target.suffix=='.zip' and not data.startswith(b'PK'): raise ValueError('ZIP inválido')
        target.write_bytes(data); print('OK',target.relative_to(ROOT)); return {**item,'status':'ok','sha256':hashlib.sha256(data).hexdigest(),'bytes':len(data)}
    except Exception as e: print('FALHA',item['path'],str(e)); return {**item,'status':'erro','error':str(e)}
with concurrent.futures.ThreadPoolExecutor(max_workers=5) as pool: results=list(pool.map(fetch,items))
(ROOT/'DIRECAO/RECUPERACAO_RESULTADO.json').write_text(json.dumps(results,ensure_ascii=False,indent=2),encoding='utf-8')
print(sum(x['status']=='ok' for x in results),'/',len(results),'recuperados')
if any(x['status']!='ok' for x in results): raise SystemExit(1)
