import sys,zlib,os
d=open(sys.argv[1],'rb').read(); out=sys.argv[2]
pos=int(sys.argv[3],0); i=int(sys.argv[4]); gaps=[]
def tryat(p):
    z=zlib.decompressobj(-15)
    try: r=z.decompress(d[p:p+(80<<20)])
    except Exception: return None
    if not z.eof: return None
    used=min(len(d)-p,80<<20)-len(z.unused_data)
    if int.from_bytes(d[p+used:p+used+4],'little')!=zlib.crc32(r): return None
    return r,used
while pos<len(d)-8:
    t=tryat(pos)
    if t is None:
        s=pos
        while pos<len(d)-8:
            pos+=1
            t=tryat(pos)
            if t: break
        gaps.append((hex(s),pos-s))
        if not t: break
    r,used=t
    open(f'{out}/{i:04d}.bin','wb').write(r); i+=1; pos+=used+4
print('files',i,'gaps',gaps[:20],len(gaps))
