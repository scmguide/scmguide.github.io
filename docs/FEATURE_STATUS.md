# Feature status (audited 2026-12-01, build v3.8)

Static site on GitHub Pages. Client-side only: no backend, no keys, no ads. All calculator rates are entered by the user. No tariff table is bundled.

## Requested tool vs what exists
| Requested | Status | Where |
|---|---|---|
| CBM | Done | CBM & Container Fill |
| Container capacity / loading | Done | Container Load Planner, Pallet Planner, Truck Load Planner |
| Chargeable / volumetric weight | Done | Freight helper, LDM & Road Chargeable Weight |
| Air and sea freight cost | Done | Freight & C&F Helper, Route Cost Estimator, Compare Modes |
| Landed cost (incl. Bangladesh) | Done | Landed Cost Calculator (CD, RD, SD, VAT, AIT, excise, SWS, FX, per unit, CSV) |
| Import duty | Done, user-entered rates | Landed Cost; HS Lookup links to official tariffs |
| Customs valuation | Partial: CIF/transaction value base used inside Landed Cost; no stand-alone valuation tool | Landed Cost |
| Demurrage, detention | Done | Demurrage & Detention |
| Inventory turnover | Formula calculator only | A-Z Formulas |
| Safety stock | Done | Inventory & Forecast Lab |
| Reorder point | Formula calculator only | A-Z Formulas |
| EOQ | Done | A-Z Formulas |
| Demand forecasting | Done (moving average, smoothing) | Inventory & Forecast Lab |
| Procurement cost comparison, supplier evaluation | Done | Quote & Supplier Compare (weighted scorecard) |
| Currency conversion | Done | Currency Rates and Converter (rates.json, refreshed by a bot) |
| Incoterms matrix | Done | Incoterms 2020 |
| Trade document checklists | Done | Shipment Checklists |

## Real gaps (not built yet)
- Country Resources section (Bangladesh, Malaysia, Indonesia, Singapore) with dated, sourced regulatory facts.
- LC cost calculator, RFQ and PO generators, stand-alone reorder point / min-max tool, document templates (invoice, packing list).
- Stand-alone customs valuation tool.
- Written architecture and design docs beyond this folder; formal accessibility audit (WCAG 2.2 AA) not done.

## Needs a backend (not built, free hosting cannot do it)
Live tariff/HS rate lookup, user accounts, saved cloud history, server-side AI with a secret key, real certificate verification.
