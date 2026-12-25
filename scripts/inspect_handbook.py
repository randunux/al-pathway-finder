import re
import pdfplumber

pdf_path = "raw-pdfs/2025_handbook.pdf"

with pdfplumber.open(pdf_path) as pdf:
    print(f"Total handbook pages: {len(pdf.pages)}\n")
    unicode_pages = []
    aptitude_pages = []

    for i, page in enumerate(pdf.pages):
        text = page.extract_text() or ""
        # Find pages containing Uni-Codes like 001A, 001B, 008G
        codes = re.findall(r"\b0\d{2}[A-Z]\b", text)
        if len(codes) >= 10:
            unicode_pages.append((i + 1, len(codes), codes[:4]))
        if "aptitude test" in text.lower() and ("uni-code" in text.lower() or "course" in text.lower()):
            if len(aptitude_pages) < 10:
                aptitude_pages.append(i + 1)

    print("Pages with Uni-Code tables (page, count, sample):", unicode_pages[:15])
    print("Pages mentioning Aptitude Tests:", aptitude_pages)
