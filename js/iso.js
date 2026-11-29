/* Original isometric logistics scene. Hand-coded SVG shapes, CSS-animated loop (18 s). No images, no logos. */
(function(){
const NS='http://www.w3.org/2000/svg';
const OX=330,OY=90,A=20.8,B=12,Z=20;
const P=(x,y,z)=>[OX+(x-y)*A, OY+(x+y)*B-(z||0)*Z];
const pts=a=>a.map(p=>P(p[0],p[1],p[2]).map(n=>n.toFixed(1)).join(',')).join(' ');
function mk(tag,at,par){ const e=document.createElementNS(NS,tag); for(const k in at) e.setAttribute(k,at[k]); if(par) par.append(e); return e; }
const poly=(par,a,cls)=>mk('polygon',{points:pts(a),class:cls},par);
function box(par,x,y,z,w,d,h,c){
  const g=mk('g',{class:'bx '+c},par);
  poly(g,[[x,y,z+h],[x+w,y,z+h],[x+w,y+d,z+h],[x,y+d,z+h]],'t');
  poly(g,[[x,y+d,z+h],[x+w,y+d,z+h],[x+w,y+d,z],[x,y+d,z]],'l');
  poly(g,[[x+w,y,z+h],[x+w,y+d,z+h],[x+w,y+d,z],[x+w,y,z]],'r');
  return g;
}
const flat=(par,x,y,w,d,cls,z)=>poly(par,[[x,y,z||0.02],[x+w,y,z||0.02],[x+w,y+d,z||0.02],[x,y+d,z||0.02]],cls);
function truck(par,x,y,dir,cls){
  const g=mk('g',{class:cls},par);
  box(g,x+0.1,y+0.1,0,1.8,0.6,0.3,'cdk');
  box(g,x,y,0.3,2.0,0.8,0.25,'cgr');
  if(dir>0) box(g,x+2.05,y,0.3,0.8,0.8,0.95,'co'); else box(g,x-0.85,y,0.3,0.8,0.8,0.95,'co');
  return g;
}
function build(){
  const svg=mk('svg',{viewBox:'0 0 800 530',class:'iso',role:'img','aria-label':'Illustration: a ship unloading containers at a port, trucks carrying cargo to a warehouse, and a cargo plane landing, loading and taking off.',preserveAspectRatio:'xMidYMid meet'});
  const defs=mk('defs',{},svg); const lg=mk('linearGradient',{id:'isosky',x1:'0',y1:'0',x2:'0',y2:'1'},defs);
  mk('stop',{offset:'0',class:'s1'},lg); mk('stop',{offset:'1',class:'s2'},lg);
  mk('rect',{x:0,y:0,width:800,height:530,fill:'url(#isosky)',class:'skyr'},svg);
  const cl=mk('g',{class:'cloud c-a'},svg); [[150,80,44,12],[185,72,30,10],[120,86,26,8]].forEach(c=>mk('ellipse',{cx:c[0],cy:c[1],rx:c[2],ry:c[3]},cl));
  const cl2=mk('g',{class:'cloud c-b'},svg); [[610,60,40,11],[640,54,26,9]].forEach(c=>mk('ellipse',{cx:c[0],cy:c[1],rx:c[2],ry:c[3]},cl2));
  /* diorama plates */
  const base=mk('g',{},svg);
  poly(base,[[-1,15,0],[21,15,0],[21,15,-1.1],[-1,15,-1.1]],'plate-l');
  poly(base,[[21,-3,0],[21,15,0],[21,15,-1.1],[21,-3,-1.1]],'plate-r');
  poly(base,[[-1,-3,0],[21,-3,0],[21,3,0],[-1,3,0]],'sea');
  [[1,1.0],[5,.2],[9,2.3],[13,.7],[16,1.9],[3,2.4],[19,.3]].forEach((w,i)=>{ const a=P(w[0],w[1],0),b=P(w[0]+1.4,w[1]+.1,0); mk('polyline',{points:a.join(',')+' '+b.join(','),class:'wave w'+(i%3)},base); });
  poly(base,[[-1,3,0],[21,3,0],[21,15,0],[-1,15,0]],'land');
  box(base,-1,2.8,0,22,0.6,0.35,'cq');
  flat(base,-1,4.2,22,1.2,'road'); flat(base,-1,8.9,22,2.0,'road');
  for(let i=-1;i<21;i+=2) flat(base,i,9.85,1,0.1,'dash');
  flat(base,-1,11.5,22,1.9,'runway'); for(let i=-1;i<21;i+=1.8) flat(base,i,12.4,.9,.12,'dash');
  /* ship */
  const ship=mk('g',{class:'a-ship'},svg);
  box(ship,2.5,0.3,-0.3,9,2.4,1.3,'ca');
  box(ship,2.5,0.3,0.95,9,2.4,0.05,'cdk');
  const cc=['cr','cbl','cy','cg','co','cbl','cr'];
  [[3,0.5,0],[5,0.5,0],[7.1,0.5,0],[3,1.6,0],[7.1,1.6,0],[3,1.6,1],[5,0.5,1],[7.1,0.5,1]].forEach((c,i)=>box(ship,c[0],c[1],1+c[2]*0.8,2,0.8,0.8,cc[i%cc.length]));
  box(ship,9.4,0.5,1,1.8,1.8,2.2,'cb'); box(ship,9.5,0.6,3.2,1.6,1.6,0.5,'cgl'); box(ship,10.0,1.0,3.7,.4,.4,.8,'cr');
  /* crane */
  const cr=mk('g',{},svg);
  box(cr,4.2,0.3,4.6,0.4,3.2,0.35,'cy'); box(cr,7.4,0.3,4.6,0.4,3.2,0.35,'cy');
  box(cr,4.2,3.1,0,0.4,0.4,4.6,'cy'); box(cr,7.4,3.1,0,0.4,0.4,4.6,'cy'); box(cr,4.2,3.1,4.6,3.6,0.4,0.35,'cy');
  const trol=mk('g',{class:'a-trol'},svg); box(trol,4.6,1.6,4.2,2.8,0.5,0.25,'cdk');
  /* container yard */
  const yd=mk('g',{},svg); const yc=['cbl','cr','cg','co','cy'];
  for(let i=0;i<4;i++) for(let j=0;j<2;j++) for(let k=0;k<(i%2?2:1);k++) box(yd,0.6+i*2.1,6.3+j*1.1,k*.8,2,0.8,0.8,yc[(i+j+k)%5]);
  /* truck 1 + container 1 */
  truck(svg,5,4.4,1,'a-t1');
  const c1=mk('g',{class:'a-c1'},svg); box(c1,5,1.6,1,2,0.8,0.8,'co');
  /* warehouse */
  const wh=mk('g',{},svg);
  box(wh,15,2.8,0,5,5.7,2.6,'cwh'); box(wh,14.8,2.6,2.6,5.4,6.1,0.3,'cro');
  [[15.5,17.0],[17.4,18.9]].forEach(d=>poly(wh,[[d[0],8.5,0],[d[1],8.5,0],[d[1],8.5,1.8],[d[0],8.5,1.8]],'door'));
  const fk=mk('g',{class:'a-fork'},svg); box(fk,18.3,9.1,0,0.8,0.6,0.5,'cy'); box(fk,19.1,9.15,0,0.5,0.5,0.35,'cgr');
  /* truck 3 (road traffic) */
  truck(svg,-1.5,10.1,1,'a-t3');
  /* truck 2 + crate */
  truck(svg,15.2,9.2,-1,'a-t2');
  const c2=mk('g',{class:'a-c2'},svg); box(c2,15.2,9.25,.55,1.8,.7,.7,'cbl');
  /* plane */
  const pl=mk('g',{class:'a-plane'},svg);
  box(pl,9.8,10.6,1.0,1.4,1.4,0.12,'cgr');
  box(pl,7.8,12.0,.7,5.0,.9,.9,'cb'); box(pl,12.8,12.1,.8,.7,.7,.7,'cb'); box(pl,7.8,12.35,1.6,.9,.2,.9,'cr'); box(pl,7.6,12.3,1.0,.3,.3,.3,'cb');
  box(pl,10.4,11.2,.5,.6,.5,.5,'cdk'); box(pl,10.4,13.6,.5,.6,.5,.5,'cdk');
  box(pl,9.8,12.9,1.0,1.4,1.9,0.12,'cgr');
  return svg;
}
window.SCMIso=function(){ return build(); };
})();
