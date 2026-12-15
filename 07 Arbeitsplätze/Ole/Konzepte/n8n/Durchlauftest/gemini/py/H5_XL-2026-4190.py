import openpyxl
from openpyxl.styles import Border, Font, PatternFill, Side

wb = openpyxl.Workbook()
ws = wb.active
ws.title = "Analysenergebnisse"

header_fill = PatternFill(
    start_color="2E5B44", end_color="2E5B44", fill_type="solid"
)
font_white = Font(name="Arial", size=10, bold=True, color="FFFFFF")
font_bold = Font(name="Arial", size=10, bold=True)
font_reg = Font(name="Arial", size=10)
thin = Side(border_style="thin", color="BFBFBF")
border = Border(left=thin, right=thin, top=thin, bottom=thin)

ws["A1"] = "Elbe-Spree Labordienste GmbH"
ws["A1"].font = Font(name="Arial", size=12, bold=True, color="2E5B44")
ws["A2"] = "Prüfbericht: XL-2026-4190"
ws["B2"] = "Projekt-ID: 2026-0504"
ws["C2"] = "Laborauftrag: ES-26-772"
for c in ["A2", "B2", "C2"]:
  ws[c].font = font_bold

headers = [
    "Probenbezeichnung",
    "Parameter",
    "Methode",
    "Ergebnis",
    "Einheit",
    "Bezugsbasis",
]
ws.append([])
ws.append(headers)  # Zeile 4

for col in range(1, 7):
  cell = ws.cell(row=4, column=col)
  cell.fill = header_fill
  cell.font = font_white
  cell.border = border

data = [
    ["S-10", "PAK (Summe 16 nach EPA)", "DIN ISO 18287", 18.4, "mg/kg", "TM"],
    [
        "S-10",
        "PCB (Summe 6 Kongenere)",
        "DIN EN 15308",
        450.0,
        "µg/kg",
        "TM",
    ],  # Abweichung: µg/kg statt mg/kg
    ["S-10", "Blei (Pb)", "DIN EN ISO 11885", 132.0, "mg/kg", "TM"],
    [
        "S-11",
        "MKW (C10-C40)",
        "DIN EN 14039",
        890.0,
        "mg/kg",
        "OS",
    ],  # Abweichung: OS statt TM
    ["S-11", "Zink (Zn)", "DIN EN ISO 11885", 510.0, "mg/kg", "TM"],
]

for r_idx, row in enumerate(data, start=5):
  for c_idx, val in enumerate(row, start=1):
    cell = ws.cell(row=r_idx, column=c_idx, value=val)
    cell.font = font_reg
    cell.border = border
    if c_idx == 4:
      cell.number_format = "0.0"

for col in ws.columns:
  col_letter = openpyxl.utils.get_column_letter(col[0].column)
  ws.column_dimensions[col_letter].width = 24

wb.save("H5_XL-2026-4190.xlsx")
print("H5_XL-2026-4190.xlsx erfolgreich erzeugt.")