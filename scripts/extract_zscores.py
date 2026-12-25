import json
import os
import re
import pdfplumber

YEARS = ["2022", "2023", "2024", "2025"]

VALID_DISTRICTS = {
    "COLOMBO", "GAMPAHA", "KALUTARA", "MATALE", "KANDY",
    "NUWARA ELIYA", "GALLE", "MATARA", "HAMBANTOTA", "JAFFNA",
    "KILINOCHCHI", "MANNAR", "MULLAITIVU", "VAVUNIYA", "TRINCOMALEE",
    "BATTICALOA", "AMPARA", "PUTTALAM", "KURUNEGALA", "ANURADHAPURA",
    "POLONNARUWA", "BADULLA", "MONARAGALA", "KEGALLE", "RATNAPURA"
}


def read_rotated_header(page, bbox):
    """Reconstructs 90-degree counterclockwise vertical text inside a header cell."""
    if not bbox:
        return ""
    crop = page.crop(bbox)
    chars = crop.chars
    if not chars:
        return ""

    # Group rotated characters into vertical lines by x0 (left to right)
    chars_sorted = sorted(chars, key=lambda c: c["x0"])
    lines = []
    for c in chars_sorted:
        if not lines or abs(c["x0"] - lines[-1]["x0"]) > 4.5:
            lines.append({"x0": c["x0"], "chars": [c]})
        else:
            lines[-1]["chars"].append(c)

    reconstructed_lines = []
    for line in lines:
        # Sort each vertical line from bottom to top (descending 'top')
        line_chars = sorted(line["chars"], key=lambda c: -c["top"])
        text = ""
        prev = None
        for c in line_chars:
            ch = c["text"]
            if prev is not None:
                # Gap moving upward: prev['top'] - c['bottom']
                gap = prev["top"] - c["bottom"]
                if gap > 2.2 and not text.endswith(" ") and ch != " ":
                    text += " "
            text += ch
            prev = c
        cleaned = re.sub(r"\s+", " ", text).strip()
        if cleaned:
            reconstructed_lines.append(cleaned)

    return re.sub(r"\s+", " ", " ".join(reconstructed_lines)).strip()


def split_course_and_uni(header_text):
    """Splits 'MEDICINE (University of Colombo)' into courseName and university."""
    # Match the last parenthesized group as university (handles courses like 'ENGINEERING (EM) (University of Moratuwa)')
    match = re.match(r"^(.*?)\s*\(([^()]+)\)\s*$", header_text)
    if match:
        course = match.group(1).strip()
        uni = match.group(2).strip()
        return course, uni
    return header_text.strip(), "Unknown"


def normalize_key(course, uni):
    """Creates a stable matching key across all 5 years."""
    raw = f"{course}||{uni}".upper()
    return re.sub(r"[^A-Z0-9|]", "", raw)


def parse_zscore(val):
    if not val:
        return None
    v = str(val).strip().upper()
    if v in ("NQC", "N/A", "-", ""):
        return "NQC" if v == "NQC" else None
    try:
        return round(float(v), 4)
    except ValueError:
        return None


def main():
    merged = {}

    for year in YEARS:
        pdf_path = f"raw-pdfs/{year}_zscore.pdf"
        if not os.path.exists(pdf_path):
            print(f"[SKIP] {pdf_path} not found.")
            continue

        year_courses = 0
        with pdfplumber.open(pdf_path) as pdf:
            for page in pdf.pages:
                found_tables = page.find_tables()
                if not found_tables:
                    continue

                table = found_tables[0]
                rows = table.extract()
                if not rows or len(rows) < 2:
                    continue

                # Extract rotated headers using exact cell bounding boxes from row 0
                header_cells = table.rows[0].cells
                headers = [read_rotated_header(page, cell) for cell in header_cells]

                # Map each column index (skipping col 0 which is DISTRICT)
                col_meta = {}
                for col_idx in range(1, len(headers)):
                    h_text = headers[col_idx]
                    if not h_text:
                        continue
                    course, uni = split_course_and_uni(h_text)
                    key = normalize_key(course, uni)
                    col_meta[col_idx] = (key, course, uni)
                    if key not in merged:
                        merged[key] = {
                            "courseName": course,
                            "university": uni,
                            "cutoffs": {}
                        }
                    if year not in merged[key]["cutoffs"]:
                        merged[key]["cutoffs"][year] = {}
                    year_courses += 1

                # Extract district rows
                for row in rows[1:]:
                    if not row or not row[0]:
                        continue
                    district = re.sub(r"\s+", " ", row[0].strip().upper())
                    if district not in VALID_DISTRICTS:
                        continue
                    for col_idx, (key, _, _) in col_meta.items():
                        if col_idx < len(row):
                            val = parse_zscore(row[col_idx])
                            merged[key]["cutoffs"][year][district] = val

        print(f"[{year}] Parsed {year_courses} course columns.")

    output_list = list(merged.values())
    os.makedirs("src/data", exist_ok=True)
    out_path = "src/data/zScoreCutoffs.json"
    with open(out_path, "w", encoding="utf-8") as f:
        json.dump(output_list, f, indent=2, ensure_ascii=False)

    print(f"\nSaved {len(output_list)} unique course-university records to {out_path}")
    print("\n--- SAMPLE FIRST 5 RECORDS ---")
    for item in output_list[:5]:
        yrs = list(item["cutoffs"].keys())
        colombo_2025 = item["cutoffs"].get("2025", {}).get("COLOMBO", "N/A")
        print(f"• {item['courseName']} | {item['university']} | Years: {yrs} | 2025 Colombo: {colombo_2025}")


if __name__ == "__main__":
    main()
