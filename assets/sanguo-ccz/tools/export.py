import numpy as np, os, glob, shutil
from PIL import Image
W='/home/claude/work'; U=W+'/unpacked'; G=W+'/game'; O=W+'/out'
def rd(p): return np.frombuffer(open(p,'rb').read(),np.uint8)
def pal(p):
    a=rd(p).reshape(-1,3).copy(); a=np.vstack([a,np.zeros((256-len(a),3),np.uint8)]); return a[:,[1,2,0]]
P0=pal(U+'/Spalet.e5/0000.bin')
def rgba(idx,p,key=True):
    rgb=p[idx]; a=np.where(idx<10,0,255).astype(np.uint8) if key else np.full(idx.shape,255,np.uint8)
    return Image.fromarray(np.dstack([rgb,a]),'RGBA')
def mk(d): os.makedirs(O+'/'+d,exist_ok=True); return O+'/'+d
d=mk('头像_Face')
for f in sorted(glob.glob(U+'/Face.e5/*.bin')):
    Image.fromarray(P0[rd(f).reshape(80,64)]).save(f'{d}/face_{os.path.basename(f)[:4]}.png')
for name,sz in [('Unit_atk',64),('Unit_mov',48),('Unit_spc',48)]:
    d=mk(f'战场单位_{name}')
    for f in sorted(glob.glob(f'{U}/{name}.e5/*.bin')):
        fr=rd(f).reshape(-1,sz,sz); n=len(fr)
        sheet=fr.transpose(1,0,2).reshape(sz,n*sz)   # frames left->right
        rgba(sheet,P0).save(f'{d}/{name.lower()}_{os.path.basename(f)[:4]}.png')
d=mk('道具_Item')
for f in sorted(glob.glob(U+'/Item.e5/*.bin')):
    rgba(rd(f).reshape(32,32),P0).save(f'{d}/item_{os.path.basename(f)[:4]}.png')
d=mk('战场地图_Hm'); ds=mk('小地图_Smlmap')
for i in range(58):
    h=open(f'{U}/Hexzmap.e5/{i:04d}.bin','rb').read(); w,hh=h[0]//3,h[1]//3
    p=pal(f'{U}/Spalet.e5/{i:04d}.bin')
    m=rd(f'{G}/Hm{i:02d}.e5').reshape(hh,w,48,48).transpose(0,2,1,3).reshape(hh*48,w*48)
    Image.fromarray(p[m]).save(f'{d}/hm{i:02d}_{w}x{hh}tiles.png')
    s=rd(f'{U}/Smlmap.e5/{i:04d}.bin').reshape(h[1]*2,h[0]*2)
    Image.fromarray(p[s]).save(f'{ds}/smlmap{i:02d}.png')
d=mk('剧情场景_Mmap')
du=mk('剧情场景_Mmap_未解析(原始数据)')
for i in range(40,115): shutil.copy(f'{U}/Mmap.e5/{i:04d}.bin',f'{du}/mmap{i:03d}.bin'); shutil.copy(f'{U}/Pmpalet.e5/{i:04d}.bin',f'{du}/pmpalet{i:03d}.pal')
for i in range(40):
    p=pal(f'{U}/Pmpalet.e5/{i:04d}.bin')
    Image.fromarray(p[rd(f'{U}/Mmap.e5/{i:04d}.bin').reshape(400,640)]).save(f'{d}/mmap{i:03d}.png')
# audio / video copy
d=mk('音效_SE'); [shutil.copy(f,d) for f in glob.glob(G+'/*.wav')]
d=mk('配乐_BGM'); [shutil.copy(f,d) for f in glob.glob(G+'/SoundTrk/*')]
d=mk('动画_AVI'); [shutil.copy(f,d) for f in glob.glob(G+'/*.avi')]
print('done')
