# batch 10 claim (read 2026-12-11): US de minimis suspension
# Merged into js/data/countrytax.js on 2026-12-11; every regex below was matched against the page fetched that day.
NEWS='https://www.cbp.gov/newsroom/national-media-release/cbp-modernizes-low-value-shipment-processing'
FAQ='https://www.cbp.gov/trade/basic-import-export/e-commerce/faqs'
B10=[
 ('US','De minimis suspended: since 29 August 2025 duty-free de minimis treatment is suspended for imports valued at $800 or less from all countries and all modes of entry, so shipments valued at $2,500 or less now pay the duties that apply (page read 2026-12-11)',NEWS,
  r'went into effect Aug\. 29, 2025[\s\S]{0,400}indefinitely suspend duty-free de minimis treatment for low-value imports valued at \$800 or less[\s\S]{0,400}all shipments valued at \$2,500 or less are subject to applicable duties'),
 ('US','Exceptions: genuine gifts valued at $100 or less ($200 when sent from the US Virgin Islands, Guam or American Samoa) and certain personal or household articles accompanying travellers. Low-value shipments that used to clear under de minimis now need formal or informal entry (page read 2026-12-11)',FAQ,
  r'genuine gifts valued at \$100 or less \(\$200 if sent from someone in the Virgin Islands[\s\S]{0,900}Formal or informal entry procedures must be used'),
 ('US','The suspension covers products of all countries and all types of merchandise, arriving by all modes including international mail, unless a separate authority excepts them (page read 2026-12-11)',FAQ,
  r'products of all countries and all types of merchandise\?[\s\S]{0,200}merchandise valued at \$800 or less arriving via all modes, including the international postal network'),
]
