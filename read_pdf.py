import sys
try:
    from PyPDF2 import PdfReader
    reader = PdfReader(sys.argv[1])
    text = ""
    for page in reader.pages:
        text += page.extract_text() + "\n"
    with open("pdf_content.txt", "w", encoding="utf-8") as f:
        f.write(text)
    print("done py")
except Exception as e:
    print("PyPDF2 missing or error:", e)
