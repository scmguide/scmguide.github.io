const {chromium}=require('playwright');(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});const cx=await b.newContext({bypassCSP:true,viewport:{width:1366,height:900}});const p=await cx.newPage();const e=[];p.on('pageerror',x=>e.push(x.message));
await p.goto('http://127.0.0.1:8124/#/assistant');await p.waitForTimeout(1200);
const ask=async q=>{await p.fill('#asstQ',q);await p.press('#asstQ','Enter');await p.waitForTimeout(300);return (await p.locator('#content').innerText())};
let t=await ask('150 cartons 600x400x350 mm, 18 kg each');console.log('CBM',/12\.600 CBM/.test(t),/2,700\.0 kg/.test(t));
t=await ask('reorder point demand 40 per day lead time 12 days safety stock 100');console.log('ROP',/580 units/.test(t));
t=await ask('What VAT does Singapore charge on imports?');console.log('SG',/GST 9%/.test(t),/iras\.gov\.sg/.test(t));
t=await ask('import duty in Brazil');console.log('BR none',/no official data held/i.test(t));
t=await ask('Which Incoterm should I choose?');await p.click('text=Container, air, road or rail');await p.click('text=I (the seller)');await p.click("text=Port or terminal at destination");await p.click('button:has-text("Yes")');t=await p.locator('#content').innerText();console.log('INCO',/Suggested: CIP/.test(t));
t=await ask('What is demurrage?');console.log('GLOSS',/Glossary/.test(t)&&/demurrage/i.test(t));
t=await ask('HS code for cotton t-shirts');console.log('HS',/HS 2022 candidates/.test(t)&&/6109/.test(t));
t=await ask('Documents needed to import');console.log('DOCS',/Commercial invoice/.test(t));
t=await ask('ETA departing 2026-12-10 transit 28 days');console.log('ETA',/2027-01-07 \(Thursday\)/.test(t));
t=await ask('tell me a joke');console.log('fallback',/cannot answer/.test(t));
await p.screenshot({path:'/downloads/preview-assistant.png'});
const ax=require('axe-core');await p.addScriptTag({content:ax.source});const r=await p.evaluate(()=>axe.run(document,{runOnly:['wcag2a','wcag2aa']}));console.log('axe',JSON.stringify(r.violations.map(v=>v.nodes.map(n=>n.html.slice(0,80)+' '+n.any[0].message.slice(0,90)))),e.length);await b.close()})()
