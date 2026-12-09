/* Malaysia oil and gas vendor checker: licence vs registration route, SWEC, capital and fees. */
(function(){
'use strict';
function $(id){return document.getElementById(id);}
var FEES=[['lt10',null],['10to100',null],['100to250',250],['250to500',500],['ge500',1000]];
function calc(){
  var q1=$('q1').value, q2=$('q2').value, q3=$('q3').value, q4=$('q4').value, q5=$('q5').value;
  var needsLic=(q1==='up'||q1==='both'), needsReg=(q1==='down'||q1==='both');
  var route=[];
  if(needsLic)route.push('a <b>licence from the national oil company</b> for upstream work');
  if(needsReg)route.push('a <b>registration with the national oil company</b> for downstream work');
  var fee=FEES.filter(function(f){return f[0]===q3;})[0][1];

  var gaps=[];
  if(q2==='other')gaps.push('Local incorporation comes first: the vendor must be registered with the Companies Commission of Malaysia (SSM), for example as a Sdn Bhd. A foreign company participates through a local agent, a local joint venture, or a local branch.');
  if(q2==='foreign')gaps.push('Foreign companies participate through a local agent, a local joint venture, or a local branch: the local entity is what PLMS registers.');
  if(needsLic&&(q3==='lt10'||q3==='10to100'))gaps.push('A licence needs minimum paid-up capital of RM 100,000, with positive net worth and a clean audited financial statement.');
  if(needsReg&&q3==='lt10')gaps.push('A registration needs minimum paid-up capital of RM 10,000, with positive net worth and a clean audited financial statement.');

  var html='';
  html+='<div class="result"><h3>Your route</h3>';
  html+='<p>You need: '+route.join(' and ')+'. Applications run through the company&#8217;s online <b>License Management System (PLMS)</b>.</p>';
  html+='<div class="kpi">';
  if(needsLic)html+='<div><b>RM 100,000</b><span>minimum paid-up capital for a licence</span></div>';
  if(needsReg)html+='<div><b>RM 10,000</b><span>minimum paid-up capital for a registration</span></div>';
  if(fee)html+='<div><b>RM '+fee+'</b><span>licence fee band at your paid-up capital (published bands: RM 250 / RM 500 / RM 1,000)</span></div>';
  html+='<div><b>3 years</b><span>validity of the licence or registration</span></div>';
  html+='</div>';
  html+='<h3>Your SWEC category</h3><p>The licence or registration is granted per <b>SWEC</b> (Standardised Work and Equipment Category). You supply <b>'+(q4==='prod'?'products':'services')+'</b>, so your codes end in <b>'+(q4==='prod'?'P':'S')+'</b>. ';
  if(q5==='yes')html+='Because the category is strategic (complex, high-impact), it carries a <b>Minimum Technical Requirement</b> on top of the standard requirements: expect technical and experience evidence to be assessed before approval. ';
  html+='A vendor must hold at least one approved SWEC for the licence or registration to be valid, and each SWEC sets its own minimum <b>Bumiputera participation</b> levels across equity, board, management and employment.</p>';
  if(gaps.length){
    html+='<h3>Gaps to close first</h3><ul>';
    gaps.forEach(function(g){html+='<li>'+g+'</li>';});
    html+='</ul>';
  }else{
    html+='<p class="ok">On the headline numbers you meet the published entry requirements. The SWEC-specific detail and the buyer&#8217;s own technical and HSE prequalification still apply.</p>';
  }
  html+='<p class="small meta">Teaching summary from the national oil company&#8217;s published guidelines (read 9 December 2026). Confirm the current requirements on the official pages linked below before applying.</p>';
  html+='</div>';
  $('out').innerHTML=html;
}
['q1','q2','q3','q4','q5'].forEach(function(id){$(id).addEventListener('input',calc);});
calc();
})();
