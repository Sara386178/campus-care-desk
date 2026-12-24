"""Editable process diagrams for the project management report."""
from reportlab.lib import colors
from reportlab.lib.units import mm
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import Flowable, Paragraph

FLOWS = {
    "1": ("Initiation and approval", ["Identify problem", "Draft charter", "Review constraints", "Record decision"]),
    "2": ("Student request journey", ["Find pathway", "Complete form", "Receive reference", "Track progress"]),
    "3": ("Schedule dependency chain", ["Confirm brief", "Prepare foundation", "Build staff flow", "Test and review", "Close"]),
    "4": ("Cost control cycle", ["Compare costs", "Review variance", "Decide response", "Update forecast"]),
    "5": ("Quality review loop", ["Prepare case", "Run check", "Record result", "Resolve and retest"]),
    "6": ("Risk response process", ["Identify risk", "Score exposure", "Assign response", "Monitor trigger"]),
    "7": ("Responsibility handover", ["Assign owner", "Complete work", "Review evidence", "Accept handover"]),
    "8": ("Communication cycle", ["Collect updates", "Summarize status", "Share with audience", "Log decisions"]),
    "9": ("Stakeholder engagement", ["Identify stakeholder", "Assess needs", "Choose approach", "Review feedback"]),
    "10": ("Resource decision", ["Identify need", "Check resources", "Review any gap", "Record decision"]),
    "11": ("Kanban work movement", ["Backlog", "Ready", "In progress", "Review", "Done"]),
    "12": ("Change and closure review", ["Log request", "Assess impact", "Record decision", "Verify handover"]),
}

BRANCHES = {
    "5": ("Run quality check", "Meets criteria?", "Record pass", "Log defect and retest", "Pass", "Fail"),
    "6": ("Assess exposure", "High priority?", "Assign response owner", "Monitor in register", "Yes", "No"),
    "12": ("Review evidence", "Accept delivery?", "Record handover", "Log open actions", "Yes", "No"),
}

class ProcessDiagram(Flowable):
    def __init__(self, key):
        super().__init__()
        self.title, self.nodes = FLOWS[key]
        self.branch = BRANCHES.get(key)
        self.width, self.height = 170*mm, (48 if self.branch else 34)*mm

    def draw_branch(self, c, navy, teal, pale, gold):
        start, decision, yes, no, yes_label, no_label = self.branch
        style = ParagraphStyle('BranchNode', fontName='Helvetica-Bold',
                               fontSize=8.5, leading=10.5, textColor=navy, alignment=1)
        def label(text, x, y, w, h):
            p = Paragraph(text, style)
            _, ph = p.wrap(w-4*mm, h)
            p.drawOn(c, x+2*mm, y+(h-ph)/2)
        def box(text, x, y, w, h):
            c.setFillColor(pale); c.setStrokeColor(teal)
            c.roundRect(x,y,w,h,2.5*mm,fill=1,stroke=1)
            label(text,x,y,w,h)
        def arrow(points):
            c.setStrokeColor(teal); c.setFillColor(teal)
            for a,b in zip(points,points[1:]):
                c.line(a[0],a[1],b[0],b[1])
            x,y=points[-1]
            path=c.beginPath(); path.moveTo(x,y)
            path.lineTo(x-2.2*mm,y+1.2*mm); path.lineTo(x-2.2*mm,y-1.2*mm)
            path.close(); c.drawPath(path,fill=1,stroke=0)
        box(start,0,14*mm,42*mm,15*mm)
        cx,cy=78*mm,21.5*mm
        path=c.beginPath(); path.moveTo(cx-20*mm,cy)
        path.lineTo(cx,cy+15*mm); path.lineTo(cx+20*mm,cy)
        path.lineTo(cx,cy-15*mm); path.close()
        c.setFillColor(colors.HexColor('#fff3d3')); c.setStrokeColor(teal)
        c.drawPath(path,fill=1,stroke=1)
        label(decision,cx-14*mm,cy-5*mm,28*mm,10*mm)
        box(yes,121*mm,25*mm,49*mm,13*mm)
        box(no,121*mm,4*mm,49*mm,13*mm)
        arrow([(42*mm,cy),(58*mm,cy)])
        arrow([(98*mm,cy),(109*mm,cy),(109*mm,31.5*mm),(121*mm,31.5*mm)])
        arrow([(98*mm,cy),(109*mm,cy),(109*mm,10.5*mm),(121*mm,10.5*mm)])
        c.setFont('Helvetica-Bold',7); c.setFillColor(teal)
        c.drawRightString(107*mm,33*mm,yes_label)
        c.drawRightString(107*mm,9*mm,no_label)
        c.setStrokeColor(gold); c.line(0,2*mm,self.width,2*mm)

    def draw(self):
        c = self.canv
        navy = colors.HexColor('#082f42')
        teal = colors.HexColor('#126679')
        pale = colors.HexColor('#edf3f4')
        gold = colors.HexColor('#f2b62c')
        c.setFillColor(teal)
        c.setFont('Helvetica-Bold', 8)
        c.drawString(0, self.height-9, self.title.upper())
        if self.branch:
            self.draw_branch(c, navy, teal, pale, gold)
            return
        n = len(self.nodes)
        gap = 6*mm
        bw = (self.width-(n-1)*gap)/n
        bh, y = 16*mm, 5*mm
        style = ParagraphStyle('DiagramNode', fontName='Helvetica-Bold',
                               fontSize=8.5, leading=10.5, textColor=navy,
                               alignment=1)
        for i, label in enumerate(self.nodes):
            x = i*(bw+gap)
            c.setFillColor(pale)
            c.setStrokeColor(teal)
            c.roundRect(x, y, bw, bh, 3*mm, fill=1, stroke=1)
            p = Paragraph(label, style)
            _, ph = p.wrap(bw-4*mm, bh)
            p.drawOn(c, x+2*mm, y+(bh-ph)/2)
            if i < n-1:
                start, end, mid = x+bw, x+bw+gap, y+bh/2
                c.setStrokeColor(teal)
                c.setFillColor(teal)
                c.line(start, mid, end-1.5*mm, mid)
                path = c.beginPath()
                path.moveTo(end, mid)
                path.lineTo(end-2.3*mm, mid+1.3*mm)
                path.lineTo(end-2.3*mm, mid-1.3*mm)
                path.close()
                c.drawPath(path, fill=1, stroke=0)
        c.setStrokeColor(gold)
        c.line(0, 2*mm, self.width, 2*mm)
