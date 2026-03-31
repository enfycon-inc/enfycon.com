import sys
import subprocess

try:
    from pypdf import PdfReader
except ImportError:
    subprocess.check_call([sys.executable, '-m', 'pip', 'install', 'pypdf'])
    from pypdf import PdfReader

reader = PdfReader("C:/Users/hp/Downloads/gccenfycon-compressed.pdf")
print("Total pages:", len(reader.pages))
for i in range(7, len(reader.pages)):
    print(f"--- Page {i+1} ---")
    print(reader.pages[i].extract_text())
