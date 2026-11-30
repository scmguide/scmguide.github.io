import subprocess,sys,json,re,os,hashlib
def get(url):
    f='/tmp/harv/c_'+hashlib.md5(url.encode()).hexdigest()+'.txt'
    if os.path.exists(f): return open(f).read()
    r=subprocess.run(['tools','web_fetch','--url',url],capture_output=True,text=True,timeout=90)
    t=r.stdout
    open(f,'w').write(t); return t
if __name__=='__main__':
    t=get(sys.argv[1]); print(len(t)); print(t[:500])
    for m in re.finditer(sys.argv[2],t,re.I|re.S): print('MATCH:',t[max(0,m.start()-80):m.end()+80].replace('\n',' ')); break
