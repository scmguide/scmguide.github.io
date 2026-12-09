# batch 9 claims (read 2026-12-09): (field, value, url, regex proving it on that page, paraphrase)
# Merged into js/data/countrytax.js on 2026-12-09; every regex below was matched against the page fetched that day.
TR='https://cdn.gib.gov.tr/api/gibportal-file/file/getFileResources?objectKey=arsiv%2Fyardim-kaynaklar%2Fyararli-bilgiler%2Fkdv-oranlari.pdf'
ID='https://www.pajak.go.id/id/siaran-pers/kebijakan-baru-ppn-mendorong-kesejahteraan-dengan-prinsip-gotong-royong'
PH='https://bir-cdn.bir.gov.ph/BIR/pdf/2550Q%20guidelines%20April%202024_final.pdf'
KE='https://www.kra.go.ke/individual/filing-paying/types-of-taxes/value-added-tax'
CL='https://www.sii.cl/destacados/foreign_investor/vat.html'
PE='https://orientacion.sunat.gob.pe/3053-concepto-tasa-y-operaciones-gravadas-igv-empresas'
CO='http://www.secretariasenado.gov.co/senado/basedoc/estatuto_tributario_pr019.html'
IN='http://cbic-gst.gov.in/gst-goods-services-rates.html'
B9={
'TR':{'name':'Turkey','vatLabel':'VAT (KDV)','claims':[
 ('vat',20,TR,r'vergiye tabi işlemler için[\s\S]{0,120}% 20',''),
 ('vatnote','Reduced rates of 10% and 1% apply to listed goods and services',TR,r'% 1\b','')]},
'ID':{'name':'Indonesia','vatLabel':'VAT (PPN)','claims':[
 ('vat',11,ID,r'12% x 11/12 x Nilai Lain',''),
 ('vatnote','The law lists 12% from 2025, but ordinary goods keep an effective 11%: VAT is calculated as 12% x 11/12 of the import value. The full 12% applies to luxury goods',ID,r'12% x 11/12','')]},
'PH':{'name':'Philippines','vatLabel':'VAT','claims':[
 ('vat',12,PH,r'On Importation of Goods.{0,5}twelve percent \(12%\)',''),
 ('base','Total value used by the Bureau of Customs to determine tariff and customs duties, plus customs duties, excise taxes and other charges',PH,r'total value used by the Bureau of Customs','')]},
'KE':{'name':'Kenya','vatLabel':'VAT','claims':[
 ('vat',16,KE,r'16% VAT',''),
 ('vatnote','VAT on imported goods and services is paid by the importer',KE,r'imported goods and services are paid by the importer','')]},
'CL':{'name':'Chile','vatLabel':'VAT (IVA)','claims':[
 ('vat',19,CL,r'19% of its value',''),
 ('vatnote','VAT applies to imports as well as domestic sales and services',CL,r'sales, services and imports','')]},
'PE':{'name':'Peru','vatLabel':'VAT (IGV + IPM)','claims':[
 ('vat',18,PE,r'tasa aplicable es del 18%',''),
 ('vatnote','The 18% total is IGV 15.5% plus IPM 2.5% in 2026; the split moves toward IPM gradually through 2029 while the total stays 18%',PE,r'15\.5%','')]},
'CO':{'name':'Colombia','vatLabel':'VAT (IVA)','claims':[
 ('vat',19,CO,r'diecinueve por ciento \(19%\)','')]},
'IN':{'name':'India','vatLabel':'IGST on imports','claims':[
 ('dutynote',"Imports pay IGST at the rate scheduled for the goods' classification; rates vary by schedule (for example 5%, 12%, 18% or 28%), so there is no single import GST rate",IN,r'IGST Rate','')]},
}
