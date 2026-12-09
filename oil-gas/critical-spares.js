/* Critical spares calculator: ABC by annual usage value, VED by criticality. */
(function(){
'use strict';
var CONSEQ={safety:{pts:8,label:'Safety / environment critical'},stop:{pts:6,label:'Full production stop'},slow:{pts:3,label:'Production slowdown'},minor:{pts:1,label:'Minor / workaround exists'}};
var SAMPLE=[
 {name:'Spare compressor rotor (insurance spare)',cost:850000,use:0.05,conseq:'stop',fail:0.2,lead:52},
 {name:'Mechanical seal set, gas compressor',cost:18000,use:4,conseq:'stop',fail:2,lead:16},
 {name:'PLC output card, control panel',cost:4200,use:1,conseq:'stop',fail:0.5,lead:24},
 {name:'Lube oil pump, complete',cost:35000,use:0.5,conseq:'stop',fail:0.3,lead:20},
 {name:'Gas turbine air filter set',cost:9500,use:6,conseq:'slow',fail:1,lead:8},
 {name:'Gasket set, high-pressure flanges',cost:200,use:30,conseq:'stop',fail:3,lead:2},
 {name:'Instrument air dryer desiccant charge',cost:600,use:2,conseq:'minor',fail:0.5,lead:6}
];
var parts=[];
function $(id){return document.getElementById(id);}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function rm(n){return 'RM '+Math.round(n).toLocaleString('en-MY');}

function renderInputs(){
  var tb=document.querySelector('#parts tbody'); tb.innerHTML='';
  parts.forEach(function(p,i){
    var tr=document.createElement('tr');
    var opts=Object.keys(CONSEQ).map(function(k){return '<option value="'+k+'"'+(p.conseq===k?' selected':'')+'>'+CONSEQ[k].label+'</option>';}).join('');
    tr.innerHTML='<td><input data-i="'+i+'" data-f="name" type="text" value="'+esc(p.name)+'"></td>'
      +'<td><input data-i="'+i+'" data-f="cost" type="number" min="0" step="any" value="'+p.cost+'"></td>'
      +'<td><input data-i="'+i+'" data-f="use" type="number" min="0" step="any" value="'+p.use+'"></td>'
      +'<td><select data-i="'+i+'" data-f="conseq">'+opts+'</select></td>'
      +'<td><input data-i="'+i+'" data-f="fail" type="number" min="0" step="any" value="'+p.fail+'"></td>'
      +'<td><input data-i="'+i+'" data-f="lead" type="number" min="0" step="any" value="'+p.lead+'"></td>'
      +'<td><button type="button" class="ghost" data-del="'+i+'" aria-label="Remove part" style="margin-top:0;padding:4px 10px">&times;</button></td>';
    tb.appendChild(tr);
  });
  tb.querySelectorAll('input,select').forEach(function(el){
    el.addEventListener('input',function(){
      var p=parts[+el.dataset.i], f=el.dataset.f;
      if(f==='name'||f==='conseq')p[f]=el.value; else p[f]=parseFloat(el.value)||0;
      calc();
    });
  });
  tb.querySelectorAll('[data-del]').forEach(function(b){
    b.addEventListener('click',function(){parts.splice(+b.dataset.del,1);renderInputs();calc();});
  });
}

function ved(p){
  var c=CONSEQ[p.conseq]?CONSEQ[p.conseq].pts:1;
  var l=p.fail>=1?3:(p.fail>=0.3?2:1);
  var t=p.lead>12?3:(p.lead>=4?2:1);
  var s=c+l+t;
  var cls=s>=10?'V':(s>=7?'E':'D');
  if(p.conseq==='safety')cls='V';
  return {score:s,cls:cls,c:c,l:l,t:t};
}

function calc(){
  var rows=parts.map(function(p,i){
    var value=p.cost*p.use;
    return {i:i,name:p.name,value:value,ved:ved(p),cost:p.cost,use:p.use,lead:p.lead,fail:p.fail,conseq:p.conseq};
  });
  var total=rows.reduce(function(s,r){return s+r.value;},0);
  var ranked=rows.slice().sort(function(a,b){return b.value-a.value;});
  var cum=0;
  ranked.forEach(function(r){
    cum+=r.value;
    var pct=total>0?cum/total*100:0;
    r.cum=pct;
    r.abc=ranked.indexOf(r)===0?'A':(pct-r.value/(total||1)*100<80?'A':(pct-r.value/(total||1)*100<95?'B':'C'));
    if(r.value<=0&&total>0)r.abc='C';
  });
  rows.forEach(function(r){var m=ranked.filter(function(x){return x.i===r.i;})[0];r.abc=m.abc;r.cum=m.cum;});

  var stockV=rows.filter(function(r){return r.ved.cls==='V';}).length;
  var capital=rows.filter(function(r){return r.ved.cls==='V'&&r.lead>12;}).length;

  var html='<div class="kpi">';
  html+='<div><b>'+rows.length+'</b><span>parts analysed</span></div>';
  html+='<div><b>'+rm(total)+'</b><span>total annual usage value</span></div>';
  html+='<div><b>'+stockV+'</b><span>Vital parts: must be stocked or insured</span></div>';
  html+='<div><b>'+capital+'</b><span>Vital with long lead: insurance-spare candidates</span></div>';
  html+='</div>';

  html+='<h2>Results</h2><div style="overflow-x:auto"><table><thead><tr><th>Part</th><th class="num">Annual value</th><th>ABC</th><th>VED</th><th>Score</th><th>Recommendation</th></tr></thead><tbody>';
  rows.slice().sort(function(a,b){return a.ved.cls<b.ved.cls?-1:a.ved.cls>b.ved.cls?1:b.value-a.value;}).forEach(function(r){
    html+='<tr><td>'+esc(r.name)+'</td><td class="num">'+rm(r.value)+'</td>'
      +'<td><span class="badge b-'+r.abc.toLowerCase()+'">'+r.abc+'</span></td>'
      +'<td><span class="badge b-'+r.ved.cls.toLowerCase()+'">'+r.ved.cls+'</span></td>'
      +'<td class="num">'+r.ved.c+'+'+r.ved.l+'+'+r.ved.t+' = '+r.ved.score+'</td>'
      +'<td>'+recommend(r)+'</td></tr>';
  });
  html+='</tbody></table></div>';

  html+='<div class="result"><h3>Reading your list</h3><ul>';
  var cv=rows.filter(function(r){return r.ved.cls==='V'&&r.abc==='C';});
  if(cv.length)html+='<li><b>Cheap but Vital</b>: '+cv.map(function(r){return esc(r.name);}).join(', ')+' &mdash; the classic oil and gas lesson. Value says ignore it; criticality says a missing one stops the plant. Stock with min-max control.</li>';
  var av=rows.filter(function(r){return r.ved.cls==='V'&&r.abc==='A';});
  if(av.length)html+='<li><b>Expensive and Vital</b>: '+av.map(function(r){return esc(r.name);}).join(', ')+' &mdash; insurance or capital spares. One buys these once and hopes never to use them; the alternative is a plant down for the full fabrication lead time.</li>';
  var ad=rows.filter(function(r){return r.ved.cls==='D'&&(r.abc==='A'||r.abc==='B');});
  if(ad.length)html+='<li><b>High spend, low criticality</b>: '+ad.map(function(r){return esc(r.name);}).join(', ')+' &mdash; review usage and order quantities; this is where working capital hides.</li>';
  var ob=rows.filter(function(r){return r.lead>12&&r.fail<0.5;});
  if(ob.length)html+='<li><b>Long lead, rare failure</b>: '+ob.map(function(r){return esc(r.name);}).join(', ')+' &mdash; check obsolescence: if the vendor discontinues the part, a last-time buy or a qualified replacement must be planned before the shelf runs dry.</li>';
  html+='</ul></div>';
  $('out').innerHTML=html;
}

function recommend(r){
  if(r.ved.cls==='V'&&r.abc==='C')return 'Stock it: cheap insurance against a stopped plant.';
  if(r.ved.cls==='V'&&r.lead>12)return 'Insurance / capital spare: buy once, monitor condition, check vendor support horizon.';
  if(r.ved.cls==='V')return 'Stock with tight control and review failure data yearly.';
  if(r.ved.cls==='E')return 'Hold limited stock or a firm call-off agreement with the vendor.';
  if(r.abc==='A'||r.abc==='B')return 'Review spend: high value without high criticality.';
  return 'Buy when needed; keep supplier details current.';
}

$('add').addEventListener('click',function(){parts.push({name:'New part',cost:1000,use:1,conseq:'slow',fail:1,lead:8});renderInputs();calc();});
$('reset').addEventListener('click',function(){parts=JSON.parse(JSON.stringify(SAMPLE));renderInputs();calc();});
parts=JSON.parse(JSON.stringify(SAMPLE));
renderInputs();
calc();
})();
