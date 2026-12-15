import numpy as np, json, collections
from PIL import Image
W='/home/claude/work'; O='/home/claude/ideas/assets/sanguo-ccz/07_范围'
P=np.frombuffer(open(W+'/unpacked/Spalet.e5/0000.bin','rb').read(),np.uint8).reshape(-1,3)[:,[1,2,0]]
out={}
for n,c,label in [('Hitarea',16,'攻击范围'),('Effarea',10,'策略范围')]:
    out[label]=[]
    for i in range(c):
        a=np.frombuffer(open(f'{W}/unpacked/{n}.e5/{i:04d}.bin','rb').read(),np.uint8).reshape(64,64)
        Image.fromarray(P[a]).save(f'{O}/{label}_{i:02d}.png')
        T={'7':([0,9,18,27,36,45,54,63],[4+9*k for k in range(7)]),'11':([5+6*k for k in range(10)],[2]+[8+6*k for k in range(9)]+[61])}
        def homog(lines):
            px=np.concatenate([a[:,lines].ravel(),a[lines,:].ravel()]); return collections.Counter(px.tolist()).most_common(1)[0][1]/len(px)
        mc,cnt=collections.Counter(a.ravel().tolist()).most_common(1)[0]
        if cnt/a.size>0.85 and mc not in (29,31): cells=[]
        else: cells=max(T.values(),key=lambda t:homog(t[0]))[1]
        if not cells:
            out[label].append({'id':i,'image':f'{label}_{i:02d}.png','size':0,'grid':'whole map'}); continue
        v=np.array([[a[y,x] for x in cells] for y in cells])
        bg=collections.Counter(v.ravel().tolist()).most_common(1)[0][0]
        if i==0: m=len(cells)//2; selfc=v[m,m]
        grid=np.where(v==bg,0,1); grid[v==selfc]=2
        out[label].append({'id':i,'image':f'{label}_{i:02d}.png','size':len(cells),'grid':grid.tolist()})
json.dump({'legend':{'0':'none','1':'in range','2':'unit itself (centre)'},**out},open(f'{O}/范围.json','w'),ensure_ascii=False)
for e in [x for x in out['攻击范围'][:5]+out['策略范围'][3:5] if x['size']]: print(e['id'],e['size']); print('\n'.join(''.join('.#@'[x] for x in r) for r in e['grid']))
