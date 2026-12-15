import numpy as np, itertools, sys
def score(img):
    a=img.astype(np.int16); return (np.abs(a[:,1:]-a[:,:-1]).mean()+np.abs(a[1:]-a[:-1]).mean())/2
def layouts(d,W=640,H=400):
    yield 'row',d.reshape(H,W)
    yield 'col',d.reshape(W,H).T
    for tw in [8,16,20,32,40,64,80,128,160,320]:
        for th in [8,10,16,20,25,40,50,80,100,200,400]:
            if W%tw or H%th: continue
            nx,ny=W//tw,H//th
            for tile_major in 'rc':
                for in_major in 'rc':
                    t=d.reshape(nx*ny,th*tw)
                    t=t.reshape(-1,th,tw) if in_major=='r' else t.reshape(-1,tw,th).transpose(0,2,1)
                    g=t.reshape(ny,nx,th,tw) if tile_major=='r' else t.reshape(nx,ny,th,tw).transpose(1,0,2,3)
                    yield f't{tw}x{th}{tile_major}{in_major}',g.transpose(0,2,1,3).reshape(H,W)
for i in map(int,sys.argv[1:]):
    d=np.frombuffer(open(f'unpacked/Mmap.e5/{i:04d}.bin','rb').read(),np.uint8)
    r=sorted((score(im),n) for n,im in layouts(d))
    print(i,[(round(s,1),n) for s,n in r[:4]])
