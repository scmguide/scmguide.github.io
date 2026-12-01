"""Builds the free SCM Guide templates (xlsx) with openpyxl. Original designs. Run: python3 build.py <outdir>"""
import sys, datetime as dt
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.formatting.rule import CellIsRule, FormulaRule
from openpyxl.worksheet.datavalidation import DataValidation
OUT = sys.argv[1] if len(sys.argv) > 1 else '.'
NAVY, TEAL, LIGHT, INPUT = '12263A', '147D78', 'E3F0EF', 'FFF8E1'
hf = Font(bold=True, color='FFFFFF'); hfill = PatternFill('solid', fgColor=NAVY)
infill = PatternFill('solid', fgColor=INPUT); calcfill = PatternFill('solid', fgColor=LIGHT)
thin = Side(style='thin', color='C8D1DA'); box = Border(left=thin, right=thin, top=thin, bottom=thin)
FOOT = 'Free template from Global Supply Chain Management Guide (scmguide.github.io). Yellow cells are inputs, green cells are formulas. Sample data is invented for illustration. All Rights Reserved; free to use in your own work.'

def instructions(wb, title, purpose, steps, notes):
    ws = wb.active; ws.title = 'Instructions'; ws.sheet_view.showGridLines = False
    ws.column_dimensions['A'].width = 3; ws.column_dimensions['B'].width = 100
    ws['B2'] = title; ws['B2'].font = Font(bold=True, size=18, color=NAVY)
    ws['B3'] = purpose; ws['B3'].alignment = Alignment(wrap_text=True, vertical='top'); ws.row_dimensions[3].height = 34
    r = 5; ws.cell(r, 2, 'How to use').font = Font(bold=True, size=13, color=TEAL); r += 1
    for i, s in enumerate(steps, 1):
        c = ws.cell(r, 2, f'{i}. {s}'); c.alignment = Alignment(wrap_text=True, vertical='top'); ws.row_dimensions[r].height = 32; r += 1
    r += 1; ws.cell(r, 2, 'Good to know').font = Font(bold=True, size=13, color=TEAL); r += 1
    for s in notes:
        c = ws.cell(r, 2, '- ' + s); c.alignment = Alignment(wrap_text=True, vertical='top'); ws.row_dimensions[r].height = 32; r += 1
    r += 1; c = ws.cell(r, 2, FOOT); c.alignment = Alignment(wrap_text=True); c.font = Font(italic=True, color='566475'); ws.row_dimensions[r].height = 46
    return ws

def header(ws, row, heads, widths):
    for i, (h, w) in enumerate(zip(heads, widths), 1):
        c = ws.cell(row, i, h); c.font = hf; c.fill = hfill; c.alignment = Alignment(wrap_text=True, vertical='center', horizontal='center'); c.border = box
        ws.column_dimensions[c.column_letter].width = w
    ws.row_dimensions[row].height = 34

def style(ws, r1, r2, ncol, inputs, fmt=None):
    for r in range(r1, r2 + 1):
        for c in range(1, ncol + 1):
            cell = ws.cell(r, c); cell.border = box
            cell.fill = infill if c in inputs else calcfill
            if fmt and c in fmt: cell.number_format = fmt[c]

def sheet_title(ws, t, sub):
    ws['A1'] = t; ws['A1'].font = Font(bold=True, size=16, color=NAVY); ws['A2'] = sub; ws['A2'].font = Font(italic=True, color='566475')

# 1. Supplier Scoring Matrix
def t_scoring():
    wb = Workbook()
    instructions(wb, 'Supplier Scoring Matrix', 'Compare suppliers on the criteria that matter to you and get a weighted score and rank.',
      ['Go to the Scoring sheet. Edit the criteria names in row 5 and the weights in row 6 (weights can be any positive numbers; they are normalised for you).',
       'Type the supplier names in column A and score each criterion from 1 (poor) to 5 (excellent).',
       'Read the Weighted score (out of 5) and the Rank. The best supplier shows in cell B3.',
       'Add more suppliers by copying the last row down; extend the ranges in the formulas if you go beyond row 24.'],
      ['The score is a decision aid. Price is only one criterion: check delivery, quality and risk with evidence, not opinion alone.',
       'Scores outside 1 to 5 are blocked by validation.'])
    ws = wb.create_sheet('Scoring'); sheet_title(ws, 'Supplier Scoring Matrix', 'Yellow = inputs, green = formulas')
    ws['A3'] = 'Best supplier:'; ws['A3'].font = Font(bold=True)
    crit = ['Unit price', 'Quality', 'Delivery reliability', 'Payment terms', 'Capacity', 'Risk and compliance']
    heads = ['Supplier'] + crit + ['Weighted score (of 5)', 'Rank']
    header(ws, 5, heads, [26] + [15] * 6 + [18, 8])
    ws['A6'] = 'Weight'; ws['A6'].font = Font(bold=True)
    for i, w in enumerate([30, 25, 20, 10, 10, 5], 2): ws.cell(6, i, w)
    for c in range(1, 9): ws.cell(6, c).border = box
    for c in range(2, 8): ws.cell(6, c).fill = infill
    data = [('Alpha Components', 4, 5, 4, 3, 4, 4), ('Beta Trading', 5, 3, 3, 4, 5, 3), ('Gamma Industries', 3, 4, 5, 5, 3, 5), ('Delta Supply', 4, 4, 4, 2, 3, 4), ('Epsilon Works', 2, 5, 4, 4, 4, 5)]
    for i in range(19):
        r = 7 + i
        if i < len(data):
            for c, v in enumerate(data[i], 1): ws.cell(r, c, v)
        ws.cell(r, 8, f'=IF(COUNT(B{r}:G{r})=0,"",SUMPRODUCT(B{r}:G{r},$B$6:$G$6)/SUM($B$6:$G$6))')
        ws.cell(r, 9, f'=IF(H{r}="","",RANK(H{r},$H$7:$H$25))')
    style(ws, 7, 25, 9, set(range(1, 8)), {8: '0.00', 9: '0'})
    ws['B3'] = '=IFERROR(INDEX(A7:A25,MATCH(1,I7:I25,0)),"")'; ws['B3'].font = Font(bold=True, color=TEAL)
    dv = DataValidation(type='decimal', operator='between', formula1='1', formula2='5', showErrorMessage=True, error='Enter a score from 1 to 5'); ws.add_data_validation(dv); dv.add('B7:G25')
    ws.conditional_formatting.add('H7:H25', CellIsRule(operator='greaterThanOrEqual', formula=['4'], fill=PatternFill('solid', bgColor='B7E4C7')))
    ws.freeze_panes = 'B7'; return wb

# 2. PO Status Tracker
def t_po():
    wb = Workbook()
    instructions(wb, 'Purchase Order Status Tracker', 'Track open purchase orders, their value and whether they are on time, late or received.',
      ['On the PO log sheet, enter one row per PO: number, supplier, order date, quantity, unit price and the promised delivery date.',
       'When goods arrive, type the received date. Status and days late update by themselves.',
       'Set today\'s date in cell B3 (or leave the TODAY() formula) so open POs are judged against the right day.',
       'The Summary sheet counts POs by status and totals open value.'],
      ['Status rules: Received (has received date), Late (no received date and promised date is before today), Open (otherwise).',
       'Currency is yours to choose: keep one currency per file.'])
    ws = wb.create_sheet('PO log'); sheet_title(ws, 'PO log', 'Yellow = inputs, green = formulas')
    ws['A3'] = 'As-of date:'; ws['A3'].font = Font(bold=True); ws['B3'] = '=TODAY()'; ws['B3'].number_format = 'yyyy-mm-dd'
    heads = ['PO number', 'Supplier', 'Order date', 'Qty', 'Unit price', 'PO value', 'Promised date', 'Received date', 'Status', 'Days late']
    header(ws, 5, heads, [14, 24, 13, 9, 12, 14, 14, 14, 11, 10])
    base = dt.date.today()
    sample = [('PO-1001', 'Alpha Components', -40, 500, 12.5, -10, -12), ('PO-1002', 'Beta Trading', -30, 1200, 3.2, -5, None), ('PO-1003', 'Gamma Industries', -20, 80, 145, 10, None), ('PO-1004', 'Alpha Components', -12, 300, 22, 6, None), ('PO-1005', 'Delta Supply', -60, 40, 310, -35, -33)]
    for i in range(46):
        r = 6 + i
        if i < len(sample):
            n, s, od, q, p, pr, rc = sample[i]
            ws.cell(r, 1, n); ws.cell(r, 2, s); ws.cell(r, 3, base + dt.timedelta(days=od)); ws.cell(r, 4, q); ws.cell(r, 5, p)
            ws.cell(r, 7, base + dt.timedelta(days=pr))
            if rc is not None: ws.cell(r, 8, base + dt.timedelta(days=rc))
        ws.cell(r, 6, f'=IF(D{r}="","",D{r}*E{r})')
        ws.cell(r, 9, f'=IF(A{r}="","",IF(H{r}<>"","Received",IF(G{r}<$B$3,"Late","Open")))')
        ws.cell(r, 10, f'=IF(A{r}="","",IF(H{r}<>"",MAX(0,H{r}-G{r}),MAX(0,$B$3-G{r})))')
    style(ws, 6, 51, 10, {1, 2, 3, 4, 5, 7, 8}, {3: 'yyyy-mm-dd', 5: '#,##0.00', 6: '#,##0.00', 7: 'yyyy-mm-dd', 8: 'yyyy-mm-dd', 10: '0'})
    ws.conditional_formatting.add('I6:I51', CellIsRule(operator='equal', formula=['"Late"'], fill=PatternFill('solid', bgColor='F8C9C4')))
    ws.conditional_formatting.add('I6:I51', CellIsRule(operator='equal', formula=['"Received"'], fill=PatternFill('solid', bgColor='B7E4C7')))
    ws.freeze_panes = 'A6'
    sm = wb.create_sheet('Summary'); sheet_title(sm, 'Summary', 'Counts and values from the PO log')
    sm.column_dimensions['A'].width = 24; sm.column_dimensions['B'].width = 16
    rows = [('Open POs', '=COUNTIF(\'PO log\'!I6:I51,"Open")'), ('Late POs', '=COUNTIF(\'PO log\'!I6:I51,"Late")'), ('Received POs', '=COUNTIF(\'PO log\'!I6:I51,"Received")'),
            ('Open value', '=SUMIF(\'PO log\'!I6:I51,"Open",\'PO log\'!F6:F51)'), ('Late value', '=SUMIF(\'PO log\'!I6:I51,"Late",\'PO log\'!F6:F51)'),
            ('On-time receipt rate', '=IFERROR(COUNTIFS(\'PO log\'!I6:I51,"Received",\'PO log\'!J6:J51,0)/COUNTIF(\'PO log\'!I6:I51,"Received"),"")')]
    for i, (k, f) in enumerate(rows, 4):
        sm.cell(i, 1, k).font = Font(bold=True); c = sm.cell(i, 2, f); c.fill = calcfill; c.border = box; c.number_format = '#,##0.00' if 'value' in k else ('0%' if 'rate' in k else '0')
    return wb

# 3. Contract register
def t_contract():
    wb = Workbook()
    instructions(wb, 'Vendor Contract Register', 'Keep every supplier contract in one list and see which ones expire soon.',
      ['Add one row per contract: vendor, what it covers, owner, start date, end date, annual value and notice period in days.',
       'The sheet shows days to expiry, the date you must give notice by, and a status: Expired, Act now, Review soon or Active.',
       'Change the alert windows in B3 and B4: Act now means the notice-by date is within B3 days; Review soon means within B4 days.',
       'Filter the status column to see what needs attention this month.'],
      ['Keep the signed contract itself in your document system. This register is an index and a reminder, not a legal record.',
       'Notice date = end date minus notice days. Missing a notice date can auto-renew a contract, so treat Act now seriously.'])
    ws = wb.create_sheet('Contracts'); sheet_title(ws, 'Contracts', 'Yellow = inputs, green = formulas')
    ws['A3'] = 'Act-now window (days):'; ws['B3'] = 30; ws['A4'] = 'Review-soon window (days):'; ws['B4'] = 90
    for c in ('B3', 'B4'): ws[c].fill = infill; ws[c].border = box
    ws['A3'].font = ws['A4'].font = Font(bold=True)
    heads = ['Vendor', 'Covers', 'Owner', 'Start date', 'End date', 'Annual value', 'Notice (days)', 'Days to expiry', 'Notice-by date', 'Status']
    header(ws, 6, heads, [24, 28, 14, 13, 13, 14, 12, 13, 14, 13])
    base = dt.date.today()
    sample = [('Alpha Components', 'Fasteners supply', 'Priya', -300, 65, 48000, 30), ('Beta Trading', 'Packaging film', 'Sam', -700, 20, 22000, 60), ('Gamma Industries', 'Freight forwarding', 'Lee', -100, 265, 90000, 90), ('Delta Supply', 'Spare parts', 'Priya', -400, -15, 15000, 30), ('Zeta Logistics', 'Warehouse lease', 'Ana', -500, 700, 120000, 180)]
    for i in range(44):
        r = 7 + i
        if i < len(sample):
            v, c_, o, s, e, val, n = sample[i]
            for col, x in enumerate([v, c_, o], 1): ws.cell(r, col, x)
            ws.cell(r, 4, base + dt.timedelta(days=s)); ws.cell(r, 5, base + dt.timedelta(days=e)); ws.cell(r, 6, val); ws.cell(r, 7, n)
        ws.cell(r, 8, f'=IF(E{r}="","",E{r}-TODAY())')
        ws.cell(r, 9, f'=IF(E{r}="","",E{r}-G{r})')
        ws.cell(r, 10, f'=IF(E{r}="","",IF(H{r}<0,"Expired",IF(H{r}<=$B$3+G{r},"Act now",IF(H{r}<=$B$4+G{r},"Review soon","Active"))))')
    style(ws, 7, 50, 10, {1, 2, 3, 4, 5, 6, 7}, {4: 'yyyy-mm-dd', 5: 'yyyy-mm-dd', 6: '#,##0', 8: '0', 9: 'yyyy-mm-dd'})
    for txt, col in (('Expired', 'F8C9C4'), ('Act now', 'FFD9A0'), ('Review soon', 'FFF1B0'), ('Active', 'B7E4C7')):
        ws.conditional_formatting.add('J7:J50', CellIsRule(operator='equal', formula=[f'"{txt}"'], fill=PatternFill('solid', bgColor=col)))
    ws.freeze_panes = 'A7'; return wb

# 4. Spend and risk quadrant sourcing plan
def t_sourcing():
    wb = Workbook()
    instructions(wb, 'Sourcing Strategy Planner', 'Group your spend categories by size and supply risk, and get a suggested sourcing approach for each.',
      ['List each purchase category with its annual spend and a supply-risk score from 1 (easy to replace) to 5 (hard to replace).',
       'Set the spend threshold in B3 (spend at or above it counts as high). Risk of 3 or more counts as high risk.',
       'Read the Quadrant and Suggested approach columns. Share of total spend shows where the money is.',
       'Write your own action in the Next step column.'],
      ['The four quadrants and approaches are common practice, explained here in our own words. They are starting points for a conversation, not rules.',
       'Risk scores are your judgement: write down why you gave each one.'])
    ws = wb.create_sheet('Plan'); sheet_title(ws, 'Sourcing plan', 'Yellow = inputs, green = formulas')
    ws['A3'] = 'High-spend threshold:'; ws['B3'] = 50000; ws['B3'].fill = infill; ws['B3'].border = box; ws['A3'].font = Font(bold=True); ws['B3'].number_format = '#,##0'
    heads = ['Category', 'Annual spend', 'Supply risk (1-5)', 'Share of total spend', 'Quadrant', 'Suggested approach', 'Next step']
    header(ws, 5, heads, [26, 15, 14, 14, 20, 52, 34])
    data = [('Fasteners and fixings', 18000, 1), ('Custom machined parts', 140000, 4), ('Packaging film', 62000, 2), ('Ocean freight', 210000, 3), ('Office supplies', 9000, 1), ('Specialty chemicals', 85000, 5)]
    for i in range(30):
        r = 6 + i
        if i < len(data):
            for c, v in enumerate(data[i], 1): ws.cell(r, c if c < 4 else c + 0, v) if c < 4 else None
        ws.cell(r, 4, f'=IF(B{r}="","",B{r}/SUM($B$6:$B$35))')
        ws.cell(r, 5, f'=IF(B{r}="","",IF(AND(B{r}>=$B$3,C{r}>=3),"Strategic",IF(B{r}>=$B$3,"Leverage",IF(C{r}>=3,"Bottleneck","Routine"))))')
        ws.cell(r, 6, f'=IF(E{r}="","",IF(E{r}="Strategic","Build a long-term partnership, share forecasts, plan joint risk reduction",IF(E{r}="Leverage","Run competitive bids and negotiate on volume and price",IF(E{r}="Bottleneck","Secure supply: find a second source, hold safety stock, accept a fair premium","Simplify: standard catalogue items, fewer suppliers, automate ordering"))))')
    style(ws, 6, 35, 7, {1, 2, 3, 7}, {2: '#,##0', 3: '0', 4: '0.0%'})
    for r in range(6, 36): ws.cell(r, 6).alignment = Alignment(wrap_text=True, vertical='top')
    dv = DataValidation(type='whole', operator='between', formula1='1', formula2='5', showErrorMessage=True, error='Risk must be 1 to 5'); ws.add_data_validation(dv); dv.add('C6:C35')
    ws['A37'] = 'Total spend'; ws['A37'].font = Font(bold=True); ws['B37'] = '=SUM(B6:B35)'; ws['B37'].number_format = '#,##0'; ws['B37'].fill = calcfill
    ws.freeze_panes = 'A6'; return wb

# 5. Total cost comparison
def t_cost():
    wb = Workbook()
    instructions(wb, 'Quote Cost Comparison', 'Compare supplier quotes on total cost per unit, not just the unit price.',
      ['On the Quotes sheet, enter one row per supplier quote: unit price, freight per unit, duty rate, other costs per unit, and your order quantity.',
       'The sheet works out landed cost per unit and the total for the order. The cheapest total is highlighted and named in B3.',
       'Use the Gap column to see how much more each other quote costs than the cheapest.',
       'For routes and country rates use the Landed Cost tool on the SCM Guide site.'],
      ['Duty is charged here as a simple percentage of the unit price. Real duty is charged on customs value (often CIF) at the rate in your country\'s official tariff: check it.',
       'Lead time and quality are not in the price. Compare them too.'])
    ws = wb.create_sheet('Quotes'); sheet_title(ws, 'Quote comparison', 'Yellow = inputs, green = formulas')
    ws['A3'] = 'Cheapest total:'; ws['A3'].font = Font(bold=True)
    heads = ['Supplier', 'Unit price', 'Freight per unit', 'Duty rate', 'Other per unit', 'Order qty', 'Landed cost per unit', 'Total cost', 'Gap vs cheapest', 'Lead time (days)']
    header(ws, 5, heads, [24, 12, 13, 10, 13, 11, 16, 15, 15, 13])
    data = [('Alpha Components', 4.20, 0.35, 0.05, 0.10, 10000, 25), ('Beta Trading', 3.85, 0.60, 0.05, 0.15, 10000, 40), ('Gamma Industries', 4.50, 0.20, 0.00, 0.05, 10000, 18), ('Delta Supply', 3.95, 0.45, 0.10, 0.10, 10000, 30)]
    for i in range(16):
        r = 6 + i
        if i < len(data):
            v = data[i]; ws.cell(r, 1, v[0]); ws.cell(r, 2, v[1]); ws.cell(r, 3, v[2]); ws.cell(r, 4, v[3]); ws.cell(r, 5, v[4]); ws.cell(r, 6, v[5]); ws.cell(r, 10, v[6])
        ws.cell(r, 7, f'=IF(B{r}="","",B{r}*(1+D{r})+C{r}+E{r})')
        ws.cell(r, 8, f'=IF(G{r}="","",G{r}*F{r})')
        ws.cell(r, 9, f'=IF(H{r}="","",H{r}-MIN($H$6:$H$21))')
    style(ws, 6, 21, 10, {1, 2, 3, 4, 5, 6, 10}, {2: '0.00', 3: '0.00', 4: '0%', 5: '0.00', 6: '#,##0', 7: '0.000', 8: '#,##0.00', 9: '#,##0.00', 10: '0'})
    ws['B3'] = '=IFERROR(INDEX(A6:A21,MATCH(MIN(H6:H21),H6:H21,0)),"")'; ws['B3'].font = Font(bold=True, color=TEAL)
    ws.conditional_formatting.add('A6:J21', FormulaRule(formula=['AND($H6<>"",$H6=MIN($H$6:$H$21))'], fill=PatternFill('solid', bgColor='B7E4C7')))
    ws.freeze_panes = 'B6'; return wb

FILES = {'supplier-scoring-matrix.xlsx': t_scoring, 'po-status-tracker.xlsx': t_po, 'vendor-contract-register.xlsx': t_contract, 'sourcing-strategy-planner.xlsx': t_sourcing, 'quote-cost-comparison.xlsx': t_cost}
if __name__ == '__main__':
    for fn, f in FILES.items():
        wb = f(); wb.save(f'{OUT}/{fn}'); print('built', fn)
