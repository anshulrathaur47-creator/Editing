# Anton glyph outlines -> three.js typeface JSON for extruded 3D text
import json
from fontTools.ttLib import TTFont
from fontTools.pens.recordingPen import DecomposingRecordingPen
from fontTools.pens.basePen import decomposeQuadraticSegment
f=TTFont('src/assets/title.woff2'); gs=f.getGlyphSet(); cm=f.getBestCmap(); out={}
for ch in "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789,.+-?!x":
    if ord(ch) not in cm: continue
    n=cm[ord(ch)]; p=DecomposingRecordingPen(gs); gs[n].draw(p); o=[]
    for op,a in p.value:
        if op=='moveTo': o+=['m',*a[0]]; st=a[0]
        elif op=='lineTo': o+=['l',*a[0]]
        elif op=='qCurveTo':
            for c,e in decomposeQuadraticSegment(a): o+=['q',*e,*c]
        elif op=='curveTo': o+=['b',*a[2],*a[0],*a[1]]
        elif op=='closePath': o+=['l',*st]
    out[ch]={'ha':gs[n].width,'o':' '.join(str(round(v)) if not isinstance(v,str) else v for v in o)}
u=f['head'].unitsPerEm; h=f['hhea']
json.dump({'glyphs':out,'familyName':'Anton','ascender':h.ascent,'descender':h.descent,'underlinePosition':-100,'underlineThickness':50,'boundingBox':{'yMin':-200,'xMin':0,'yMax':u,'xMax':u},'resolution':u,'original_font_information':{}},open('src/assets/anton3d.json','w'))
print(len(out),u)
