import openpyxl
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side

wb = openpyxl.Workbook()

# Styling
header_fill = PatternFill(
    start_color="1F4E78", end_color="1F4E78", fill_type="solid"
)
sub_fill = PatternFill(
    start_color="D9E1F2", end_color="D9E1F2", fill_type="solid"
)
font_white = Font(name="Calibri", size=11, bold=True, color="FFFFFF")
font_bold = Font(name="Calibri", size=10, bold=True)
font_reg = Font(name="Calibri", size=10)
thin_side = Side(border_style="thin", color="808080")
border_all = Border(
    left=thin_side, right=thin_side, top=thin_side, bottom=thin_side
)

# --- Blatt 1: Feststoff ---
ws1 = wb.active
ws1.title = "Feststoff"

# Verbundene Kopfzellen
ws1.merge_cells("A1:F1")
ws1["A1"] = "Rhein-Ruhr Umweltlabor AG - Analysenergebnisse Feststoff"
ws1["A1"].font = Font(name="Calibri", size=13, bold=True, color="1F4E78")

ws1.merge_cells("A2:B2")
ws1["A2"] = "Berichtsnummer: XL-2026-3015"
ws1["A2"].font = font_bold

ws1.merge_cells("C2:D2")
ws1["C2"] = "Projekt-Nr. AG: 2026-0503"
ws1["C2"].font = font_bold

ws1.merge_cells("E2:F2")
ws1["E2"] = "Datum: 25.05.2026"
ws1["E2"].font = font_reg

headers_ws1 = [
    "Proben-ID",
    "Labor-Nr.",
    "Parameter",
    "Verfahren",
    "Messwert",
    "Einheit",
]
ws1.append([])  # Zeile 3 leer
ws1.append(headers_ws1)  # Zeile 4

for col_idx in range(1, 7):
  cell = ws1.cell(row=4, column=col_idx)
  cell.fill = header_fill
  cell.font = font_white
  cell.border = border_all
  cell.alignment = Alignment(horizontal="center", vertical="center")

# Datenblöcke: Probenbezeichnung nur in erster Zeile eines Blocks
rows_ws1 = [
    ["P-101", "RR-8801", "PAK (16 EPA)", "DIN ISO 18287", 22.5, "mg/kg TM"],
    [None, None, "MKW (C10-C40)", "DIN EN 14039", 640.0, "mg/kg TM"],
    [None, None, "Arsen (As)", "DIN EN ISO 11885", 14.2, "mg/kg TM"],
    [None, None, "Nickel (Ni)", "DIN EN ISO 11885", 38.0, "mg/kg TM"],
    ["P-102", "RR-8802", "Quecksilber (Hg)", "DIN EN ISO 12846", 0.45, "mg/kg TM"],
    [None, None, "Blei (Pb)", "DIN EN ISO 11885", 210.0, "mg/kg TM"],
]

for r_idx, r_data in enumerate(rows_ws1, start=5):
  for c_idx, val in enumerate(r_data, start=1):
    cell = ws1.cell(row=r_idx, column=c_idx, value=val)
    cell.font = font_bold if c_idx == 1 and val is not None else font_reg
    cell.border = border_all
    if c_idx == 5:
      cell.number_format = "#,##0.00"

# --- Blatt 2: Asbest ---
ws2 = wb.create_sheet(title="Asbest")
ws2.merge_cells("A1:E1")
ws2["A1"] = "Rhein-Ruhr Umweltlabor AG - Faseranalytik (REM/EDX)"
ws2["A1"].font = Font(name="Calibri", size=13, bold=True, color="1F4E78")

ws2.merge_cells("A2:C2")
ws2["A2"] = "Berichtsnummer: XL-2026-3015 | Projekt: 2026-0503"
ws2["A2"].font = font_bold

ws2.append([])  # Zeile 3 leer
headers_ws2 = ["Proben-ID", "Material", "Parameter", "Methode", "Befund"]
ws2.append(headers_ws2)  # Zeile 4

for col_idx in range(1, 6):
  cell = ws2.cell(row=4, column=col_idx)
  cell.fill = header_fill
  cell.font = font_white
  cell.border = border_all

ws2.append([
    "P-103",
    "Dachwellplatte, Faserzement",
    "Asbest",
    "VDI 3866 Blatt 5",
    "nachgewiesen (Chrysotil)",
])
for col_idx in range(1, 6):
  cell = ws2.cell(row=5, column=col_idx)
  cell.font = font_bold if col_idx == 1 else font_reg
  cell.border = border_all

# Spaltenbreiten anpassen
for ws in [ws1, ws2]:
  for col in ws.columns:
    max_len = 0
    col_letter = openpyxl.utils.get_column_letter(col[0].column)
    for cell in col:
      if cell.row >= 4 and cell.value:
        max_len = max(max_len, len(str(cell.value)))
    ws.column_dimensions[col_letter].width = max_len + 5

wb.save("H4_XL-2026-3015.xlsx")
print("H4_XL-2026-3015.xlsx erfolgreich erzeugt.")