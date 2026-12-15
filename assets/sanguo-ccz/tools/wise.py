import sys,zlib,os
d=open(sys.argv[1],'rb').read(); out=sys.argv[2]; os.makedirs(out,exist_ok=True)
base=12288
start=None
for off in range(base,base+0x200):
    try:
        z=zlib.decompressobj(-15); r=z.decompress(d[off:off+200000])
        if z.eof or len(r)>1000:
            print('try',hex(off),len(r),z.eof); 
            if z.eof and zlib.crc32(r)==int.from_bytes(z.unused_data[:4],'little'):
                start=off;break
    except Exception: pass
print('start',start)
pos=start;i=0
while pos and pos<len(d)-4:
    z=zlib.decompressobj(-15)
    try: r=z.decompress(d[pos:pos+(64<<20)])
    except Exception as e: print('fail at',hex(pos),e);break
    if not z.eof: print('noeof',hex(pos));break
    used=len(d[pos:pos+(64<<20)])-len(z.unused_data)
    crc=int.from_bytes(d[pos+used:pos+used+4],'little')
    ok=crc==zlib.crc32(r)
    open(f'{out}/{i:04d}.bin','wb').write(r)
    pos+=used+(4 if ok else 0); i+=1
print('files',i,'end',hex(pos),len(d))
