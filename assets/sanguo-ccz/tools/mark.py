import numpy as np
from PIL import Image
O='/home/claude/ideas/assets/sanguo-ccz/09_地图标记'
d=np.frombuffer(open('/home/claude/work/game/Mark.e5','rb').read(),np.uint8)
P=np.frombuffer(open('/home/claude/work/unpacked/Spalet.e5/0000.bin','rb').read(),np.uint8).reshape(-1,3)[:,[1,2,0]]
h=len(d)//48; im=d[:h*48].reshape(h,48)
rgba=lambda a: Image.fromarray(np.dstack([P[a],np.where(a<10,0,255).astype(np.uint8)]),'RGBA')
rgba(im).save(f'{O}/_Mark_整条.png')
empty=(im<10).all(1); segs=[]; y=0
while y<h:
    if empty[y]: y+=1; continue
    s=y
    while y<h and not empty[y]: y+=1
    segs.append((s,y))
for k,(s,e) in enumerate(segs): rgba(im[s:e]).save(f'{O}/mark_{k:03d}_y{s}.png')
print(len(segs), sorted(set(e-s for s,e in segs))[:20])
