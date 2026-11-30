import sys,re,importlib,json,datetime
from fetch import get
mod=importlib.import_module(sys.argv[1]); D=getattr(mod,sys.argv[2])
out={}
for iso,c in D.items():
    res=[]
    for f,v,u,rx,_ in c['claims']:
        t=get(u); ok=bool(re.search(rx,t,re.I|re.S)); res.append((f,ok,len(t)))
        print(iso,f,'OK' if ok else 'NO-MATCH',len(t))
