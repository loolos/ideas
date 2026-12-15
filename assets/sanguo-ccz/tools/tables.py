import csv, json, re, os
W='/home/claude/work'; U=W+'/unpacked/Data.e5'; O='/home/claude/ideas/assets/sanguo-ccz/06_数据'
ex=open(W+'/game/Ekd5.exe','rb').read()
def strlist(start,stop,nxt,after=0):
    i=after+re.search(re.escape(start.encode('gbk'))+rb'\x00+'+re.escape(nxt.encode('gbk')),ex[after:]).start(); xs=[x.decode('gbk','replace') for x in re.split(rb'\x00+',ex[i:i+800])]
    return xs[:xs.index(stop)+1]
TER=strlist('平原','地下','草原'); CAT=strlist('君主','百姓','步兵',ex.find('地下'.encode('gbk')+b'\0')); TIER=strlist('群雄','百姓','英雄')
assert len(TER)==30 and len(CAT)==27 and len(TIER)==53
rd=lambda n: open(f'{U}/{n:04d}.bin','rb').read()
nm=lambda b: b.split(b'\0')[0].decode('gbk','replace')
hx=lambda b: b.hex(' ')
def save(name,head,rows):
    with open(f'{O}/{name}.csv','w',newline='',encoding='utf-8-sig') as f: w=csv.writer(f); w.writerow(head); w.writerows(rows)
    json.dump([dict(zip(head,r)) for r in rows],open(f'{O}/{name}.json','w'),ensure_ascii=False,indent=1)
# people
d=rd(0); rows=[]
for i in range(len(d)//32):
    r=d[i*32:(i+1)*32]
    if not nm(r): continue
    rows.append([i,nm(r),r[13]|r[14]<<8,r[15],r[16],*r[18:23],hx(r[23:32])])
save('武将',['id','名字','头像','byte15','byte16','能力1','能力2','能力3','能力4','能力5','其余字节'],rows)
# items
d=rd(1); rows=[]
for i in range(len(d)//25):
    r=d[i*25:(i+1)*25]; rows.append([i,nm(r[:17]),r[17],r[19],r[20],hx(r[21:25])])
save('道具',['id','名字','类型','数值','图标','其余字节'],rows)
# class names
rows=[]; it=iter(TIER)
tiers={0:3,1:3,2:3,3:3,4:3,5:3,6:3,7:3,8:3,9:3,10:3,11:3,12:3}   # first 13 categories have 3 tiers, the rest 1
for k,c in enumerate(CAT):
    n=tiers.get(k,1); rows.append([k,c]+[next(it) for _ in range(n)]+['']*(3-n))
save('兵种名',['大类id','大类','阶1','阶2','阶3'],rows)
# per-tier class data (27 bytes each, meaning not decoded)
d=rd(3); save('兵种阶级数据_原始',['id','兵种','字节'],[[i,TIER[i],hx(d[i*27:(i+1)*27])] for i in range(53)])
# terrain effect and movement cost per category
d=rd(4); eff=[]; mov=[]
for k,c in enumerate(CAT):
    e=d[k*60:k*60+30]; m=d[k*60+30:k*60+60]
    eff.append([c]+[x*10 for x in e]); mov.append([c]+['' if x==255 else x for x in m])
save('地形效果_百分比',['兵种']+TER,eff); save('地形移动消耗',['兵种']+TER,mov)
# strategies
d=rd(5); save('策略',['id','名字','byte13','byte14','MP','其余字节'],[[i,nm(d[i*70:i*70+13]),d[i*70+13],d[i*70+14],d[i*70+15],hx(d[i*70+16:i*70+70])] for i in range(len(d)//70)])
json.dump({'terrain':TER,'class_category':CAT,'class_tier':TIER},open(f'{O}/名称表.json','w'),ensure_ascii=False,indent=1)
print('ok')
