# 보석 도감: gems.txt -> src/data/specs/gems.json (저장소 뿌리에서 python -X utf8 scripts/specs/gems.py)
import json,re,glob
C=[('name','이름','s',10),('en','영문','s',9),('fam','집안','s',6),('col','색','k',9),('mohs','굳기','q',4),('sg','비중','q',5),('ri','굴절률','q',7),('sys','결정계','s',4),('chem','화학식','s',10),('why','색의 까닭','s',10),('loc','주요 산지','s',14),('trt','흔한 처리','s',12),('memo','한 줄','s',16),('ch','다룬 장','h',4),('src','더 보기','u',6)]
ids=[c[0] for c in C]
order={}
for f in glob.glob('src/content/books/gems/*.mdx'):
    m=re.search(r'^order: (\d+)',open(f,encoding='utf8').read(),re.M); order[re.split(r'[\\/]',f)[-1][:-4]]=int(m[1])
rows=[];ch={}
for l in open('scripts/specs/gems.txt',encoding='utf8'):
    l=l.rstrip('\n')
    if not l or l[0]=='#': continue
    v=[x.strip() for x in l.split('|')]; assert len(v)==15,l
    s=v[13]; k=f'{order[s]}장'; ch[k]=s; v[13]=k; v[14]='https://en.wikipedia.org/wiki/'+v[14]
    rows.append([v,0,[]])
rows.sort(key=lambda r:int(r[0][13][:-1]))
assert len({r[0][0] for r in rows})==len(rows)
V=[('main','한눈에',['name','fam','col','mohs','loc','trt','ch']),('phys','물성',['name','en','mohs','sg','ri','sys','chem']),('story','색과 이야기',['name','col','why','memo','ch']),('all','모든 열',ids)]
json.dump(dict(columns=[dict(id=a,label=b,type=t,w=w) for a,b,t,w in C],views=[dict(id=a,label=b,cols=c) for a,b,c in V],rows=rows,asOf='2026-12-23',chapters=ch,
 ui=dict(home='ch',book='gems',photos='gems',noun='보석',first='장 순서',find='이름 · 산지 · 색 · 처리 찾기',filters=[['fam','집안'],['col','색']])),open('src/data/specs/gems.json','w',encoding='utf8',newline='\n'),ensure_ascii=False,separators=(',',':'))
print(len(rows),'가지')
