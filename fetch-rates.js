// Daily: fetch USD-based rates (CC0 source) and write rates.json. Run by a scheduled GitHub Action.
const ISO = 'AED AFN ALL AMD ANG AOA ARS AUD AWG AZN BAM BBD BDT BGN BHD BIF BMD BND BOB BRL BSD BTN BWP BYN BZD CAD CDF CHF CLP CNY COP CRC CUP CVE CZK DJF DKK DOP DZD EGP ERN ETB EUR FJD FKP GBP GEL GHS GIP GMD GNF GTQ GYD HKD HNL HTG HUF IDR ILS INR IQD IRR ISK JMD JOD JPY KES KGS KHR KMF KPW KRW KWD KYD KZT LAK LBP LKR LRD LSL LYD MAD MDL MGA MKD MMK MNT MOP MRU MUR MVR MWK MXN MYR MZN NAD NGN NIO NOK NPR NZD OMR PAB PEN PGK PHP PKR PLN PYG QAR RON RSD RUB RWF SAR SBD SCR SDG SEK SGD SHP SLE SOS SRD SSP STN SYP SZL THB TJS TMT TND TOP TRY TTD TWD TZS UAH UGX USD UYU UZS VES VND VUV WST XAF XCD XOF XPF YER ZAR ZMW ZWG'.split(' ');
const urls = ['https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.min.json', 'https://latest.currency-api.pages.dev/v1/currencies/usd.min.json'];
(async () => {
  let d = null;
  for (const u of urls) { try { const r = await fetch(u); if (r.ok) { d = await r.json(); break; } } catch (e) {} }
  if (!d || !d.usd) { console.error('no data'); process.exit(1); }
  const rates = {};
  for (const c of ISO) { const v = d.usd[c.toLowerCase()]; if (typeof v === 'number' && v > 0) rates[c] = Number(v.toPrecision(6)); }
  if (Object.keys(rates).length < 100 || !rates.BDT || !rates.EUR) { console.error('too few rates'); process.exit(1); }
  require('fs').writeFileSync('rates.json', JSON.stringify({ date: d.date, base: 'USD', source: 'fawazahmed0/exchange-api (CC0-1.0) via jsDelivr', rates }));
})();
