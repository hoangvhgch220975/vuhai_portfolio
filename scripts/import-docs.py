"""Run with python-docx to import the six original assignments."""
from pathlib import Path
from docx import Document
from docx.table import Table
from docx.oxml.ns import qn
from collections import Counter
import json

root = Path(__file__).resolve().parents[1]
out = root / "public" / "assignments"
out.mkdir(exist_ok=True)
projects = []
slugs = ["tep-tin","tra-cuu","prompt","hop-tac","sang-tao","liem-chinh"]
for i, slug in enumerate(slugs,1):
    source, = (root.parent/"docs").glob(f"bai*_{i}.4.docx")
    doc = Document(source)
    blocks = []
    counts = Counter()
    images = 0
    for item in doc.iter_inner_content():
        if isinstance(item,Table):
            blocks.append(dict(rows=[[c.text for c in r.cells] for r in item.rows]))
            continue
        num = item._p.xpath('./w:pPr/w:numPr/w:numId/@w:val')
        marker = ""
        if num and num[0] != "0":
            key = num[0]
            counts[key]+=1
            n = counts[key]
            if i in (1,5):
                marker="•"
            else:
                numbering=doc.part.numbering_part.element
                ref=numbering.xpath(f'./w:num[@w:numId="{key}"]/w:abstractNumId/@w:val')[0]
                level=numbering.xpath(f'./w:abstractNum[@w:abstractNumId="{ref}"]/w:lvl')[0]
                fmt=level.find(qn('w:numFmt')).get(qn('w:val'))
                value=chr(64+n) if fmt=="upperLetter" else ("i ii iii iv v vi vii viii ix x".split()[n-1] if fmt=="lowerRoman" else str(n))
                marker=level.find(qn('w:lvlText')).get(qn('w:val')).replace('%1',value)
        text=""
        def flush():
            if text:
                blocks.append(dict(text=text,marker=marker,heading=bool(text.strip() and len(text)<150 and (text.isupper() or item.style.name.startswith("Heading") or all(r.bold for r in item.runs if r.text.strip())))))
        for node in item._p.xpath('.//w:t|.//w:tab[parent::w:r]|.//w:br|.//w:cr|.//a:blip'):
            if node.tag==qn('a:blip'):
                flush()
                text=marker=""
                part=doc.part.related_parts[node.get(qn('r:embed'))]
                images+=1
                file=f"{i}-{images}"+Path(part.partname).suffix
                (out/file).write_bytes(part.blob)
                blocks.append(dict(file=file,label=f"Ảnh {images} · Bài {i:02}"))
            else:
                text+=node.text if node.tag==qn('w:t') else ('\t' if node.tag==qn('w:tab') else '\n')
        flush()
    assert images==len(doc.inline_shapes)
    assert len(doc.tables)==sum('rows' in b for b in blocks)
    lines=[p.text for p in doc.paragraphs if p.text.strip()]
    projects.append(dict(slug=slug,id=i,number=f"{i:02}",title=lines[1 if i in (2,4,6) else 0],blocks=blocks))
    print(i,len(blocks),images)
(root/'src/content/assignments.json').write_text(json.dumps(projects,ensure_ascii=False,indent=2),encoding='utf8')

