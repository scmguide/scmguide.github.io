# batch 2 claims (read 2026-12-01): (field, value, url, regex proving it on that page, paraphrase)
B2={
'NO':{'name':'Norway','vatLabel':'VAT (MVA)','claims':[
 ('vat',25,'https://www.toll.no/en/online-shopping/calculation-norwegian-vat',r'rate for VAT \(value added tax\) is 25 per cent',''),
 ('vatnote','Food items carry a lower rate of 15%','https://www.toll.no/en/online-shopping/calculation-norwegian-vat',r'except for food items where the rate is 15 per cent',''),
 ('base','Item price plus customs duties and other taxes, shipping, insurance and any fees or commissions','https://www.toll.no/en/online-shopping/calculation-norwegian-vat',r"price \+ any customs duties and other taxes \+ shipping costs \+ any insurance",''),
 ]},
'CH':{'name':'Switzerland','vatLabel':'Import VAT','claims':[
 ('vat',8.1,'https://www.bazg.admin.ch/dam/en/sd-web/E6uJ8zU45LH4/vat-rates-2025-en.pdf',r'Standard tax rate of 8\.1% on the importation of other goods',''),
 ('vatnote','A reduced rate of 2.6% applies to goods listed in Article 25(2)(a) and (abis) of the VAT Act (the standard rate is used for other goods)','https://www.bazg.admin.ch/dam/en/sd-web/E6uJ8zU45LH4/vat-rates-2025-en.pdf',r'Reduced tax rate of 2\.6% on the importation',''),
 ]},
'SA':{'name':'Saudi Arabia','vatLabel':'VAT','claims':[
 ('vat',15,'https://zatca.gov.sa/en/RulesRegulations/VAT/Pages/About-Vat.aspx',r'VAT rate was increased to 15% on all taxable goods and services',''),
 ]},
'MX':{'name':'Mexico','vatLabel':'IVA','claims':[
 ('vat',16,'https://www.diputados.gob.mx/LeyesBiblio/pdf_mov/Ley_del_Impuesto_al_Valor_Agregado.pdf',r'Importen bienes o servicios.{0,200}tasa del 16%',''),
 ('vatnote','The IVA law sets other rates for some cases (for example 0% and border-region rules); check the law for your goods','https://www.diputados.gob.mx/LeyesBiblio/pdf_mov/Ley_del_Impuesto_al_Valor_Agregado.pdf',r'tasa del 16%',''),
 ]},
'TH':{'name':'Thailand','vatLabel':'VAT','claims':[
 ('vat',7,'https://www.rd.go.th/english/6043.html',r'General Rate Currently, the rate is 7 percent',''),
 ('vatnote','This is the general VAT rate from the Revenue Department; zero-rate and exempt cases exist','https://www.rd.go.th/english/6043.html',r'Zero Percent Rate',''),
 ]},
}
