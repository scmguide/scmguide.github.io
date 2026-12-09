/* Mill test certificate walkthrough: click a field or step through with the arrows. */
(function(){
'use strict';
function $(id){return document.getElementById(id);}
var STEPS=[
 {t:'EN 10204 type 3.1',b:'The European standard for inspection documents on metallic products. Type 3.1 means the results come from the mill&#8217;s own tests on the actual batch, and are validated by the mill&#8217;s authorised inspection representative who is independent of manufacturing. Type 2.2 is only a declaration; type 3.2 adds an independent third-party witness. Critical oil and gas service normally asks for 3.1 minimum.'},
 {t:'A fictional sample',b:'Everything on this certificate is invented for learning, in the layout real mills use. Names, numbers and stamps are made up, so never use it as a template for real paperwork.'},
 {t:'Certificate number',b:'The document&#8217;s own identity. Receiving inspection files it against the purchase order and the goods receipt; when an auditor or a failure investigation asks for the paper years later, this is how it is found.'},
 {t:'Mill / manufacturer',b:'Who made the steel. Buyers qualify mills before ordering, so the mill name is checked against the approved manufacturer list at receipt. A part from an unapproved mill is rejected even if every number passes.'},
 {t:'Purchaser and order number',b:'Certificates are ordered with the goods, not asked for later. The PO line normally calls out the certificate type (&#8220;EN 10204 3.1 MTC required&#8221;), so the mill produces it at manufacture. Asking for certificates after goods ship is a classic mistake: they often cannot be produced.'},
 {t:'Specification and grade',b:'ASTM A106 Gr. B is the standard seamless carbon-steel pipe for high-temperature service. The grade sets the required chemistry limits and mechanical minimums shown beside each result. Receiving inspection checks that the delivered grade matches the engineering requisition exactly.'},
 {t:'Heat number',b:'The heart of traceability. A heat is one batch of molten steel; every test result on this certificate belongs to heat MX48213, and the same number is stencilled on the pipe. Lose the marking or mix heats in storage and the part is scrap, however good it looks.'},
 {t:'Chemical composition',b:'The ladle analysis: what was in the melt, element by element, against the specification limits. Carbon and manganese drive strength and weldability; phosphorus and sulphur are kept low because they embrittle. For sour service the limits get tighter still. Every value must sit inside its limit for the certificate to be valid.'},
 {t:'Mechanical tests',b:'Physical proof from test pieces taken from the heat: yield and tensile strength, elongation, hardness, plus a hydrostatic pressure test and a flattening test on the pipe itself. &#8220;Result&#8221; vs &#8220;requirement&#8221; is what receiving inspection compares, line by line, before the material is released to stock.'},
 {t:'Heat treatment',b:'Normalising (heating to around 920 &#176;C and air cooling) refines the grain and gives the grade its specified properties. The condition matters: the same chemistry with a different heat treatment can fail in service.'},
 {t:'Marking on the pipe',b:'The stencil is the physical link between steel and paper: grade, heat number and certificate number on every length. Warehouses store so the stencil stays visible and segregated by heat, and positive material identification (PMI) testing with a handheld analyser confirms the alloy in hand before installation.'},
 {t:'The certification and stamp',b:'The signature is what makes this a 3.1: an authorised inspection representative, independent of the manufacturing department, certifies the results. No signature and stamp, no certificate. Third-party inspectors (a 3.2) add their own countersignature when the specification calls for it.'}
];
var cur=0;
function show(i){
  cur=Math.max(0,Math.min(STEPS.length-1,i));
  document.querySelectorAll('.hotspot').forEach(function(h){h.classList.toggle('on',+h.dataset.h===cur);});
  $('explain').innerHTML='<h3>'+(cur+1)+'. '+STEPS[cur].t+'</h3><p style="margin:0">'+STEPS[cur].b+'</p>';
  $('pos').textContent='Field '+(cur+1)+' of '+STEPS.length;
}
document.querySelectorAll('.hotspot').forEach(function(h){
  h.addEventListener('click',function(){show(+h.dataset.h);});
});
$('prev').addEventListener('click',function(){show(cur-1);});
$('next').addEventListener('click',function(){show(cur+1);});
show(0);
})();
