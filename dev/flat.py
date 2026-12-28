# usage: python3 flat.py BOOK/VOL/PAGE ... [-n CHARS] -> raw page text, harakat stripped, one paragraph per page (for reading, never for quoting)
import re, sys, subprocess, pathlib
H = re.compile('[ً-ْٰـ]'); a = sys.argv[1:]; n = 99999
if '-n' in a: i = a.index('-n'); n = int(a[i + 1]); a = a[:i] + a[i + 2:]
for u in a:
    t = subprocess.run(['python3', str(pathlib.Path(__file__).with_name('raw.py')), u], capture_output=True, text=True).stdout
    t = H.sub('', re.sub(r'\s+', ' ', t)).replace('id="book-page-content" onclick="hideMenue()">', '')
    print(t[:n], '\n')
