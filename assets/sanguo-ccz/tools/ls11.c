#include <stdio.h>
#include <stdlib.h>
#include <string.h>
typedef unsigned char u8;
static const u8*src;static long bp,blen;
static int bit(){ if(bp>=blen*8) return 0; int b=(src[bp>>3]>>(7-(bp&7)))&1; bp++; return b;}
static unsigned code(){unsigned c1=0;int i=0,b;do{b=bit();c1=(c1<<1)|b;i++;}while(b&&i<32);unsigned c2=0;while(i--)c2=(c2<<1)|bit();return c1+c2;}
static unsigned be(const u8*p){return (p[0]<<24)|(p[1]<<16)|(p[2]<<8)|p[3];}
int main(int ac,char**av){
 FILE*f=fopen(av[1],"rb");fseek(f,0,2);long n=ftell(f);rewind(f);u8*d=malloc(n);fread(d,1,n,f);fclose(f);
 const u8*dict=d+16; const u8*t=d+272; int idx=0;
 while(t+12<=d+n && be(t)){
  unsigned cs=be(t),os=be(t+4),off=be(t+8); u8*o=malloc(os+16);
  if(cs==os) memcpy(o,d+off,os); else {
   src=d+off;bp=0;blen=cs;unsigned op=0;
   while(op<os){unsigned c=code(); if(c<256)o[op++]=dict[c]; else{unsigned of=c-256;unsigned l=code()+3; if(of>op){fprintf(stderr,"bad %d\n",idx);break;} while(l--&&op<os){o[op]=o[op-of];op++;}}}
  }
  char nm[512];sprintf(nm,"%s/%04d.bin",av[2],idx);FILE*g=fopen(nm,"wb");fwrite(o,1,os,g);fclose(g);free(o);
  t+=12;idx++;
 }
 printf("%s %d entries\n",av[1],idx);
}
