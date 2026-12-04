# batch 6 claims (read 2026-12-04): (field, value, url, regex proving it on that page, paraphrase)
AT='https://www.usp.gv.at/themen/steuern-finanzen/umsatzsteuer-ueberblick/steuersaetze-und-steuerbefreiungen-der-umsatzsteuer.html'
PT='https://www.gov.pt/guias/imposto-sobre-valor-acrescentado-iva-em-portugal'
CZ='https://portal.gov.cz/en/informace/general-vat-rules-and-rates-INF-205'
GR='https://aade.gr/en/services-information/useful-guides/commencement-business-activity/basic-vat-rates'
HU='https://europa.eu/youreurope/business/finance-and-tax/vat/vat-rules-rates/index_hu.htm'
B6={
'AT':{'name':'Austria','vatLabel':'VAT (Umsatzsteuer)','claims':[
 ('vat',20,AT,r'Normalsteuersatz der Umsatzsteuer beträgt 20 Prozent',''),
 ('vatnote','Reduced rates of 4.9%, 10% and 13% apply to certain supplies',AT,r'4,9 Prozent, 10 Prozent und 13 Prozent','')]},
'PT':{'name':'Portugal','vatLabel':'VAT (IVA)','claims':[
 ('vat',23,PT,r'Taxa normal, 23% em Portugal continental',''),
 ('vatnote','Mainland rate. The autonomous regions use 16% (Azores) and 22% (Madeira)',PT,r'16% na Região Autónoma dos Açores e 22%','')]},
'CZ':{'name':'Czechia','vatLabel':'VAT (DPH)','claims':[
 ('vat',21,CZ,r'standard rate of 21 %',''),
 ('vatnote','A reduced rate of 12% applies to certain goods and services',CZ,r'reduced rate of 12 %','')]},
'GR':{'name':'Greece','vatLabel':'VAT (FPA)','claims':[
 ('vat',24,GR,r'regular rate which is set at 24%','')]},
'HU':{'name':'Hungary','vatLabel':'VAT (AFA)','claims':[
 ('vat',27,HU,r'\| HU \| Magyarország \| 27 \|','')]},
}
