/* Air vs Sea LCL vs Sea FCL side by side for one cargo. All rates are typed by the user; nothing is bundled. */
'use strict';
(function () {
registerTool({
  id:'modes', icon:'ship',
  title:['Compare Modes: Air vs LCL vs FCL','মোড তুলনা: এয়ার বনাম LCL বনাম FCL'],
  blurb:['One cargo, three ways to ship it: freight, taxes, landed total, per-unit cost and days, side by side. You enter every rate.','একই মাল, তিন উপায়ে: ফ্রেইট, কর, মোট ল্যান্ডেড খরচ, প্রতি ইউনিট ও দিন, পাশাপাশি। সব রেট আপনি দেন।'],
  async render(root){
    const D={route:'',qty:1000,price:5,kg:12,cartons:100,l:50,w:40,h:30,
      airRate:'',airDays:'',lclRate:'',lclDays:'',fcl20:'',fcl40:'',fclDays:'',
      origin:0,dest:0,ins:0.3,cd:'',vatp:'',oth:'',fx:''};
    const S=Object.assign(D,await store.get('modes_inputs',{}));
    const wrap=el('div');
    wrap.append(el('div','notebox',t('Fill the cargo, then type the quotes you have for each mode. Leave a mode empty to skip it. Tax fields start empty on purpose: enter the rates for your HS code from the customs authority (for Malaysia: Royal Malaysian Customs / MySST). The tax stack here is simplified: duty on CIF, VAT on CIF + duty, other % on CIF. Use the Landed Cost tool for the full Malaysia cascade.','মালের তথ্য দিন, তারপর প্রতিটি মোডের কোটেশন লিখুন। খালি রাখলে সেই মোড বাদ। কর/শুল্কের ঘর ইচ্ছা করেই খালি: আপনার HS কোডের হার কাস্টমস কর্তৃপক্ষ থেকে নিয়ে বসান (মালয়েশিয়ায় রয়েল মালয়েশিয়ান কাস্টমস / MySST)। এখানে কর হিসাব সরল: শুল্ক CIF-এর ওপর, ভ্যাট CIF + শুল্কের ওপর, অন্যান্য % CIF-এর ওপর। পূর্ণ মালয়েশিয়া হিসাব Landed Cost টুলে।')));
    const bar=el('div','btnrow'); let lastOrigin='China';
    [['China','চীন'],['India','ভারত'],['Vietnam','ভিয়েতনাম']].forEach(([oc,obn])=>{ const pre=el('button','btn g',t('Preset route: '+oc+' to Malaysia','প্রিসেট রুট: '+obn+' থেকে মালয়েশিয়া')); pre.onclick=()=>{ lastOrigin=oc; S.route=oc+' -> Malaysia'; save(); rd.value=S.route; calc(); }; bar.append(pre); });
    const ll=el('button','btn g',t('Open full Malaysia landed cost','পূর্ণ মালয়েশিয়া ল্যান্ডেড কস্ট খুলুন')); ll.onclick=async()=>{ const cur=await store.get('landed_inputs',{}); await store.set('landed_inputs',Object.assign(cur,{originCountry:lastOrigin,dest:'MY',destPort:'Port Klang',duty:5,vat:10,qty:S.qty,price:S.price,cartons:S.cartons,l:S.l,w:S.w,h:S.h,kg:S.kg})); location.hash='#/landed'; };
    bar.append(ll); wrap.append(bar);
    const save=()=>store.set('modes_inputs',S);
    const mk=(title,fields)=>{ const c=el('div','card'); c.append(el('h3','',title)); fields.forEach(([k,lab,txt])=>{ const w=el('div'); w.append(el('label','',lab)); const i=el('input'); if(!txt) i.inputMode='decimal'; i.value=S[k]; i.dataset.k=k; i.oninput=()=>{S[k]=i.value; save(); calc();}; w.append(i); c.append(w); }); return c; };
    const g=el('div','grid c3');
    const cargo=mk(t('Cargo','মাল'),[['route',t('Route (label)','রুট (লেবেল)'),1],['qty',t('Quantity (units)','পরিমাণ (ইউনিট)')],['price',t('Unit price (goods)','ইউনিট দাম')],['cartons',t('Cartons','কার্টন')],['l',t('Carton L cm','কার্টন L সেমি')],['w',t('Carton W cm','কার্টন W সেমি')],['h',t('Carton H cm','কার্টন H সেমি')],['kg',t('Carton kg','কার্টন কেজি')]]);
    const rd=cargo.querySelector('[data-k=route]');
    const rates=mk(t('Your quotes (per mode)','আপনার কোটেশন (মোড অনুযায়ী)'),[['airRate',t('Air: rate per chargeable kg','এয়ার: প্রতি চার্জেবল কেজি')],['airDays',t('Air: transit days','এয়ার: দিন')],['lclRate',t('Sea LCL: rate per W/M (CBM or tonne)','LCL: প্রতি W/M')],['lclDays',t('LCL: transit days','LCL: দিন')],['fcl20',t('FCL 20ft: total freight','FCL ২০ফুট: মোট ফ্রেইট')],['fcl40',t('FCL 40ft: total freight','FCL ৪০ফুট: মোট ফ্রেইট')],['fclDays',t('FCL: transit days','FCL: দিন')]]);
    const fees=mk(t('Fees and taxes','ফি ও কর'),[['origin',t('Origin charges per shipment (same for all)','অরিজিন চার্জ (সব মোডে একই)')],['dest',t('Destination + C&F + inland (same for all)','গন্তব্য + C&F + ইনল্যান্ড (একই)')],['ins',t('Insurance % of goods','বীমা % (মালের)')],['cd',t('Import duty % (your HS code)','ইমপোর্ট শুল্ক % (আপনার HS কোড)')],['vatp',t('VAT/GST % (on CIF + duty)','ভ্যাট/GST %')],['oth',t('Other taxes % (on CIF)','অন্যান্য কর % (CIF-এর ওপর)')],['fx',t('FX: local per 1 unit (optional)','FX: স্থানীয় মুদ্রা (ঐচ্ছিক)')]]);
    g.append(cargo,rates,fees); wrap.append(g);
    const out=el('div'); wrap.append(out);
    function calc(){
      out.replaceChildren();
      const q=num(S.qty), carton=Math.ceil(num(S.cartons)), cbm=num(S.l)*num(S.w)*num(S.h)/1e6*carton, kg=num(S.kg)*carton;
      const chg=Math.max(kg,cbm*167), wm=Math.max(cbm,kg/1000), goods=q*num(S.price);
      const has=v=>String(v).trim()!=='';
      const modes=[];
      if(has(S.airRate)) modes.push({n:t('Air','এয়ার'),f:chg*num(S.airRate),d:num(S.airDays),note:`${chg.toFixed(1)} kg x ${num(S.airRate)}`,ok:true});
      if(has(S.lclRate)) modes.push({n:'Sea LCL',f:wm*num(S.lclRate),d:num(S.lclDays),note:`${wm.toFixed(2)} W/M x ${num(S.lclRate)}`,ok:true});
      if(has(S.fcl20)){ const n=Math.max(1,Math.ceil(cbm/28)); modes.push({n:'Sea FCL 20ft',f:num(S.fcl20)*n,d:num(S.fclDays),note:`${n} x 20ft (~28 CBM usable each)`,ok:true}); }
      if(has(S.fcl40)){ const n=Math.max(1,Math.ceil(cbm/58)); modes.push({n:'Sea FCL 40ft',f:num(S.fcl40)*n,d:num(S.fclDays),note:`${n} x 40ft (~58 CBM usable each)`,ok:true}); }
      out.append(el('div','m',`${t('Cargo','মাল')}: ${cbm.toFixed(2)} CBM, ${kg.toFixed(0)} kg, ${goods?money(goods):'-'} ${t('goods','মালের মূল্য')}${S.route?' · '+S.route:''}`));
      if(!modes.length){ out.append(el('div','notebox',t('Enter at least one freight quote above to see the comparison.','তুলনা দেখতে অন্তত একটি ফ্রেইট কোটেশন দিন।'))); return; }
      modes.forEach(m=>{ const ins=goods*num(S.ins)/100, cif=goods+m.f+ins, cd=cif*num(S.cd)/100, vat=(cif+cd)*num(S.vatp)/100, ot=cif*num(S.oth)/100;
        m.cif=cif; m.tax=cd+vat+ot; m.tot=cif+m.tax+num(S.origin)+num(S.dest); m.pu=q?m.tot/q:0; });
      const cheap=modes.reduce((a,b)=>b.tot<a.tot?b:a), fast=modes.filter(m=>m.d>0).reduce((a,b)=>!a||b.d<a.d?b:a,null);
      const grid=el('div','grid c3');
      modes.forEach(m=>{ const c=el('div','card'); c.append(el('h3','',m.n)); const r=el('div','result'); r.append(el('div','m',t('Total landed','মোট ল্যান্ডেড')), el('div','big',money(m.tot)));
        [[t('Freight','ফ্রেইট'),money(m.f)],[t('Taxes (simplified)','কর (সরল)'),money(m.tax)],[t('Per unit','প্রতি ইউনিট'),q?money(m.pu,4):'-'],[t('Transit days','দিন'),m.d?m.d:'-']].concat(num(S.fx)?[[t('In local currency','স্থানীয় মুদ্রায়'),money(m.tot*num(S.fx))]]:[]).forEach(([a,b])=>{ const k=el('div','kv'); k.append(el('span','',a),el('b','',b)); r.append(k); });
        r.append(el('div','m',m.note)); const tags=[]; if(m===cheap) tags.push(t('Cheapest','সবচেয়ে সস্তা')); if(fast&&m===fast) tags.push(t('Fastest','সবচেয়ে দ্রুত')); if(tags.length) r.append(el('b','',tags.join(' · ')));
        c.append(r); grid.append(c); });
      out.append(grid);
      const diff=modes.length>1?Math.max(...modes.map(m=>m.tot))-cheap.tot:0;
      out.append(el('div','notebox',t(`Cheapest at your numbers: ${cheap.n}.`+(diff?` The dearest option costs ${money(diff)} more.`:'')+' Cash tied up in transit and stock-out risk are not in this number: slower modes mean more days of capital and more safety stock.',`আপনার সংখ্যায় সবচেয়ে সস্তা: ${cheap.n}।`+(diff?` সবচেয়ে ব্যয়বহুলটি ${money(diff)} বেশি।`:'')+' ট্রানজিটে আটকে থাকা টাকা ও স্টকআউটের ঝুঁকি এই সংখ্যায় নেই: ধীর মোডে মূলধন বেশি দিন আটকায়, সেফটি স্টকও বেশি লাগে।')));
      out.append(el('div','warnbox',t('Estimate only. Every rate is yours: get real quotes from 2-3 forwarders and confirm duty and tax per HS code with customs and your C&F agent. No tariff data is built into this tool.','শুধু অনুমান। সব রেট আপনার: ২-৩ জন ফরোয়ার্ডারের কোটেশন নিন এবং HS কোড অনুযায়ী শুল্ক ও কর কাস্টমস ও C&F এজেন্টের কাছে নিশ্চিত করুন। এই টুলে কোনো ট্যারিফ ডেটা নেই।')));
    }
    root.append(wrap); calc();
  }
});
})();
