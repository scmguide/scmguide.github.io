# batch 11 claims (read 2026-12-12): Argentina IVA and Sri Lanka VAT
# Merged into js/data/countrytax.js on 2026-12-12; every regex below was matched against the page fetched that day.
AR='https://biblioteca.afip.gob.ar/pdfp/tc_20631_25865.pdf'
LK='https://www.ird.gov.lk/en/Type%20of%20Taxes/SitePages/Value%20Added%20Tax%20(VAT).aspx'
B11=[
 ('AR','vat',21,AR,r'La alícuota del impuesto será del veintiuno por ciento \(21%\)'),
 ('AR','vatnote','The law sets 27% for regulated gas, electricity and water supplies and half the standard rate for listed goods',AR,r'veintisiete por ciento \(27%\)[\s\S]{0,900}cincuenta por ciento \(50%\) de la establecida'),
 ('LK','vat',18,LK,r'Standard Rate[\s\S]{0,220}From 01\.01\.2024 - 18%'),
 ('LK','dutynote','Everyone importing goods for commercial purposes must register for VAT regardless of turnover',LK,r'All persons importing or exporting goods for commercial purposes will be required to register under the VAT Act'),
]
