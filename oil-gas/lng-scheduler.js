/* LNG shipment scheduling demo: 60-day tank and carrier simulation. */
(function(){
'use strict';
var CAP=160000, PROD=8000, CARGO=65000, START=40000, DAYS=60;
function $(id){return document.getElementById(id);}
var DEF=[12,26,40,54,0,0,0];

function build(){
  var w=$('ships'); w.innerHTML='';
  for(var i=0;i<7;i++){
    var d=document.createElement('div');
    var o='<option value="0">No ship</option>';
    for(var day=1;day<=DAYS;day++)o+='<option value="'+day+'"'+(DEF[i]===day?' selected':'')+'>Day '+day+'</option>';
    d.innerHTML='<label for="ship'+i+'">Ship '+(i+1)+' arrives</label><select id="ship'+i+'">'+o+'</select>';
    w.appendChild(d);
  }
}

function simulate(){
  var arrivals=[];
  for(var i=0;i<7;i++){var v=+$(('ship'+i)).value; if(v>0)arrivals.push({day:v,loaded:null,idle:0});}
  arrivals.sort(function(a,b){return a.day-b.day;});
  var level=START, curtailed=0, series=[level], events=[];
  for(var day=1;day<=DAYS;day++){
    /* ships waiting load first, at the start of the day, if a full cargo is available */
    arrivals.forEach(function(s){
      if(s.loaded===null&&s.day<=day&&level>=CARGO){
        level-=CARGO; s.loaded=day; s.idle=day-s.day;
        events.push({day:day,type:'load',ship:s});
      }
    });
    level+=PROD;
    if(level>CAP){curtailed+=level-CAP; level=CAP;}
    series.push(level);
  }
  var loaded=arrivals.filter(function(s){return s.loaded!==null;});
  var idle=arrivals.reduce(function(s,x){return s+x.idle;},0);
  var unshipped=arrivals.length-loaded.length;
  var minLevel=Math.min.apply(null,series);
  return {arrivals:arrivals,loaded:loaded.length,idle:idle,curtailed:curtailed,series:series,unshipped:unshipped,minLevel:minLevel,endLevel:level};
}

function chart(r){
  var W=860,H=240,P=34;
  var x=function(d){return P+d/DAYS*(W-P-8);};
  var y=function(v){return H-24-v/CAP*(H-44);};
  var s='<svg viewBox="0 0 '+W+' '+H+'" width="100%" role="img" aria-label="Tank level over 60 days">';
  s+='<rect x="'+P+'" y="'+y(CAP)+'" width="'+(W-P-8)+'" height="'+(y(0)-y(CAP))+'" fill="none" stroke="currentColor" stroke-opacity=".2"/>';
  s+='<line x1="'+P+'" y1="'+y(CAP)+'" x2="'+(W-8)+'" y2="'+y(CAP)+'" stroke="#c8231b" stroke-dasharray="5 4" stroke-width="1.5"/>';
  s+='<text x="'+P+'" y="'+(y(CAP)-5)+'" font-size="11" fill="#c8231b">tank full: production curtailed</text>';
  s+='<line x1="'+P+'" y1="'+y(CARGO)+'" x2="'+(W-8)+'" y2="'+y(CARGO)+'" stroke="currentColor" stroke-opacity=".35" stroke-dasharray="2 4"/>';
  s+='<text x="'+(W-8)+'" y="'+(y(CARGO)-5)+'" font-size="11" text-anchor="end" fill="currentColor" fill-opacity=".6">one cargo ('+CARGO.toLocaleString()+' m&sup3;)</text>';
  var pts=r.series.map(function(v,d){return x(d).toFixed(1)+','+y(v).toFixed(1);}).join(' ');
  s+='<polyline points="'+pts+'" fill="none" stroke="#c8231b" stroke-width="2.5"/>';
  r.arrivals.forEach(function(sh){
    var cx=x(sh.loaded!==null?sh.loaded:sh.day);
    if(sh.loaded!==null){
      s+='<circle cx="'+cx+'" cy="'+y(r.series[sh.loaded])+'" r="6" fill="#1e7e46"/>';
      s+='<text x="'+cx+'" y="'+(y(r.series[sh.loaded])-10)+'" font-size="10.5" text-anchor="middle" fill="#1e7e46">ship loads, day '+sh.loaded+'</text>';
    }else{
      s+='<circle cx="'+cx+'" cy="'+(H-24)+'" r="5" fill="#b25e00"/>';
      s+='<text x="'+cx+'" y="'+(H-30)+'" font-size="10.5" text-anchor="middle" fill="#b25e00">still waiting</text>';
    }
  });
  s+='<text x="'+P+'" y="'+(H-8)+'" font-size="11" fill="currentColor" fill-opacity=".6">day 1</text>';
  s+='<text x="'+(W-8)+'" y="'+(H-8)+'" font-size="11" text-anchor="end" fill="currentColor" fill-opacity=".6">day '+DAYS+'</text>';
  s+='<text x="4" y="'+y(CAP)+'" font-size="10" fill="currentColor" fill-opacity=".55">'+(CAP/1000)+'k</text>';
  s+='<text x="4" y="'+y(0)+'" font-size="10" fill="currentColor" fill-opacity=".55">0</text>';
  s+='</svg>';
  return s;
}

function run(){
  var r=simulate();
  var html='';
  html+='<div class="kpi">';
  html+='<div><b>'+r.loaded+' of '+r.arrivals.length+'</b><span>cargoes loaded and sailed</span></div>';
  html+='<div><b>'+r.idle+'</b><span>ship idle days (waiting for a full cargo)</span></div>';
  html+='<div><b>'+Math.round(r.curtailed).toLocaleString()+' m&sup3;</b><span>production curtailed (tank full, no ship)</span></div>';
  html+='<div><b>'+Math.round(r.endLevel).toLocaleString()+' m&sup3;</b><span>tank level at day 60</span></div>';
  html+='</div>';
  html+='<div class="chart">'+chart(r)+'</div>';
  html+='<div class="result"><h3>Reading your run</h3><ul>';
  if(r.curtailed>0)html+='<li><b>'+Math.round(r.curtailed).toLocaleString()+' m&sup3; curtailed</b>: the tank filled with no ship alongside. That production is gone for good; on a real plant this is the failure everyone remembers. Bring a ship earlier.</li>';
  if(r.idle>0)html+='<li><b>'+r.idle+' idle ship days</b>: carriers arrived before a full cargo was ready. Real contracts pay demurrage for this, tens of thousands of dollars per day on large carriers. Push arrivals later, or raise production first.</li>';
  if(r.unshipped>0)html+='<li><b>'+r.unshipped+' ship(s) never loaded</b> inside the 60 days: a contract shortfall to explain to the buyer.</li>';
  if(r.curtailed===0&&r.idle===0&&r.arrivals.length>0&&r.unshipped===0)html+='<li class="ok">A clean run: every cargo sailed on arrival and not a cubic metre curtailed. This is what the Annual Delivery Plan chases all year.</li>';
  if(r.arrivals.length===0)html+='<li>No ships scheduled: the tank fills by day '+(Math.ceil((CAP-START)/PROD))+' and everything after that is curtailed. Even one ship changes the picture.</li>';
  html+='<li>Total delivered: <b>'+(r.loaded*CARGO).toLocaleString()+' m&sup3;</b> against '+(DAYS*PROD).toLocaleString()+' m&sup3; produced. The difference sits in the tank or in the curtailed figure.</li>';
  html+='</ul></div>';
  $('out').innerHTML=html;
}

$('run').addEventListener('click',run);
$('good').addEventListener('click',function(){
  /* Auto-place: walk the same rules as the simulator and put a ship on the
     first day a full cargo is available, so nothing idles and nothing curtails. */
  var level=START, plan=[];
  for(var day=1;day<=DAYS;day++){
    if(level>=CARGO&&plan.length<7){plan.push(day);level-=CARGO;}
    level+=PROD;
    if(level>CAP)level=CAP;
  }
  for(var i=0;i<7;i++)$('ship'+i).value=plan[i]||0;
  run();
});
build();
run();
})();
