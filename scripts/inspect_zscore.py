import pdfplumber

pdf_path = "raw-pdfs/2025_zscore.pdf"

with pdfplumber.open(pdf_path) as pdf:
    print(f"Total pages: {len(pdf.pages)}\n")
    # Inspect page 1 and page 2 (sometimes page 1 is a cover/notes page)
    for page_num in [0, 1]:
        if page_num < len(pdf.pages):
            print(f"--- PAGE {page_num + 1} ---")
            tables = pdf.pages[page_num].extract_tables()
            print(f"Tables found: {len(tables)}")
            if tables:
                for row in tables[0][:6]:  # Print first 6 rows of the first table
                    print(row)
            else:
                print(pdf.pages[page_num].extract_text()[:500])
            print("\n")
