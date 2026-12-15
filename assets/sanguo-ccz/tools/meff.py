import numpy as np, json, struct, os
from PIL import Image
W='/home/claude/work'; O='/home/claude/ideas/assets/sanguo-ccz/08_特效'
P=np.frombuffer(open(W+'/unpacked/Spalet.e5/0000.bin','rb').read(),np.uint8).reshape(-1,3)[:,[1,2,0]]
meta=[]; bad=[]
for i in range(58):
    d=open(f'{W}/unpacked/Meff.e5/{i:04d}.bin','rb').read()
    steps,n=d[0],d[1]; w,h=struct.unpack_from('<II',d,8)
    hdr=20*(steps+1)
    if (len(d)-hdr)%(w*h): bad.append((i,steps,n,w,h)); continue
    n=(len(d)-hdr)//(w*h)
    fr=np.frombuffer(d[hdr:],np.uint8).reshape(n,h,w)
    od=f'{O}/meff{i:02d}'; os.makedirs(od,exist_ok=True)
    for k in range(n):
        Image.fromarray(np.dstack([P[fr[k]],np.where(fr[k]<10,0,255).astype(np.uint8)]),'RGBA').save(f'{od}/frame{k:02d}.png')
    sheet=np.hstack(list(fr)); Image.fromarray(np.dstack([P[sheet],np.where(sheet<10,0,255).astype(np.uint8)]),'RGBA').save(f'{O}/_meff{i:02d}_整条.png')
    meta.append({'id':i,'frames':n,'width':w,'height':h,'header_hex':d[:20].hex(' '),'steps_hex':[d[20*(s+1):20*(s+2)].hex(' ') for s in range(steps)]})
json.dump(meta,open(f'{O}/meff.json','w'),indent=0)
print('ok',len(meta),'bad',bad)
