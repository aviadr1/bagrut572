"""Opens every paper and checks that question n really starts on the page we link to.
Run: node -e "import('./src/data/exam-questions.ts').then(m=>console.log(JSON.stringify(m.REAL_QUESTIONS)))" > q.json   (or exam-questions-other.ts and OTHER_QUESTIONS)
     uv run --with pymupdf python -I scripts/verify/exam-questions.py q.json <empty folder for the downloads>"""
import json, pathlib, re, sys, urllib.request
import pymupdf

questions = json.load(open(sys.argv[1], encoding='utf-8')); folder = pathlib.Path(sys.argv[2]); bad = []
for q in questions:
    url = q['paper'].split('#')[0]; f = folder / re.sub(r'\W+', '_', url)
    if not f.exists():
        f.write_bytes(urllib.request.urlopen(url, timeout=60).read())
    page = pymupdf.open(f)[q['page'] - 1]; width = page.rect.width
    # The question number stands alone at the right margin.
    marks = [w[4] for w in page.get_text('words') if w[0] > width * .82 and re.fullmatch(r'\.?[1-5]\.?', w[4])]
    text = page.get_text()
    if not any(str(q['n']) in m for m in marks) or not re.search(r'35' + q['exam'], text):
        bad.append((q['id'], marks))
print(len(questions), 'questions,', len(bad), 'to look at'); print(*bad, sep='\n')
