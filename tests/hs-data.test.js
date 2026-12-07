/* HS data spot checks against known HS 2022 subheadings (independent reference: WCO HS 2022 structure). */
const fs = require('fs'); const s = fs.readFileSync(__dirname + '/../js/data/hs.js', 'utf8');
const exp = { '847130': /portable/i, '610910': /cotton/i, '090121': /roasted, not decaffeinated/i, '100630': /rice/i, '870323': /1,?500/i, '300490': /medicament/i };
let f = 0; for (const [c, re] of Object.entries(exp)) { const m = s.match(new RegExp('"' + c + '","([^"]*)"')); const ok = m && re.test(m[1]); console.log((ok ? 'PASS ' : 'FAIL ') + c + (m ? ' ' + m[1].slice(0, 60) : ' missing')); if (!ok) f++; }
const n = (s.match(/\["\d{6}","/g) || []).length; console.log((n > 5000 && n < 6000 ? 'PASS ' : 'FAIL ') + 'subheading count ' + n); if (!(n > 5000 && n < 6000)) f++;
process.exit(f ? 1 : 0);
