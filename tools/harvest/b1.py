# batch 1 claims: each claim = (field, value, url, regex proving it on that page, plain-language paraphrase)
B1={
'SG':{'name':'Singapore','vatLabel':'GST','claims':[
 ('vat',9,'https://www.iras.gov.sg/taxes/goods-services-tax-(gst)/basics-of-gst/current-gst-rates',r'current GST rate in Singapore is 9%',''),
 ('base','CIF customs value plus all duties (last selling price plus duties if goods were sold before import)','https://www.customs.gov.sg/doing-business/valuation-duties-and-fees/goods-and-services-tax-gst/',r'customs value of the goods, plus all duties',''),
 ('dutynote','Duty applies only to intoxicating liquors, tobacco, motor vehicles and petroleum products; other goods pay GST only','https://www.customs.gov.sg/doing-business/import-operations/import-procedures/import-procedures-overview/',r'Dutiable goods.{0,200}Intoxicating liquors.{0,80}Tobacco.{0,80}Motor vehicles.{0,40}Petroleum',''),
 ]},
'GB':{'name':'United Kingdom','vatLabel':'Import VAT','claims':[
 ('vat',20,'https://www.gov.uk/vat-rates',r'Standard rate \| 20%',''),
 ('base','Customs value plus incidental costs to the UK (commission, packing, transport), plus customs duty and excise duty, not the VAT itself','https://www.gov.uk/guidance/vat-imports-acquisitions-and-purchases-from-abroad',r'customs value as well as.{0,400}Customs Duty.{0,300}Excise Duty',''),
 ]},
'CA':{'name':'Canada','vatLabel':'GST (federal)','claims':[
 ('vat',5,'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/charge-collect-which-rate.html',r'charges GST of 5%',''),
 ('base','Canadian-dollar value of the goods including duty and excise tax; HST/PST in some provinces is separate','https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/charge-collect-imports-exports.html',r'calculated on the Canadian dollar value of the goods, including duty and excise tax',''),
 ]},
'AE':{'name':'United Arab Emirates','vatLabel':'VAT','claims':[
 ('vat',5,'https://tax.gov.ae/en/faq.aspx?keyword=What+is+the+standard+rate+of+VAT+in+the+UAE%3F',r'standard rate of VAT in the UAE is 5%',''),
 ('dutynote','Dubai customs tariff is 5% of CIF value except alcohol (50%) and cigarettes (100%); other emirates and some goods differ','https://u.ae/en/information-and-services/finance-and-investment/taxation/clearing-the-customs-and-paying-customs-duty',r'5 per cent of the value CIF.{0,200}50 per cent.{0,200}100 per cent',''),
 ]},
'MY':{'name':'Malaysia','vatLabel':'Sales tax','claims':[
 ('vat',10,'https://mysst.customs.gov.my/wp-content/uploads/2025/03/Sales-Tax-Rates-Of-Tax-Order-2018.pdf',r'fixed at ten per cent',''),
 ('vatnote','From 1 July 2025 a 5% rate and specific rates apply to listed goods; some goods are exempt (see Sales Tax Rate of Tax Order 2025)','https://mysst.customs.gov.my/faq-transition-of-sales-tax-rate-changes-2025/',r'rate of 5% and specific rates',''),
 ('base','Sales tax on imports is levied and payable as if it were a customs duty (exact value basis not confirmed here)','https://mysst.customs.gov.my/wp-content/uploads/2025/03/Sales-Tax-Act-2018.pdf',r'levied and payable as if it were a customs duty',''),
 ]},
'ZA':{'name':'South Africa','vatLabel':'VAT','claims':[
 ('vat',15,'https://www.sars.gov.za/faq/what-is-vat-and-who-needs-to-register/',r'current rate of VAT is 15%',''),
 ('base','Customs value, plus duty, plus 10% of the customs value (the Added Tax Value)','https://www.sars.gov.za/faq/faq-how-is-vat-calculated-on-imported-goods/',r'Customs Value, plus any duty levied on the goods, plus 10 per cent',''),
 ]},
'US':{'name':'United States','vatLabel':'No federal VAT','claims':[
 ('dutynote','Duty depends on the HTS code and origin; look it up in the USITC HTS; Merchandise Processing Fee and Harbor Maintenance Fee also apply','https://www.cbp.gov/trade/basic-import-export/user-fee-table',r'\.3464 ad valorem',''),
 ]},
'JP':{'name':'Japan','vatLabel':'Consumption tax','claims':[
 ('vat',10,'https://www.customs.go.jp/english/c-answer_e/imtsukan/1111_e.htm',r'Total \| 10% \| 8%',''),
 ]},
'AU':{'name':'Australia','vatLabel':'GST','claims':[
 ('vat',10,'https://www.ato.gov.au/businesses-and-organisations/gst-excise-and-indirect-taxes/gst/in-detail/rules-for-specific-transactions/international-transactions/gst-and-imported-goods',r'GST payable is 10% of the value of the taxable importation',''),
 ('base','Customs value plus customs duty plus other costs the ATO page lists for the value of taxable importation (see source for the full list)','https://www.ato.gov.au/businesses-and-organisations/gst-excise-and-indirect-taxes/gst/in-detail/rules-for-specific-transactions/international-transactions/gst-and-imported-goods',r'value of taxable importation is the sum of:.{0,60}customs value of the goods.{0,40}customs duty',''),
 ]},
'NZ':{'name':'New Zealand','vatLabel':'GST','claims':[
 ('vat',15,'https://www.customs.govt.nz/sending-and-receiving/duty-and-gst',r'GST is calculated at 15% on',''),
 ('base','Value of the goods plus duty (if any) plus freight/postal/courier and insurance','https://www.customs.govt.nz/sending-and-receiving/duty-and-gst',r'GST is calculated at 15% on:.{0,40}total of the value of the goods.{0,30}plus duty.{0,40}plus freight',''),
 ]},
}
