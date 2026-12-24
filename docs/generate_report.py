from html.parser import HTMLParser
from io import BytesIO
from pathlib import Path
import re
import markdown
from PIL import Image as PILImage
from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT, TA_CENTER
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import mm
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, PageBreak, Table, TableStyle, KeepTogether, Image
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfbase import pdfmetrics
from reportlab.lib.utils import ImageReader
from report_flows import ProcessDiagram

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / 'docs' / 'project-management-report.md'
OUTPUT = ROOT / 'docs' / 'project-management-report.pdf'
NAVY = colors.HexColor('#082f42')
TEAL = colors.HexColor('#126679')
GOLD = colors.HexColor('#f2b62c')
INK = colors.HexColor('#233a45')
MUTED = colors.HexColor('#627780')
PALE = colors.HexColor('#edf3f4')

styles = getSampleStyleSheet()
styles.add(ParagraphStyle(name='BodyCustom', parent=styles['BodyText'], fontName='Helvetica', fontSize=11, leading=16, textColor=INK, spaceAfter=7))
styles.add(ParagraphStyle(name='H1Custom', parent=styles['Heading1'], fontName='Helvetica-Bold', fontSize=17, leading=21, textColor=NAVY, spaceBefore=12, spaceAfter=7, keepWithNext=True))
styles.add(ParagraphStyle(name='H2Custom', parent=styles['Heading2'], fontName='Helvetica-Bold', fontSize=12, leading=15, textColor=TEAL, spaceBefore=9, spaceAfter=5, keepWithNext=True))
styles.add(ParagraphStyle(name='H3Custom', parent=styles['Heading3'], fontName='Helvetica-Bold', fontSize=9.5, leading=12, textColor=NAVY, spaceBefore=7, spaceAfter=3, keepWithNext=True))
styles.add(ParagraphStyle(name='QuoteCustom', parent=styles['BodyCustom'], fontName='Helvetica-Oblique', textColor=MUTED, leftIndent=10, borderColor=GOLD, borderWidth=0, borderPadding=3, spaceBefore=3, spaceAfter=8))
styles.add(ParagraphStyle(name='CellCustom', parent=styles['BodyCustom'], fontSize=10, leading=14, spaceAfter=0))
styles.add(ParagraphStyle(name='CellHeadCustom', parent=styles['CellCustom'], fontName='Helvetica-Bold', textColor=colors.white))
styles.add(ParagraphStyle(name='ListCustom', parent=styles['BodyCustom'], leftIndent=11, firstLineIndent=-8, spaceAfter=2))

class FlowParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.story=[]; self.kind=None; self.buf=[]; self.rows=[]; self.row=None; self.in_table=False; self.quote=False
    def handle_starttag(self, tag, attrs):
        attrs=dict(attrs)
        if tag=='div' and 'data-flow' in attrs:
            self.story.extend([Spacer(1,3*mm),ProcessDiagram(attrs['data-flow']),Spacer(1,3*mm)])
        elif tag=='div' and 'data-page-break' in attrs:
            self.story.append(PageBreak())
        elif tag=='img':
            src=attrs.get('src','')
            base=(ROOT/'docs'/'screenshots').resolve()
            path=(ROOT/'docs'/src).resolve()
            if base in path.parents and path.is_file():
                crop_height={
                    'home-full.png': 900, 'directory-full.png': 1000,
                    'request-full.png': 1050, 'research-full.png': 1050,
                    'overview-full.png': 900, 'report-folder-full.png': 820
                }
                with PILImage.open(path) as original:
                    width,height=original.size
                    height=min(height,crop_height.get(path.name,height))
                    cropped=original.crop((0,0,width,height)).convert('RGB')
                    buffer=BytesIO()
                    cropped.save(buffer,format='PNG')
                buffer.seek(0)
                scale=min(170*mm/width,100*mm/height)
                screenshot=Image(buffer,width=width*scale,height=height*scale,hAlign='CENTER')
                caption=Paragraph(attrs.get('alt','Website screenshot'),ParagraphStyle('FigureCaption',parent=styles['BodyCustom'],fontName='Helvetica-Oblique',fontSize=7.5,textColor=MUTED,alignment=TA_CENTER,spaceBefore=3,spaceAfter=5))
                self.story.append(KeepTogether([Spacer(1,3*mm),screenshot,caption,Spacer(1,3*mm)]))
        elif tag in ('h1','h2','h3','p','li','blockquote','td','th'):
            if tag=='blockquote': self.quote=True
            if tag in ('td','th'):
                if self.row is None: self.row=[]
                self.kind=tag; self.buf=[]
            else:
                self.kind=tag; self.buf=[]
        elif tag=='table': self.in_table=True; self.rows=[]
        elif tag=='tr': self.row=[]
        elif tag=='br': self.buf.append('<br/>')
        elif tag in ('strong','b'): self.buf.append('<b>')
        elif tag in ('em','i'): self.buf.append('<i>')
        elif tag=='code': self.buf.append('<font name="Courier">')
        elif tag=='a':
            href=attrs.get('href','#').replace('&','&amp;')
            self.buf.append(f'<link href="{href}" color="#126679"><u>')
    def handle_endtag(self, tag):
        if tag in ('strong','b'): self.buf.append('</b>')
        elif tag in ('em','i'): self.buf.append('</i>')
        elif tag=='code': self.buf.append('</font>')
        elif tag=='a': self.buf.append('</u></link>')
        elif tag in ('td','th') and self.kind in ('td','th'):
            sty=styles['CellHeadCustom'] if tag=='th' else styles['CellCustom']
            self.row.append(Paragraph(''.join(self.buf).strip(),sty)); self.kind=None; self.buf=[]
        elif tag=='tr' and self.row is not None:
            self.rows.append(self.row); self.row=None
        elif tag=='table':
            if self.rows:
                columns=len(self.rows[0])
                width_map={
                    2:[43,127],
                    3:[22,88,60],
                    4:[24,39,49,58],
                    5:[50,27,27,35,31],
                    6:[10,46,25,27,20,42],
                    7:[16,31,20,17,20,34,32]
                }
                headings=[cell.getPlainText().strip().lower() for cell in self.rows[0]]
                if headings[0]=='stakeholder': width_map[4]=[36,49,25,60]
                elif headings[0]=='closure item': width_map[3]=[36,77,57]
                elif headings[0]=='review item': width_map[3]=[40,70,60]
                elif headings[0]=='audience': width_map[5]=[29,48,41,27,25]
                elif headings[0]=='evidence id': width_map[4]=[20,50,45,55]
                elif headings[0]=='id' and 'acceptance criterion' in headings: width_map[3]=[16,90,64]
                elif headings[0]=='id' and 'requirement' in headings: width_map[3]=[15,130,25]
                elif headings[0]=='id' and 'type' in headings: width_map[4]=[15,33,59,63]
                elif headings[0]=='risk / quality issue': width_map[5]=[59,18,18,17,58]
                elif headings[0]=='work package': width_map[5]=[56,28,26,33,27]
                elif headings[0]=='date/time': width_map[7]=[21,20,23,22,21,32,31]
                widths=[value*mm for value in width_map[columns]] if columns in width_map else None
                tbl=Table(self.rows,colWidths=widths,repeatRows=1,hAlign='LEFT')
                tbl.setStyle(TableStyle([
                    ('BACKGROUND',(0,0),(-1,0),NAVY),('TEXTCOLOR',(0,0),(-1,0),colors.white),
                    ('BACKGROUND',(0,1),(-1,-1),colors.white),('ROWBACKGROUNDS',(0,1),(-1,-1),[colors.white,PALE]),
                    ('GRID',(0,0),(-1,-1),0.35,colors.HexColor('#d7e1e3')),('VALIGN',(0,0),(-1,-1),'TOP'),
                    ('LEFTPADDING',(0,0),(-1,-1),5),('RIGHTPADDING',(0,0),(-1,-1),5),('TOPPADDING',(0,0),(-1,-1),6),('BOTTOMPADDING',(0,0),(-1,-1),6)]))
                self.story.extend([Spacer(1,3),tbl,Spacer(1,7)])
            self.in_table=False
        elif tag in ('h1','h2','h3','p','li','blockquote') and self.kind==tag:
            raw=''.join(self.buf).strip()
            if raw:
                if tag=='h1': sty=styles['H1Custom']
                elif tag=='h2': sty=styles['H2Custom']
                elif tag=='h3': sty=styles['H3Custom']
                elif tag=='li': sty=styles['ListCustom']; raw='- '+raw
                elif tag=='blockquote': sty=styles['QuoteCustom']
                elif re.fullmatch(r'<b>[^<]+</b>',raw): sty=styles['H3Custom']
                else: sty=styles['BodyCustom']
                self.story.append(Paragraph(raw,sty))
            if tag=='blockquote': self.quote=False
            self.kind=None; self.buf=[]
    def handle_data(self,data):
        if self.kind:
            txt=data.replace('&','&amp;').replace('<','&lt;').replace('>','&gt;')
            self.buf.append(txt)

def draw_chrome(canvas, doc):
    canvas.saveState(); w,h=A4
    if doc.page==1:
        canvas.setFillColor(NAVY); canvas.rect(0,h-7*mm,w,7*mm,fill=1,stroke=0)
    else:
        canvas.setStrokeColor(colors.HexColor('#d9e3e5')); canvas.setLineWidth(.5)
        canvas.line(20*mm,h-15*mm,w-20*mm,h-15*mm)
        canvas.setFont('Helvetica-Bold',7); canvas.setFillColor(NAVY); canvas.drawString(20*mm,h-12*mm,'CAMPUS CARE DESK')
        canvas.setFont('Helvetica',7); canvas.setFillColor(MUTED); canvas.drawRightString(w-20*mm,h-12*mm,'PROJECT MANAGEMENT REPORT')
        canvas.line(20*mm,15*mm,w-20*mm,15*mm)
        canvas.setFont('Helvetica',7); canvas.setFillColor(MUTED); canvas.drawString(20*mm,10*mm,'COMSATS UNIVERSITY ISLAMABAD · SAHIWAL CAMPUS')
        canvas.drawRightString(w-20*mm,10*mm,str(doc.page))
    canvas.restoreState()

source=SOURCE.read_text(encoding='utf-8-sig')
html=markdown.markdown(source,extensions=['tables','sane_lists'])
parser=FlowParser(); parser.feed(html)
body=parser.story
# Use the formal project title from the source rather than repeat it as a body heading.
for i,item in enumerate(body):
    if isinstance(item,Paragraph) and item.getPlainText().strip()=='Campus Care Desk':
        body.pop(i); break
story=[]
cover_kicker=ParagraphStyle('CoverKicker',fontName='Helvetica-Bold',fontSize=8.5,leading=12,textColor=TEAL,spaceAfter=9)
cover_title=ParagraphStyle('CoverTitle',fontName='Helvetica-Bold',fontSize=28,leading=32,textColor=NAVY,spaceAfter=8)
cover_sub=ParagraphStyle('CoverSub',fontName='Helvetica',fontSize=13,leading=18,textColor=TEAL)
cover_label=ParagraphStyle('CoverLabel',fontName='Helvetica-Bold',fontSize=7.5,leading=10,textColor=MUTED)
cover_value=ParagraphStyle('CoverValue',fontName='Helvetica',fontSize=9,leading=12,textColor=INK)
story.extend([Spacer(1,22*mm),Paragraph('COMSATS UNIVERSITY ISLAMABAD&nbsp;&nbsp; / &nbsp;&nbsp;SAHIWAL CAMPUS',cover_kicker),Paragraph('PROJECT MANAGEMENT<br/>REPORT',cover_title),Paragraph('Campus Complaint and Maintenance Management System',cover_sub),Spacer(1,7*mm)])
accent=Table([['']],colWidths=[170*mm],rowHeights=[1.4*mm]); accent.setStyle(TableStyle([('BACKGROUND',(0,0),(-1,-1),GOLD)])); story.extend([accent,Spacer(1,12*mm)])
details=[('PREPARED BY','Saira Raza'),('REGISTRATION NO.','FA23-BSE-043'),('SECTION','A'),('COURSE','Software Project Management (CSE-494)'),('REPORT','Project Management Plan and Closure Report'),('CAMPUS','COMSATS University Islamabad, Sahiwal Campus'),('PROJECT BASELINE','Three-day exercise stated in the question paper'),('VERSION / DATE','1.0 · 18 December 2026')]
rows=[[Paragraph(label,cover_label),Paragraph(value,cover_value)] for label,value in details]
cover=Table(rows,colWidths=[47*mm,123*mm],rowHeights=[9*mm]*len(rows),hAlign='LEFT')
cover.setStyle(TableStyle([('BACKGROUND',(0,0),(-1,-1),PALE),('ROWBACKGROUNDS',(0,0),(-1,-1),[PALE,colors.white]),('LINEBELOW',(0,0),(-1,-1),.35,colors.HexColor('#d7e1e3')),('BOX',(0,0),(-1,-1),.6,colors.HexColor('#d7e1e3')),('LINEBEFORE',(0,0),(0,-1),3,GOLD),('VALIGN',(0,0),(-1,-1),'MIDDLE'),('LEFTPADDING',(0,0),(-1,-1),10),('RIGHTPADDING',(0,0),(-1,-1),8)]))
story.extend([cover,Spacer(1,9*mm),Paragraph('THREE MODULES&nbsp;&nbsp; · &nbsp;&nbsp;TWO ROLES&nbsp;&nbsp; · &nbsp;&nbsp;ONE LOCAL DATABASE&nbsp;&nbsp; · &nbsp;&nbsp;TWO TABLES',ParagraphStyle('CoverMeta',fontName='Helvetica-Bold',fontSize=7.5,textColor=TEAL)),PageBreak()])
story.extend(body)
doc=SimpleDocTemplate(str(OUTPUT),pagesize=A4,rightMargin=20*mm,leftMargin=20*mm,topMargin=23*mm,bottomMargin=21*mm,title='Campus Care Desk — Project Management Plan and Closure Report',author='Saira Raza · FA23-BSE-043',subject='Software Project Management (CSE-494)')
doc.build(story,onFirstPage=draw_chrome,onLaterPages=draw_chrome)
print(f'Created {OUTPUT} ({OUTPUT.stat().st_size:,} bytes)')

