/* Long-lead equipment back-scheduler: works backwards from the need-on-site date. */
(function(){
'use strict';
var DAY=86400000, WEEK=7*DAY;
var MONTHS=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
var PRESETS={
  valve:{item:'Special valve package',site:'Kemaman Supply Base, Terengganu',fab:24,fat:1,sea:2,cust:1,buf:0},
  compressor:{item:'Compressor train (2 x 12 MW)',site:'Gas processing plant, Kerteh, Terengganu',fab:52,fat:3,sea:4,cust:2,buf:4},
  linepipe:{item:'Heavy-wall line pipe batch',site:'Pipeline laydown area, Pengerang, Johor',fab:16,fat:1,sea:3,cust:1,buf:2}
};
function $(id){return document.getElementById(id);}
function fmt(d){return d.getDate()+' '+MONTHS[d.getMonth()]+' '+d.getFullYear();}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}

function calc(){
  var need=new Date($('need').value+'T00:00:00');
  if(isNaN(need)){$('out').innerHTML='<div class="panel"><p class="warnline">Pick a valid need-on-site date.</p></div>';return;}
  var stages=[
    {name:'Fabrication / manufacturing',w:+$('wFab').value||0},
    {name:'FAT and release',w:+$('wFat').value||0},
    {name:'Sea freight to Port Klang',w:+$('wSea').value||0},
    {name:'Customs and inland haulage',w:+$('wCust').value||0},
    {name:'Buffer / contingency',w:+$('wBuf').value||0}
  ];
  var total=stages.reduce(function(s,x){return s+x.w;},0);
  /* Back-schedule: buffer is consumed first (it sits right after PO placement... no:
     buffer protects the site date, so it is the last thing removed before fabrication starts.
     We walk backwards from the need date through customs, sea, FAT, fabrication, then buffer. */
  var order=['Customs and inland haulage','Sea freight to Port Klang','FAT and release','Fabrication / manufacturing','Buffer / contingency'];
  var rows=[],finish=new Date(need);
  order.forEach(function(nm){
    var st=stages.filter(function(s){return s.name===nm;})[0];
    var start=new Date(finish.getTime()-st.w*WEEK);
    rows.unshift({name:nm,w:st.w,start:new Date(start),finish:new Date(finish)});
    finish=start;
  });
  var poDate=new Date(finish);
  var today=new Date(); today.setHours(0,0,0,0);
  var late=poDate<today;
  var daysLeft=Math.round((poDate-today)/DAY);
  var item=esc($('item').value||'Equipment'), site=esc($('site').value||'site');

  var html='';
  html+='<div class="kpi">';
  html+='<div><b>'+fmt(poDate)+'</b><span>Place the purchase order by</span></div>';
  html+='<div><b>'+total+' weeks</b><span>Total lead time, PO to on site</span></div>';
  if(late){html+='<div class="late"><b class="warnline">Already late</b><span>The PO date passed '+Math.abs(daysLeft)+' days ago. The need-on-site date is not achievable with these lead times: shorten a step, air-freight, or move the date.</span></div>';}
  else{html+='<div><b>'+daysLeft+' days</b><span>From today until the PO must be placed</span></div>';}
  html+='</div>';

  html+='<h2>Schedule for '+item+' &rarr; '+site+'</h2>';
  html+='<table><thead><tr><th>Step</th><th>Weeks</th><th>Must start by</th><th>Must finish by</th></tr></thead><tbody>';
  html+='<tr><td><b>Purchase order placed</b></td><td class="num">&ndash;</td><td><b>'+fmt(poDate)+'</b></td><td>'+fmt(poDate)+'</td></tr>';
  rows.forEach(function(r){
    if(r.w<=0)return;
    html+='<tr><td>'+r.name+'</td><td class="num">'+r.w+'</td><td>'+fmt(r.start)+'</td><td>'+fmt(r.finish)+'</td></tr>';
  });
  html+='<tr><td><b>On site</b></td><td class="num">&ndash;</td><td>&ndash;</td><td><b>'+fmt(need)+'</b></td></tr>';
  html+='</tbody></table>';

  /* Gantt */
  var t0=poDate.getTime(), t1=need.getTime(), span=Math.max(t1-t0,1);
  html+='<div class="gantt"><div class="grow-h"><div>Step</div><div>'+fmt(poDate)+' &rarr; '+fmt(need)+'</div></div>';
  rows.forEach(function(r){
    if(r.w<=0)return;
    var l=((r.start.getTime()-t0)/span*100).toFixed(2), w=((r.finish.getTime()-r.start.getTime())/span*100).toFixed(2);
    html+='<div class="grow-b"><div>'+r.name+'</div><div class="gtrack"><div class="gbar" style="left:'+l+'%;width:'+w+'%"><span>'+r.w+' wk</span></div></div></div>';
  });
  /* month ticks */
  var ticks=[], d=new Date(t0); d.setDate(1); d.setMonth(d.getMonth()+1);
  while(d.getTime()<t1){ticks.push(new Date(d)); d.setMonth(d.getMonth()+1);}
  html+='</div>';


  html+='<div class="result"><h3>What this means</h3><p>'+item+' needed on site on <b>'+fmt(need)+'</b> was really bought on <b>'+fmt(poDate)+'</b>. ';
  if(late){html+='That date has already passed, so the plan as entered cannot hold: on a live project this triggers escalation, not silence.';}
  else{html+='Every approval, drawing review and vendor document between now and '+fmt(poDate)+' sits on the critical path, even though delivery looks far away.';}
  html+='</p></div>';
  $('out').innerHTML=html;
}

function applyPreset(){
  var p=PRESETS[$('preset').value]; if(!p)return;
  $('item').value=p.item; $('site').value=p.site;
  $('wFab').value=p.fab; $('wFat').value=p.fat; $('wSea').value=p.sea; $('wCust').value=p.cust; $('wBuf').value=p.buf;
  calc();
}
['need','item','site','wFab','wFat','wSea','wCust','wBuf'].forEach(function(id){
  $(id).addEventListener('input',function(){
    if(id!=='preset'&&id!=='need'&&id!=='item'&&id!=='site')$('preset').value='custom';
    calc();
  });
});
$('preset').addEventListener('change',applyPreset);
calc();
})();
