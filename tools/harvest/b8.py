# batch 8: low-value / de minimis relief facts (read 2026-12-04): (iso, text, url, regex proving it on that page)
G='https://www.gov.uk/goods-sent-from-abroad/tax-and-duty'
B8=[
('GB','Low-value relief: Customs Duty applies to non-excise goods only when worth more than GBP 135 (Great Britain)',G,r'worth more than £135'),
('GB','Gifts worth GBP 39 or less are not charged VAT on import',G,r'gifts worth £39 or less'),
('AU','Low-value relief: for most goods worth AUD 1,000 or less there are no duties or taxes (tobacco and alcohol excluded)','https://www.abf.gov.au/importing-exporting-and-manufacturing/importing/how-to-import/import-declaration',r'value of AUD1,?000 or less there are no duties'),
('NZ','Low-value relief: no duty or GST collected unless the item or shipment is worth over NZD 1,000 (not for alcohol or tobacco)','https://www.customs.govt.nz/sending-and-receiving/duty-and-gst/duty-and-allowances',r'does not collect duty or GST unless the value of your item/shipment is over NZ\$1000'),
('SG','Low-value relief: GST relief for goods (not liquor or tobacco) imported by post or air with CIF value up to SGD 400; not for sea or land','https://www.customs.gov.sg/doing-business/import-operations/import-procedures/importing-by-postal-or-courier-service/',r'CIF\) value not exceeding S\$400'),
('CA','Low-value relief: mailed items worth CAD 20 or less have no duty or tax payable (some goods excluded, e.g. tobacco, alcohol)','https://www.cbsa-asfc.gc.ca/import/courier/menu-eng.html',r'worth CAN\$20 or less, there is no duty or tax payable'),
('JP','Low-value relief: goods with total customs value of JPY 10,000 or less are exempt from customs duty and consumption tax (excises and some designated articles excluded)','https://www.customs.go.jp/english/c-answer_e/imtsukan/1006_e.htm',r'10,000 yen or less shall be exempted from taxation of customs duty and consumption tax'),
('CH','Low-value relief: import tax amounts of up to CHF 5 are not levied, and customs duties under CHF 5 are not levied','https://www.bazg.admin.ch/en/receipt-of-letters-and-parcels',r'Tax amounts of up to 5 Swiss francs are not levied'),
('NO','Low-value goods: under the VOEC scheme the seller can charge Norwegian VAT on items worth under NOK 3,000 per item','https://www.skatteetaten.no/en/business-and-organisation/vat-and-duties/vat/foreign/e-commerce-voec/sending-goods-under-the-voec-scheme/',r'Only goods with value below NOK 3,000 can be charged with value added tax'),
]
