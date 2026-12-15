import numpy as np, os, json, glob, hashlib, shutil
from PIL import Image
W='/home/claude/work'; U=W+'/unpacked'; G=W+'/game'; O=W+'/organized'
shutil.rmtree(O,ignore_errors=True)
def rd(p): return np.frombuffer(open(p,'rb').read(),np.uint8)
def pal(p):
    a=rd(p).reshape(-1,3); a=np.vstack([a,np.zeros((256-len(a),3),np.uint8)]); return a[:,[1,2,0]]
P0=pal(U+'/Spalet.e5/0000.bin')
def rgba(idx,p):
    return Image.fromarray(np.dstack([p[idx],np.where(idx<10,0,255).astype(np.uint8)]),'RGBA')
def mk(*d): p=os.path.join(O,*d); os.makedirs(p,exist_ok=True); return p
safe=lambda s:''.join(c for c in s if c not in '\\/:*?"<>|')
# ---------- 1. faces, named by person table ----------
pd=rd(U+'/Data.e5/0000.bin').tobytes()
who={}
for i in range(len(pd)//32):
    r=pd[i*32:(i+1)*32]; name=r.split(b'\0')[0].decode('gbk','replace')
    if not name or name in ('赤兔马','马','白马','关羽首级','大旗','镜台'): continue
    name=name.rstrip('0123456789')
    if name not in who.setdefault(r[13],[]): who[r[13]].append(name)
fd=mk('01_头像'); faces=[]
for f in sorted(glob.glob(U+'/Face.e5/*.bin')):
    i=int(os.path.basename(f)[:4]); names=who.get(i,[])
    fn=f'{i:03d}' + ('_'+'_'.join(names[:3]) if names else '')
    Image.fromarray(P0[rd(f).reshape(80,64)]).save(f'{fd}/{safe(fn)}.png')
    faces.append({'id':i,'file':safe(fn)+'.png','people':names})
json.dump(faces,open(fd+'/faces.json','w'),ensure_ascii=False,indent=1)
# ---------- 2. units, one folder per sprite, one PNG per frame ----------
MOV=['下_走1','下_走2','上_走1','上_走2','左_走1','左_走2','下_待命','上_待命','左_待命','虚弱1','虚弱2']
ATK=[f'{d}_攻击{k}' for d in '下上左' for k in range(1,5)]
SPC=['下_防御','上_防御','左_防御','受击','举手']
GROUPS=[f'{c}_阶{t}' for c in ['步兵','骑兵','弓兵','弓骑兵','武术家','贼兵','炮车'] for t in (1,2,3)]+[f'未命名组' for _ in range(9)]+['驯虎师','驯熊师','未命名组','未命名组']
COL=['敌军红','友军黄','我军蓝']
units=[]
for i in range(151):
    if i<102: g=f'{i//3:02d}_{GROUPS[i//3]}'; label=f'{i:03d}_{COL[i%3]}'; base=mk('02_兵种','通用兵种',g,label)
    else: g='专属造型'; base=mk('02_兵种','专属造型',f'{i:03d}')
    for name,sz,lab in [('Unit_mov',48,MOV),('Unit_atk',64,ATK),('Unit_spc',48,SPC)]:
        fr=rd(f'{U}/{name}.e5/{i:04d}.bin').reshape(-1,sz,sz)
        sheet=[]
        for k,l in enumerate(lab):
            im=rgba(fr[k],P0); im.save(f'{base}/{name[5:]}_{k:02d}_{l}.png'); sheet.append(im)
            if l.startswith('左'): im.transpose(Image.FLIP_LEFT_RIGHT).save(f'{base}/{name[5:]}_{k:02d}_{l.replace("左","右")}(翻转).png')
        s=Image.new('RGBA',(sz*len(sheet),sz)); [s.paste(x,(k*sz,0)) for k,x in enumerate(sheet)]; s.save(f'{base}/_{name[5:]}_整条.png')
    units.append({'id':i,'group':g,'dir':os.path.relpath(base,O)})
json.dump({'mov_frames':MOV,'atk_frames':ATK,'spc_frames':SPC,'note':'右向=左向水平翻转; 透明=原调色板0-9号(品红)','units':units},open(mk('02_兵种')+'/units.json','w'),ensure_ascii=False,indent=1)
# ---------- 3. maps ----------
ex=open(G+'/Ekd5.exe','rb').read(); a=ex.find('平原'.encode('gbk'))
TER=[x.decode('gbk') for x in ex[a:a+400].split(b'\0') if x][:30]
md=mk('03_地图'); full=mk('03_地图','整图'); tm=mk('03_地图','拼图索引')
pool={}
for i in range(58):
    h=rd(f'{U}/Hexzmap.e5/{i:04d}.bin').astype(int); w,hh=h[0]//3,h[1]//3
    p=pal(f'{U}/Spalet.e5/{i:04d}.bin')
    idx=rd(f'{G}/Hm{i:02d}.e5').reshape(hh*w,48,48)
    img=idx.reshape(hh,w,48,48).transpose(0,2,1,3).reshape(hh*48,w*48)
    Image.fromarray(p[img]).save(f'{full}/map{i:02d}.png')
    ter=h[2:2+w*hh]
    json.dump({'map':i,'image':f'整图/map{i:02d}.png','tile_size':48,'width':int(w),'height':int(hh),
      'terrain_names':TER,'terrain':ter.reshape(hh,w).tolist()},open(f'{tm}/map{i:02d}.json','w'),ensure_ascii=False)
    np.savetxt(f'{tm}/map{i:02d}_terrain.csv',ter.reshape(hh,w),fmt='%d',delimiter=',')
    rgb=p[idx]; feat=rgb.reshape(-1,8,6,8,6,3).mean((2,4)).reshape(len(idx),-1)
    for k in range(len(idx)): pool.setdefault(int(ter[k]),[]).append((feat[k],rgb[k],i,int(k%w),int(k//w)))
lib=mk('03_地图','地形图块库'); index=[]
CAP,TH=192,7.0
for t in sorted(pool):
    items=pool[t]; F=np.array([x[0] for x in items],np.float32)
    rng=np.random.default_rng(t); chosen=[int(rng.integers(len(items)))]
    dmin=np.sqrt(((F-F[chosen[0]])**2).mean(1))
    while len(chosen)<CAP:
        j=int(dmin.argmax())
        if dmin[j]<TH: break
        chosen.append(j); dmin=np.minimum(dmin,np.sqrt(((F-F[j])**2).mean(1)))
    name=f'{t:02d}_{TER[t] if t<len(TER) else t}'; d=mk('03_地图','地形图块库',name)
    cols=16; rows=(len(chosen)+cols-1)//cols; A=np.zeros((rows*48,cols*48,3),np.uint8)
    for n,j in enumerate(chosen):
        _,px,mi,x,y=items[j]; Image.fromarray(px).save(f'{d}/{name}_{n:03d}_map{mi:02d}_{x}_{y}.png')
        A[(n//cols)*48:(n//cols+1)*48,(n%cols)*48:(n%cols+1)*48]=px
        index.append({'terrain':t,'terrain_name':TER[t] if t<len(TER) else str(t),'file':f'{name}/{name}_{n:03d}_map{mi:02d}_{x}_{y}.png','map':mi,'x':x,'y':y})
    Image.fromarray(A).save(f'{lib}/_{name}_合集.png')
    print(name,len(items),'->',len(chosen))
json.dump(index,open(lib+'/tiles.json','w'),ensure_ascii=False,indent=0)
