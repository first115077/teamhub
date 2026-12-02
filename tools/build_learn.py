"""Build the language app XD Learn into learn/ from the shared code.

The office app (this folder) and XD Learn share one index.html. This script copies it into learn/
with APP_MODE='learn', its own name, icon, manifest and service-worker cache, plus copies of the data files.
Run it after changing index.html or any data file:  python3 tools/build_learn.py
"""
import json, os, re, shutil

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'learn')
DATA = ['leisure.js', 'exams.js', 'riddles.js', 'chinese.js', 'party.js', 'dummy.js', 'wordle.js', 'hsk.js',
        'logo-gamer.svg', 'config.js', 'install.html']

os.makedirs(OUT, exist_ok=True)
html = open(os.path.join(ROOT, 'index.html'), encoding='utf8').read()
html = html.replace('<title>Team XD</title>', '<title>XD Learn · เรียนอังกฤษ-จีน</title>', 1)
html = html.replace('aria-label="กำลังโหลด Team XD"', 'aria-label="กำลังโหลด XD Learn"', 1)
html = html.replace('<script src="config.js"></script>', '<script>window.APP_MODE=\'learn\';</script>\n<script src="config.js"></script>', 1)
assert "window.APP_MODE='learn'" in html, 'config.js script tag not found'
open(os.path.join(OUT, 'index.html'), 'w', encoding='utf8').write(html)

for f in DATA:
    shutil.copyfile(os.path.join(ROOT, f), os.path.join(OUT, f))

sw = open(os.path.join(ROOT, 'sw.js'), encoding='utf8').read()
sw = re.sub(r"const CACHE = 'teamhub-(v\d+)';", r"const CACHE = 'xdlearn-\1';", sw, count=1)
assert "xdlearn-" in sw
open(os.path.join(OUT, 'sw.js'), 'w', encoding='utf8').write(sw)

manifest = {
    "name": "XD Learn · เรียนอังกฤษ-จีน",
    "short_name": "XD Learn",
    "description": "เรียนภาษาอังกฤษและจีน: แฟลชการ์ด HSK 1–6 Wordle ข้อสอบ TOEIC/IELTS นิทาน และเกม",
    "start_url": "./index.html", "scope": "./", "display": "standalone", "orientation": "portrait",
    "background_color": "#07060f", "theme_color": "#07060f", "lang": "th",
    "icons": [{"src": "icon-192.png", "sizes": "192x192", "type": "image/png", "purpose": "any maskable"},
              {"src": "icon-512.png", "sizes": "512x512", "type": "image/png", "purpose": "any maskable"}]
}
json.dump(manifest, open(os.path.join(OUT, 'manifest.json'), 'w', encoding='utf8'), ensure_ascii=False, indent=2)
print('built learn/:', sorted(os.listdir(OUT)))
