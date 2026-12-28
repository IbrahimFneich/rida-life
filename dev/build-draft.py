# python3 dev/build-draft.py -> proto/preview/rida-life-draft.html (fragment; the publish skeleton wraps it) + dev-index.html (local doctype wrapper)
# CSS is Kazim Life's draft CSS re-keyed to the saffron of «طلوع الشمس»; body = _body.html; script = _script.js
import pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent; D = ROOT / 'proto' / 'preview'
src = (pathlib.Path.home() / 'Desktop/projects/kazim-life/proto/preview/kazim-life-draft.html').read_text(encoding='utf-8').split('\n')
css = '\n'.join(src[5:226]); assert css.startswith('<style>') and css.rstrip().endswith('</style>')
i = css.find('/* Layout'); j = css.find('*/', i) + 2
css = css[:i] + """/* Layout: one RTL scroll film in the grammar of the eight sister sites: night bands carry pinned canvas scenes,
   vellum bands carry the reading. Re-keyed for al-Rida (ع): a warm brown night and the saffron of the sunrise in
   «فلمّا طلعت الشمس» (the Eid prayer, al-Kafi 1:489), gold for verses and the disc; "matched" chips take the
   turquoise of his cloak (holy.js 'rida') so they stay apart from the amber of the weak-chain chips.
   Single committed dark look, like its sisters. */""" + css[j:]
R = [('--night: #0a0b08', '--night: #0c0906'), ('--night2: #0f110c', '--night2: #120d09'), ('--night3: #161a12', '--night3: #1b140d'),
     ('--acc: #6e7a34', '--acc: #b9651f'), ('--acc-hi: #c3cf8c', '--acc-hi: #f0b983'), ('--acc-deep: #1a1f10', '--acc-deep: #24150a'), ('--cloak: #555c34', '--cloak: #2d6f86'),
     ('--paper: #ece4cf', '--paper: #efe5d0'), ('--on-paper: #1b1c17', '--on-paper: #1d1a16'), ('--on-paper-dim: #575a4c', '--on-paper-dim: #5e554a'),
     ('--paper-line: rgba(110, 122, 52, .34)', '--paper-line: rgba(185, 101, 31, .34)'), ('--paper-acc: #4f5a22', '--paper-acc: #8a4a14'),
     ('rgba(195, 207, 140,', 'rgba(240, 185, 131,'), ('rgba(110, 122, 52,', 'rgba(185, 101, 31,'), ('rgba(10, 11, 8,', 'rgba(12, 9, 6,'), ('#1c2113', '#22160c')]
for a, b in R:
    assert a in css, a
    css = css.replace(a, b)
css = css.replace('</style>', '.src.ok em { color: #8fcfdc; }\n.paper .src.ok em { color: #1f6478; }\n</style>')
head = '\n'.join(src[:5]).replace('مسودة سيرة الكاظم (ع)', 'مسودة سيرة الرضا (ع)'); assert 'الرضا' in head
segs = sum(len([x for x in l.split(' || ')[1].split('…') if x.strip()]) for l in (ROOT / 'dev/sources_quotes.txt').read_text(encoding='utf-8').strip().split('\n') if ' || ' in l)
ar = lambda n: ''.join('٠١٢٣٤٥٦٧٨٩'[int(d)] for d in str(n))
body = (D / '_body.html').read_text(encoding='utf-8').replace('{{SEGS}}', ar(segs))
js = (D / '_script.js').read_text(encoding='utf-8')
frag = head + '\n' + css + '\n\n' + body + '\n<script src="holy.js"></script>\n<script>\n' + js + '</script>\n'
(D / 'rida-life-draft.html').write_text(frag, encoding='utf-8')
(D / 'dev-index.html').write_text('<!DOCTYPE html>\n<html lang="ar" dir="rtl">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n</head>\n<body>\n' + frag + '\n</body>\n</html>\n', encoding='utf-8')
print('draft', len(frag), 'bytes;', segs, 'segments')
