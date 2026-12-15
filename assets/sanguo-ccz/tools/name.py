import re,zlib,os,glob,shutil,sys
d=open('raw/0000.bin','rb').read()
crcs={}
for f in sorted(glob.glob('raw/*.bin')):
    crcs.setdefault(zlib.crc32(open(f,'rb').read()),[]).append(f)
n=0;miss=[]
used=set()
for m in re.finditer(rb'%MAINDIR%\\([^\x00]*)\x00',d):
    c=int.from_bytes(d[m.start()-4:m.start()],'little')
    if c in crcs:
        rel=m.group(1).decode('gbk','replace').replace('\\','/')
        for src in crcs[c]:
            dst=os.path.join('game',rel); os.makedirs(os.path.dirname(dst),exist_ok=True)
            shutil.copy(src,dst); used.add(src); n+=1
print('named',n,'unnamed',len(set(glob.glob('raw/*.bin'))-used))
