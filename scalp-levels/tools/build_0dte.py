#!/usr/bin/env python3
"""0DTE rulebook, in Ukrainian, as a PDF.

Figures are drawn as reportlab vectors where the point is a mechanism (theta decay, gamma near
the strike, candle shapes) and taken from the user's own charts where the point is what the real
thing looks like. DejaVu covers Ukrainian Cyrillic including ґ є і ї; Liberation supplies the
italic face, which DejaVu has no sans version of.
"""
import os
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import (BaseDocTemplate, PageTemplate, Frame, Paragraph,
                                Spacer, Image, Table, TableStyle, PageBreak, Flowable)

OUT = '/home/user/0DTE-Pravyla-Hry.pdf'
D = '/usr/share/fonts/truetype/dejavu/'
pdfmetrics.registerFont(TTFont('DJ',  D + 'DejaVuSans.ttf'))
pdfmetrics.registerFont(TTFont('DJB', D + 'DejaVuSans-Bold.ttf'))
pdfmetrics.registerFont(TTFont('DJM', D + 'DejaVuSansMono.ttf'))
pdfmetrics.registerFont(TTFont('DJO', '/usr/share/fonts/truetype/liberation/LiberationSans-Italic.ttf'))
pdfmetrics.registerFontFamily('DJ', normal='DJ', bold='DJB', italic='DJO')

UP    = colors.HexColor('#0e8a5f')
DN    = colors.HexColor('#c0503c')
INK   = colors.HexColor('#15181c')
MUTED = colors.HexColor('#5c646d')
RULE  = colors.HexColor('#d9dce1')
PANEL = colors.HexColor('#f4f5f7')
WARN  = colors.HexColor('#b4760f')
WARNB = colors.HexColor('#fdf4e3')
WARNE = colors.HexColor('#e8d6ac')
RISK  = colors.HexColor('#a8392a')
RISKB = colors.HexColor('#fcf0ee')
RISKE = colors.HexColor('#edc9c2')
OKB   = colors.HexColor('#eef6f1')
OKE   = colors.HexColor('#c2ddcd')

def S(name, size=9.6, lead=14, font='DJ', color=INK, **kw):
    return ParagraphStyle(name, fontName=font, fontSize=size, leading=lead, textColor=color, **kw)

BODY  = S('b', spaceAfter=6)
LEAD  = S('l', 11, 16.5, color=MUTED, spaceAfter=10)
H1    = S('h1', 18.5, 23, 'DJB', spaceAfter=4)
H2    = S('h2', 12.8, 17, 'DJB', spaceAfter=5, spaceBefore=13)
H3    = S('h3', 10.4, 14, 'DJB', spaceAfter=3, spaceBefore=9)
CAP   = S('c', 8.2, 11.5, 'DJO', color=MUTED, spaceBefore=4, spaceAfter=12)
CELL  = S('t', 8.8, 12.4)
CELLB = S('tb', 8.8, 12.4, 'DJB')
MONO  = S('m', 8.4, 12.6, 'DJM', spaceAfter=6)

PW, PH = A4
MX, MY = 18*mm, 17*mm


class Rule(Flowable):
    def __init__(self, color=RULE, th=0.6):
        self.c, self.th, self.height = color, th, th
    def wrap(self, aw, ah):
        self.w = aw
        return aw, self.th
    def draw(self):
        self.canv.setStrokeColor(self.c); self.canv.setLineWidth(self.th)
        self.canv.line(0, 0, self.w, 0)


def candle(c, x, yb, w, o, h, l, cl, col):
    """One candle in canvas units: yb is the baseline, values already in points."""
    c.setStrokeColor(col); c.setFillColor(col); c.setLineWidth(1.1)
    c.line(x, yb + l, x, yb + h)
    top, bot = max(o, cl), min(o, cl)
    bh = max(1.2, top - bot)
    c.rect(x - w/2, yb + bot, w, bh, stroke=1, fill=1)


class Anatomy(Flowable):
    """Одна свічка з підписаними частинами."""
    def __init__(self, w=168*mm, h=62*mm):
        self.width, self.height = w, h
    def wrap(self, aw, ah):
        return self.width, self.height
    def draw(self):
        c = self.canv; H = self.height
        x = 44*mm; yb = 8*mm
        candle(c, x, yb, 16*mm, 14*mm, 44*mm, 0, 34*mm, UP)
        c.setFont('DJ', 7.6); c.setFillColor(MUTED); c.setStrokeColor(RULE); c.setLineWidth(0.5)
        def tag(ty, text, side=1):
            xe = x + side*11*mm
            c.line(xe, yb + ty, xe + side*14*mm, yb + ty)
            c.drawString(xe + side*15*mm, yb + ty - 2.2, text) if side > 0 else \
                c.drawRightString(xe - side*15*mm*0 + xe - 15*mm + 15*mm, yb + ty - 2.2, text)
        c.line(x + 11*mm, yb + 44*mm, x + 25*mm, yb + 44*mm); c.drawString(x + 26*mm, yb + 44*mm - 2.2, 'максимум (High) — найвища ціна за період')
        c.line(x + 11*mm, yb + 34*mm, x + 25*mm, yb + 34*mm); c.drawString(x + 26*mm, yb + 34*mm - 2.2, 'закриття (Close) — остання ціна періоду')
        c.line(x + 11*mm, yb + 14*mm, x + 25*mm, yb + 14*mm); c.drawString(x + 26*mm, yb + 14*mm - 2.2, 'відкриття (Open) — перша ціна періоду')
        c.line(x + 11*mm, yb + 0, x + 25*mm, yb + 0);         c.drawString(x + 26*mm, yb - 2.2, 'мінімум (Low) — найнижча ціна за період')
        c.setFont('DJB', 7.6); c.setFillColor(UP)
        c.drawRightString(x - 11*mm, yb + 24*mm - 2.2, 'тіло')
        c.setFillColor(MUTED); c.setFont('DJ', 7.6)
        c.drawRightString(x - 11*mm, yb + 39*mm - 2.2, 'верхня тінь')
        c.drawRightString(x - 11*mm, yb + 7*mm - 2.2, 'нижня тінь')
        c.setFont('DJO', 7.4); c.setFillColor(MUTED)
        c.drawString(2*mm, H - 5*mm, 'Зелена свічка: закриття вище відкриття. Червона — навпаки. Тінь показує, куди ціна ходила і звідки її повернули.')


class Types(Flowable):
    """Шість форм свічок, які мають значення на інтрадей."""
    SPEC = [
        ('Доджі',          20, 40,  0, 20.4, MUTED, 'відкриття ≈ закриття:\nрівновага, нерішучість'),
        ('Молот',          30, 34,  0, 32,   UP,    'довга нижня тінь:\nпокупці викупили провал'),
        ('Падуча зірка',   10, 40,  6,  8,   DN,    'довга верхня тінь:\nпродавці збили підйом'),
        ('Марібозу',        2, 36,  2, 35,   UP,    'майже без тіней:\nодин напрям без опору'),
        ('Дзиґа',          18, 40,  2, 22,   MUTED, 'мале тіло, дві тіні:\nборотьба без переможця'),
        ('Поглинання',     34, 38,  4,  8,   DN,    'тіло перекриває попереднє:\nрозворот сили'),
    ]
    def __init__(self, w=168*mm, h=72*mm):
        self.width, self.height = w, h
    def wrap(self, aw, ah):
        return self.width, self.height
    def draw(self):
        c = self.canv
        colw = self.width / 6
        for i, (name, o, h, l, cl, col, note) in enumerate(self.SPEC):
            cxp = colw * i + colw/2
            yb = 26*mm
            if name == 'Поглинання':      # два тіла, друге перекриває перше
                candle(c, cxp - 4.6*mm, yb, 6*mm, 22*0.42*mm, 26*0.42*mm, 14*0.42*mm, 17*0.42*mm, UP)
                candle(c, cxp + 4.6*mm, yb, 7.6*mm, 34*0.42*mm, 38*0.42*mm, 4*0.42*mm, 8*0.42*mm, DN)
            else:
                candle(c, cxp, yb, 8*mm, o*0.42*mm, h*0.42*mm, l*0.42*mm, cl*0.42*mm, col)
            c.setFont('DJB', 7.8); c.setFillColor(INK)
            c.drawCentredString(cxp, 19*mm, name)
            c.setFont('DJ', 6.9); c.setFillColor(MUTED)
            for k, line in enumerate(note.split('\n')):
                c.drawCentredString(cxp, 14.5*mm - k*3.4*mm, line)


class Theta(Flowable):
    """Як вартість опціону тане в останній день."""
    def __init__(self, w=168*mm, h=62*mm):
        self.width, self.height = w, h
    def wrap(self, aw, ah):
        return self.width, self.height
    def draw(self):
        c = self.canv
        x0, y0 = 20*mm, 12*mm
        x1, y1 = self.width - 32*mm, self.height - 10*mm
        c.setStrokeColor(RULE); c.setLineWidth(0.7)
        c.line(x0, y0, x1, y0); c.line(x0, y0, x0, y1)
        c.setFont('DJ', 7.2); c.setFillColor(MUTED)
        c.drawString(x0, y0 - 5.5*mm, '09:30')
        c.drawCentredString((x0+x1)/2, y0 - 5.5*mm, '12:45')
        c.drawRightString(x1, y0 - 5.5*mm, '16:00')
        c.saveState(); c.translate(x0 - 6*mm, (y0+y1)/2); c.rotate(90)
        c.drawCentredString(0, 0, 'часова вартість'); c.restoreState()
        # 30 днів до експірації: майже пряма
        c.setStrokeColor(MUTED); c.setLineWidth(1); c.setDash(3, 3)
        p = c.beginPath(); p.moveTo(x0, y1 - 4*mm)
        for i in range(1, 101):
            t = i/100
            p.lineTo(x0 + t*(x1-x0), y1 - 4*mm - t*6*mm)
        c.drawPath(p); c.setDash()
        c.setFillColor(MUTED); c.setFont('DJ', 7)
        c.drawString(x1 + 2*mm, y1 - 11*mm, '30 днів до експірації')
        # 0DTE: обрив
        c.setStrokeColor(DN); c.setLineWidth(1.8)
        p = c.beginPath(); p.moveTo(x0, y1 - 4*mm)
        for i in range(1, 101):
            t = i/100
            v = (1 - t) ** 2.6
            p.lineTo(x0 + t*(x1-x0), y0 + v*(y1 - 4*mm - y0))
        c.drawPath(p)
        c.setFillColor(DN); c.setFont('DJB', 7.4)
        c.drawString(x1 + 2*mm, y0 + 6*mm, '0DTE')
        c.setFont('DJ', 7); c.setFillColor(MUTED)
        c.drawString(x1 + 2*mm, y0 + 2.5*mm, 'сьогодні')
        c.setStrokeColor(WARN); c.setDash(2, 2); c.setLineWidth(0.8)
        c.line(x0 + 0.62*(x1-x0), y0, x0 + 0.62*(x1-x0), y1 - 18*mm); c.setDash()
        c.setFillColor(WARN); c.setFont('DJ', 6.9)
        c.drawCentredString(x0 + 0.62*(x1-x0), y1 - 17*mm, 'після ~14:00 розпад стає жорстоким')


class Gamma(Flowable):
    """Гамма біля страйку в день експірації."""
    def __init__(self, w=168*mm, h=58*mm):
        self.width, self.height = w, h
    def wrap(self, aw, ah):
        return self.width, self.height
    def draw(self):
        c = self.canv
        x0, y0 = 20*mm, 12*mm
        x1, y1 = self.width - 30*mm, self.height - 8*mm
        c.setStrokeColor(RULE); c.setLineWidth(0.7)
        c.line(x0, y0, x1, y0)
        c.setFont('DJ', 7.2); c.setFillColor(MUTED)
        c.drawCentredString((x0+x1)/2, y0 - 5.5*mm, 'страйк')
        c.drawString(x0, y0 - 5.5*mm, 'нижче')
        c.drawRightString(x1, y0 - 5.5*mm, 'вище')
        import math
        for sd, col, lw, lab in ((0.045, DN, 1.8, '0DTE'), (0.22, MUTED, 1, '30 днів')):
            if lab == '30 днів':
                c.setDash(3, 3)
            c.setStrokeColor(col); c.setLineWidth(lw)
            p = c.beginPath(); first = True
            for i in range(0, 201):
                t = i/200
                z = (t - 0.5) / sd
                v = math.exp(-0.5 * z * z)
                X, Y = x0 + t*(x1-x0), y0 + v*(y1-y0)
                p.moveTo(X, Y) if first else p.lineTo(X, Y)
                first = False
            c.drawPath(p); c.setDash()
            c.setFillColor(col); c.setFont('DJB' if lab == '0DTE' else 'DJ', 7.2)
            c.drawString(x1 + 2*mm, y0 + (0.9 if lab == '0DTE' else 0.12)*(y1-y0), lab)
        c.setFillColor(MUTED); c.setFont('DJO', 7.2)
        c.drawString(x0 + 2*mm, y1 - 2*mm, 'кілька пунктів ціни вирішують усе')


class Payoff(Flowable):
    """Виплата купленого колу на експірації."""
    def __init__(self, w=168*mm, h=58*mm):
        self.width, self.height = w, h
    def wrap(self, aw, ah):
        return self.width, self.height
    def draw(self):
        c = self.canv
        x0, x1 = 24*mm, self.width - 34*mm
        yzero = 30*mm
        yloss = 16*mm
        xs = x0 + 0.42*(x1 - x0)                       # страйк
        xbe = xs + 0.17*(x1 - x0)                      # беззбиток = страйк + премія
        # нульова лінія
        c.setStrokeColor(RULE); c.setLineWidth(0.7); c.setDash(2, 2)
        c.line(x0, yzero, x1, yzero); c.setDash()
        c.setFont('DJ', 7); c.setFillColor(MUTED)
        c.drawRightString(x0 - 2*mm, yzero - 2.2, '0')
        # збиток: плоско на рівні премії
        c.setStrokeColor(RISK); c.setLineWidth(1.9)
        c.line(x0, yloss, xs, yloss)
        # далі вгору через беззбиток
        c.setStrokeColor(UP)
        c.line(xs, yloss, x1, yloss + (x1 - xs)*0.42)
        # страйк і беззбиток
        for xv, lab, col, dy in ((xs, 'страйк', MUTED, 10.5*mm), (xbe, 'беззбиток', WARN, 15*mm)):
            c.setStrokeColor(col); c.setDash(2, 2); c.setLineWidth(0.6)
            c.line(xv, yloss - 4*mm, xv, yzero + dy - 1.5*mm); c.setDash()
            c.setFillColor(col); c.setFont('DJ', 7)
            c.drawCentredString(xv, yzero + dy, lab)
        c.setFillColor(RISK); c.setFont('DJB', 7.2)
        c.drawString(x0 + 2*mm, yloss - 5*mm, 'премія втрачена повністю')
        c.setFillColor(UP)
        c.drawRightString(x1, yloss + (x1 - xs)*0.42 + 2*mm, 'прибуток')
        c.setFillColor(MUTED); c.setFont('DJ', 7.2)
        c.drawString(x0, 5*mm, 'Ціна базового активу на момент експірації  \u2192')


def fig(path, wmm, cap_text):
    from PIL import Image as PILImage
    iw, ih = PILImage.open(path).size
    w = wmm*mm
    img = Image(path, width=w, height=w*ih/iw)
    img.hAlign = 'CENTER'
    return [img, Paragraph(cap_text, CAP)]


def tbl(rows, widths, header=None):
    data = []
    if header:
        data.append([Paragraph('<b>%s</b>' % h, CELLB) for h in header])
    for r in rows:
        data.append([x if isinstance(x, Paragraph) else Paragraph(str(x), CELL) for x in r])
    t = Table(data, colWidths=[w*mm for w in widths], hAlign='LEFT')
    st = [('VALIGN', (0,0), (-1,-1), 'TOP'),
          ('TOPPADDING', (0,0), (-1,-1), 3.6), ('BOTTOMPADDING', (0,0), (-1,-1), 3.6),
          ('LEFTPADDING', (0,0), (-1,-1), 5), ('RIGHTPADDING', (0,0), (-1,-1), 5),
          ('LINEBELOW', (0,0), (-1,-2), 0.4, RULE)]
    if header:
        st += [('BACKGROUND', (0,0), (-1,0), PANEL),
               ('LINEBELOW', (0,0), (-1,0), 0.8, colors.HexColor('#b7bcc3'))]
    t.setStyle(TableStyle(st))
    return t


def panel(flows, bg=PANEL, border=None):
    t = Table([[flows]], colWidths=[174*mm], hAlign='LEFT')
    t.setStyle(TableStyle([('BACKGROUND', (0,0), (-1,-1), bg),
                           ('BOX', (0,0), (-1,-1), 0.7, border or RULE),
                           ('LEFTPADDING', (0,0), (-1,-1), 9), ('RIGHTPADDING', (0,0), (-1,-1), 9),
                           ('TOPPADDING', (0,0), (-1,-1), 8), ('BOTTOMPADDING', (0,0), (-1,-1), 8)]))
    return t


def on_page(canv, doc):
    canv.saveState()
    if doc.page > 1:
        canv.setFont('DJ', 7.5); canv.setFillColor(MUTED)
        canv.drawString(MX, 11*mm, '0DTE — правила гри')
        canv.drawRightString(PW - MX, 11*mm, str(doc.page))
        canv.setStrokeColor(RULE); canv.setLineWidth(0.5)
        canv.line(MX, 14.5*mm, PW - MX, 14.5*mm)
    canv.restoreState()


def build():
    doc = BaseDocTemplate(OUT, pagesize=A4, title='0DTE — правила гри',
                          subject='Як торгувати опціони з експірацією сьогодні',
                          leftMargin=MX, rightMargin=MX, topMargin=MY, bottomMargin=MY+6*mm)
    frame = Frame(MX, MY + 6*mm, PW - 2*MX, PH - 2*MY - 6*mm, id='f')
    doc.addPageTemplates([PageTemplate(id='p', frames=[frame], onPage=on_page)])
    s = []; A = s.append

    # ───────────────────────────────── обкладинка
    A(Spacer(1, 26*mm))
    A(Paragraph('0DTE', S('t1', 46, 50, 'DJB')))
    A(Paragraph('<font color="#b4760f">правила гри</font>', S('t2', 21, 27, 'DJB')))
    A(Spacer(1, 6*mm)); A(Rule(WARN, 2)); A(Spacer(1, 6*mm))
    A(Paragraph('Опціони, які закінчуються сьогодні. Що треба розуміти до першої угоди: '
                'як читати свічки й патерни, що таке потік опціонів, звідки брати дані '
                'і за якими правилами входити та виходити.',
                S('ld', 12, 18, color=MUTED)))
    A(Spacer(1, 5*mm))
    A(panel([Paragraph('Це навчальний матеріал, а не інвестиційна порада', H3),
             Paragraph('0DTE — найагресивніший інструмент на ринку роздрібних опціонів. Позиція може '
                       'втратити всю вартість за хвилини, і в неї немає завтра, щоб відігратися. '
                       'Більшість роздрібних трейдерів втрачають на ньому гроші. Усе нижче описує '
                       'механіку та дисципліну, а не обіцяє результат.', BODY)],
            bg=RISKB, border=RISKE))
    A(Spacer(1, 10*mm))
    A(tbl([['1', 'Що таке 0DTE і чим він інший'],
           ['2', 'Математика, яку треба прийняти заздалегідь'],
           ['3', 'Свічки: анатомія і форми'],
           ['4', 'Патерни інтрадей'],
           ['5', 'Рівні: де вони беруться'],
           ['6', 'Потік опціонів (options flow)'],
           ['7', 'Грецькі літери, які справді важливі'],
           ['8', 'Де брати дані'],
           ['9', 'Правила ризику'],
           ['10', 'Чекліст перед входом і чого не робити']], [10, 150]))
    A(PageBreak())

    # ───────────────────────────────── 1
    A(Paragraph('1 &nbsp; Що таке 0DTE і чим він інший', H1))
    A(Paragraph('0DTE — zero days to expiration — опціон, який закінчується в той самий день, коли '
                'ви ним торгуєте. Сьогодні щоденні експірації мають SPX, SPY, QQQ та IWM, тож такий '
                'контракт доступний будь-якого робочого дня.', LEAD))
    A(Paragraph('Головна різниця не в ціні, а в часі. У звичайного опціона є дні, щоб ідея '
                'спрацювала. У 0DTE є години, і кожна наступна коштує дорожче за попередню.', BODY))
    A(Paragraph('Тета: обрив, а не схил', H2))
    A(Theta())
    A(Paragraph('Рис. 1 — часова вартість протягом дня. За 30 днів до експірації розпад майже '
                'непомітний. У день експірації він нелінійний: після полудня опціон поза грошима '
                'втрачає вартість щохвилини, навіть якщо ціна стоїть на місці.', CAP))
    A(Paragraph('Практичний наслідок: на 0DTE ви не можете «перечекати». Якщо рух не почався '
                'протягом кількох хвилин після входу, час уже працює проти вас.', BODY))
    A(Paragraph('Гамма: кілька пунктів вирішують усе', H2))
    A(Gamma())
    A(Paragraph('Рис. 2 — гамма за ціною базового активу. У день експірації вона зосереджена '
                'навколо страйку: контракт переходить зі «майже нічого не вартий» у «коштує як '
                'акція» на кількох пунктах руху.', CAP))
    A(Paragraph('Саме тому 0DTE здається простим: правильний напрям дає 200–500% за хвилини. '
                'І саме тому він небезпечний: неправильний напрям дає −100% так само швидко, '
                'а між цими станами — кілька пунктів ціни.', BODY))
    A(Spacer(1, 2*mm))
    A(panel([Paragraph('SPX і SPY — не те саме', H3),
             Paragraph('<b>SPX</b> — європейський стиль, розрахунок грошима. Раннього призначення '
                       'немає, акції не постачаються, податковий режим в США інший (section 1256). '
                       'Контракт великий.<br/>'
                       '<b>SPY, QQQ</b> — американський стиль, фізична поставка. Коротку позицію '
                       'можуть призначити достроково, і тоді ви отримаєте акції на суму, якої може '
                       'не бути на рахунку. Для продажу опціонів це принципова різниця.', BODY)]))
    A(PageBreak())

    # ───────────────────────────────── 2
    A(Paragraph('2 &nbsp; Математика, яку треба прийняти заздалегідь', H1))
    A(Paragraph('Перед першою угодою корисно порахувати не прибуток, а скільки помилок поспіль '
                'ваш рахунок витримує.', LEAD))
    A(tbl([['Ризик на угоду', '0,5–1% рахунку', 'На 0DTE «стоп» часто означає всю премію. Рахуйте '
            'розмір позиції від повної втрати, а не від уявного стопа.'],
           ['Серія збитків', '6–8 поспіль — норма', 'При вінрейті 50% серія з семи збитків трапляється '
            'регулярно. Якщо вона вбиває рахунок, позиція завелика.'],
           ['Співвідношення', 'мінімум 1:1,5', 'При меншому потрібен вінрейт, якого майже ніхто не '
            'тримає на дистанції.'],
           ['Спред bid-ask', 'прихована вартість', 'На неліквідних страйках спред з’їдає більше, ніж '
            'комісія. Торгуйте там, де спред вузький.'],
           ['Кількість угод', '2–4 на день', 'Після третьої угоди якість рішень падає, а комісії і '
            'спреди накопичуються.']],
          [34, 28, 112], header=['Параметр', 'Орієнтир', 'Чому']))
    A(Spacer(1, 4*mm))
    A(Payoff())
    A(Paragraph('Рис. 3 — виплата купленого кола. Збиток обмежений премією: це єдина добра '
                'властивість довгої позиції в опціонах. Але на 0DTE ймовірність дійти до нуля '
                'набагато вища, ніж у довших контрактах.', CAP))
    A(Paragraph('Два режими, які не можна плутати', H2))
    A(tbl([[Paragraph('<b>Купівля</b> опціонів', CELLB),
            'Збиток обмежений премією, прибуток теоретично великий. Платите тета щохвилини. '
            'Потрібен рух, і то швидко.'],
           [Paragraph('<b>Продаж</b> опціонів', CELLB),
            'Тета працює на вас, але збиток не обмежений нічим, окрім відстані до страйку. '
            'На 0DTE гамма робить цей збиток миттєвим. Для початку — не ваш інструмент.']],
          [34, 140]))
    A(Spacer(1, 3*mm))
    A(panel([Paragraph('Правило, яке рятує рахунок найчастіше', H3),
             Paragraph('Входьте сумою, яку ви готові побачити на нулі <b>в цю ж сесію</b>. Не «стоп '
                       'на 30%», а саме нуль. На 0DTE гепи всередині дня та розширення спреду '
                       'роблять стоп-лосс ненадійним.', BODY)],
            bg=WARNB, border=WARNE))
    A(PageBreak())

    # ───────────────────────────────── 3
    A(Paragraph('3 &nbsp; Свічки: анатомія і форми', H1))
    A(Paragraph('Свічка — це чотири числа за період: відкриття, максимум, мінімум, закриття. '
                'Усе інше — інтерпретація.', LEAD))
    A(Anatomy())
    A(Paragraph('Рис. 4 — будова свічки. Тіло — відстань між відкриттям і закриттям. Тіні — куди '
                'ціна ходила, але не втрималася.', CAP))
    A(Paragraph('Шість форм, які варто впізнавати', H2))
    A(Types())
    A(Paragraph('Рис. 5 — форми, що мають значення на інтрадей. Жодна з них не є сигналом сама по '
                'собі: вона щось означає тільки на рівні й у контексті тренду.', CAP))
    A(Paragraph('Що свічка справді говорить', H2))
    A(Paragraph('Довга тінь — це слід відхиленої ціни. Молот на підтримці означає, що продавці '
                'продавили рівень і не змогли там утриматися. Той самий молот посеред діапазону '
                'не означає нічого.', BODY))
    A(Spacer(1, 2*mm))
    A(panel([Paragraph('Найчастіша помилка новачка', H3),
             Paragraph('Свічка на малому таймфреймі <b>не закінчена</b>, поки період не минув. '
                       'П’ятихвилинна свічка може виглядати як ідеальний молот на третій хвилині '
                       'і закритися як марібозу вниз на п’ятій. Рішення приймають за закритою '
                       'свічкою — або свідомо приймають ризик входу всередині неї.', BODY)],
            bg=WARNB, border=WARNE))
    A(PageBreak())

    # ───────────────────────────────── 4
    A(Paragraph('4 &nbsp; Патерни інтрадей', H1))
    A(Paragraph('На 0DTE працюють прості структури, які видно за секунди. Складні фігури з '
                'підручників потребують часу, якого в цього інструменту немає.', LEAD))
    A(tbl([[Paragraph('<b>ORB</b><br/>відкриття', CELLB),
            'Діапазон перших 5–30 хвилин. Пробій межі з обсягом задає напрям дня. '
            'Найчастіше відпрацьовує в перші дві години.'],
           [Paragraph('<b>VWAP</b><br/>повернення', CELLB),
            'Ціна повертається до VWAP і відбивається — тренд живий. Закріплення по інший бік '
            'VWAP — перший сигнал, що режим дня змінився.'],
           [Paragraph('<b>Невдалий пробій</b>', CELLB),
            'Ціна виходить за рівень і одразу повертається. Один із найсильніших сигналів: '
            'ті, хто зайшов на пробої, тепер змушені закриватися.'],
           [Paragraph('<b>Трендовий день</b>', CELLB),
            'Серія вищих мінімумів, відкат не доходить до VWAP. Купувати відкати, не шукати вершину.'],
           [Paragraph('<b>Діапазонний день</b>', CELLB),
            'Ціна ходить між двома рівнями, VWAP плоский. Пробої не йдуть. Торгувати краї, '
            'не середину — або не торгувати взагалі.']],
          [28, 146], header=['Патерн', 'Що це і як відпрацьовує']))
    A(Spacer(1, 4*mm))
    A(fig('/home/user/manual-figs/fig_spy_ladder.png', 172,
          'Рис. 6 — реальний графік SPY на 5 хвилинах з нанесеними рівнями. Зелені — зверху, '
          'червоні — знизу. Патерн сам по собі нічого не вартий: значення він має тільки там, '
          'де проходить рівень.')[0])
    A(Paragraph('Рис. 6 — SPY, 5 хвилин, з нанесеними рівнями. Патерн має значення тільки там, '
                'де він зустрічається з рівнем.', CAP))
    A(Paragraph('Перша година і остання година', H2))
    A(Paragraph('9:30–10:30 — найбільший обсяг і найбільші рухи, але й найбільше хибних пробоїв. '
                '11:30–14:00 — зазвичай найгірший час для 0DTE: обсяг падає, тета працює, '
                'рухи не доходять до цілей. Після 14:00 рух повертається, але тета вже жорстока.', BODY))
    A(PageBreak())

    # ───────────────────────────────── 5
    A(Paragraph('5 &nbsp; Рівні: де вони беруться', H1))
    A(Paragraph('Рівень — це ціна, де вже була боротьба. Чим більше разів її торкалися, тим '
                'більше заявок там стоїть.', LEAD))
    A(tbl([['Максимум і мінімум учора', 'Найочевидніші. Їх бачать усі, тому вони працюють.'],
           ['Максимум і мінімум преміаркету', 'Задають діапазон, у якому відкривається сесія.'],
           ['Діапазон першої півгодини', 'Межі ORB — головні рівні дня.'],
           ['VWAP', 'Середня ціна, зважена обсягом. Орієнтир для інституційного виконання.'],
           ['Круглі числа', 'На SPX — кожні 25 пунктів, на акціях — цілі долари. Там густо стоять '
            'страйки опціонів.'],
           ['Великі страйки опціонів', 'Там, де відкритий інтерес найбільший, ціну часто «тягне» '
            'до експірації.']],
          [50, 124], header=['Джерело рівня', 'Чому він має значення']))
    A(Spacer(1, 4*mm))
    A(fig('/home/user/manual-figs/fig_pltr_signals.png', 172, '')[0])
    A(Paragraph('Рис. 7 — PLTR на 5 хвилинах. Видно, як сигнали з’являються саме на рівнях: '
                'мітка підтвердження там, де тінь торкнулася рівня і тіло закрилося назад.', CAP))
    A(Spacer(1, 2*mm))
    A(panel([Paragraph('Рівні не змінюють під час сесії', H3),
             Paragraph('Рівні наносять до відкриття і не рухають. Якщо ви пересуваєте рівень, '
                       'тому що ціна його пройшла, у вас більше немає рівнів — у вас є виправдання.', BODY)],
            bg=OKB, border=OKE))
    A(PageBreak())

    # ───────────────────────────────── 6
    A(Paragraph('6 &nbsp; Потік опціонів (options flow)', H1))
    A(Paragraph('Потік — це стрічка реальних угод з опціонами: страйк, експірація, розмір, '
                'ціна виконання та те, чи угода пройшла по bid, чи по ask.', LEAD))
    A(tbl([['Обсяг (volume)', 'Скільки контрактів наторгували сьогодні. Скидається щодня.'],
           ['Відкритий інтерес (OI)', 'Скільки контрактів відкрито загалом. Оновлюється наступного '
            'ранку. Обсяг більший за OI означає, що позицію відкривали саме сьогодні.'],
           ['Sweep', 'Велика заявка, розбита по кількох біржах одночасно. Той, хто її подає, платить '
            'за швидкість — зазвичай це терміновість, а не терпіння.'],
           ['Block', 'Один великий блок, часто узгоджений поза стаканом. Швидкості не купували.'],
           ['По ask / по bid', 'Угода по ask — ініціатор покупець (агресивна купівля). По bid — '
            'ініціатор продавець.'],
           ['Premium', 'Сума грошей в угоді. Фільтр за премією відсіює шум краще за фільтр за обсягом.']],
          [38, 136], header=['Термін', 'Що означає']))
    A(Spacer(1, 3*mm))
    A(Paragraph('Як це читають', H2))
    A(Paragraph('Корисний сигнал — це збіг: великий sweep по ask, на страйку, який лежить одразу '
                'за рівнем, у тому ж напрямі, що й структура дня. Одна велика угода сама по собі '
                'не означає нічого.', BODY))
    A(Spacer(1, 2*mm))
    A(panel([Paragraph('Чого потік НЕ говорить', H3),
             Paragraph('Ви не бачите, навіщо угоду зробили. Великий кол може бути ставкою на '
                       'зростання — або хеджем до короткої позиції в акціях, або однією ногою '
                       'спреду, друга з яких пройшла окремо. «Розумні гроші купили коли» — це '
                       'інтерпретація, а не факт.<br/><br/>'
                       'Крім того, 0DTE-потік особливо шумний: багато контрактів відкривають і '
                       'закривають за хвилини, і стрічка показує обидві дії однаково.', BODY)],
            bg=RISKB, border=RISKE))
    A(PageBreak())

    # ───────────────────────────────── 7
    A(Paragraph('7 &nbsp; Грецькі літери, які справді важливі', H1))
    A(tbl([[Paragraph('<b>Дельта</b>', CELLB), '≈ 0,30–0,50 для 0DTE',
            'Наскільки опціон рухається за кожен долар базового активу. Також грубо — ймовірність '
            'закінчитися в грошах. Дельта 0,30 означає приблизно 30% шансів, і ринок про це знає.'],
           [Paragraph('<b>Гамма</b>', CELLB), 'максимальна',
            'Швидкість зміни дельти. На 0DTE біля страйку вона величезна: позиція перетворюється '
            'з майже нейтральної на майже акцію за кілька пунктів.'],
           [Paragraph('<b>Тета</b>', CELLB), 'жорстока',
            'Скільки вартості зникає за одиницю часу. У день експірації це основна стаття витрат '
            'покупця опціона.'],
           [Paragraph('<b>Вега</b>', CELLB), 'майже нуль',
            'Чутливість до зміни очікуваної волатильності. На 0DTE часу надто мало, щоб вона важила — '
            'крім моментів виходу новин.']],
          [22, 26, 126], header=['', 'На 0DTE', 'Що це']))
    A(Spacer(1, 4*mm))
    A(Paragraph('Практичне правило вибору страйку', H2))
    A(tbl([['Глибоко в грошах', 'Дорого, рухається майже як акція, мало важеля, але й менше шансів '
            'втратити все.'],
           ['Біля грошей (ATM)', 'Найбільша гамма і найбільша тета одночасно. Найпоширеніший вибір '
            'і найшвидші зміни в обидва боки.'],
           ['Поза грошима (OTM)', 'Дешево й спокусливо. Більшість таких контрактів закінчуються '
            'нулем. Купуючи далекий OTM на 0DTE, ви платите за лотерейний квиток.']],
          [40, 134], header=['Страйк', 'Що отримуєте']))
    A(PageBreak())

    # ───────────────────────────────── 8
    A(Paragraph('8 &nbsp; Де брати дані', H1))
    A(Paragraph('Мінімальний набір: графік з рівнями, ланцюг опціонів зі спредами, календар новин. '
                'Потік — корисно, але не обов’язково для початку.', LEAD))
    A(tbl([[Paragraph('<b>Графіки</b>', CELLB), 'TradingView',
            'Свічки, VWAP, власні індикатори рівнів. Безкоштовного плану вистачає; '
            'платний потрібен заради кількох індикаторів одночасно та даних у реальному часі.'],
           [Paragraph('<b>Ланцюг опціонів</b>', CELLB), 'платформа брокера',
            'Interactive Brokers, Tastytrade, thinkorswim. Дивіться спред bid-ask і обсяг '
            'по кожному страйку — це те, чого не видно у зведених таблицях.'],
           [Paragraph('<b>Потік опціонів</b>', CELLB), 'платні сервіси',
            'Unusual Whales, Cheddar Flow, FlowAlgo. Платні. Починати з них не обов’язково: '
            'без розуміння рівнів потік лише додає шуму.'],
           [Paragraph('<b>Обсяги й OI</b>', CELLB), 'CBOE, OCC',
            'Офіційні дані бірж, безкоштовно, із затримкою. Добре для домашньої роботи, '
            'не для входу в угоду.'],
           [Paragraph('<b>Календар новин</b>', CELLB), 'економічний календар',
            'CPI, FOMC, NFP. У дні таких релізів ранковий рух часто не має нічого спільного '
            'зі структурою — і 0DTE це карає найболючіше.'],
           [Paragraph('<b>Звіти компаній</b>', CELLB), 'календар earnings',
            'Для акцій. Опціони перед звітом дорогі, після звіту волатильність падає різко.']],
          [30, 32, 112], header=['Що', 'Де', 'На що дивитися']))
    A(Spacer(1, 4*mm))
    A(fig('/home/user/shot-desk.png', 172, '')[0])
    A(Paragraph('Рис. 8 — як п’ятихвилинна свічка збирається з п’яти однохвилинних. Тіло росте, '
                'тіні тягнуться, колір змінюється, поки свічка не закрита. У цьому прикладі '
                '34 свічки з 78 за сесію встигли змінити колір щонайменше раз.', CAP))
    A(PageBreak())

    # ───────────────────────────────── 9
    A(Paragraph('9 &nbsp; Правила ризику', H1))
    A(Paragraph('Це та частина, яку пропускають, і саме вона вирішує результат на дистанції.', LEAD))
    A(tbl([['1', 'Розмір позиції рахується від <b>повної втрати премії</b>, не від стопа.'],
           ['2', 'Максимум <b>2–4 угоди</b> на день. Після двох збитків поспіль — день закінчено.'],
           ['3', 'Денний ліміт збитку у відсотках рахунку, визначений <b>до</b> відкриття ринку.'],
           ['4', 'Жодних угод у перші <b>5 хвилин</b>: спреди широкі, напрям ще не визначений.'],
           ['5', 'Не входити в періоді <b>11:30–14:00</b>, якщо немає явного тренду: тета їсть, '
                 'рухи не доходять.'],
           ['6', 'Фіксувати частину позиції на першій цілі. На 0DTE паперовий прибуток зникає швидше, '
                 'ніж ви встигаєте вирішити.'],
           ['7', 'Переносити стоп у беззбиток після першої цілі — не раніше.'],
           ['8', 'Не усереднювати збиткову позицію. Ніколи. На 0DTE це спосіб втратити подвійно.'],
           ['9', 'Не торгувати страйки, де спред ширший за <b>5–10%</b> ціни контракту.'],
           ['10', 'Закривати все <b>до 15:45</b>, якщо немає свідомого плану тримати до експірації.'],
           ['11', 'У дні CPI та FOMC або не торгувати, або торгувати половиною розміру.'],
           ['12', 'Вести журнал: вхід, причина, рівень, результат. Без журналу немає дистанції, '
                  'є лише серія випадкових угод.']],
          [8, 166]))
    A(Spacer(1, 4*mm))
    A(panel([Paragraph('Правило, яке важливіше за всі попередні', H3),
             Paragraph('0DTE не є обов’язковим інструментом. Якщо структура дня незрозуміла, '
                       'найкраща угода — її відсутність. Пропущений рух не коштує нічого; '
                       'угода «аби не сидіти без діла» коштує щоразу.', BODY)],
            bg=OKB, border=OKE))
    A(PageBreak())

    # ───────────────────────────────── 10
    A(Paragraph('10 &nbsp; Чекліст перед входом', H1))
    A(tbl([['☐', 'Рівні нанесені <b>до</b> відкриття і не рухалися з тих пір.'],
           ['☐', 'Я знаю режим дня: тренд чи діапазон.'],
           ['☐', 'Ціна на рівні, а не посередині діапазону.'],
           ['☐', 'Свічка <b>закрита</b>, і вона підтверджує напрям.'],
           ['☐', 'Напрям збігається з VWAP і структурою дня.'],
           ['☐', 'Спред на страйку вузький, обсяг є.'],
           ['☐', 'Я знаю ціль і знаю, де визнаю помилку.'],
           ['☐', 'Розмір такий, що нуль по цій позиції нічого не ламає.'],
           ['☐', 'Сьогодні немає релізу, який усе перекреслить за секунду.'],
           ['☐', 'Це не четверта угода за день і не спроба відігратися.']],
          [8, 166]))
    A(Spacer(1, 6*mm))
    A(Paragraph('Чого не робити', H1))
    A(tbl([[Paragraph('<b>Не купувати далекий OTM «бо дешево»</b>', CELLB),
            'Дешево воно саме тому, що майже напевно закінчиться нулем.'],
           [Paragraph('<b>Не тримати до експірації «а раптом»</b>', CELLB),
            'Після 15:30 опціон поза грошима втрачає вартість практично безповоротно.'],
           [Paragraph('<b>Не продавати голі опціони</b>', CELLB),
            'Тета виглядає привабливо, поки гамма не зробить збиток миттєвим.'],
           [Paragraph('<b>Не торгувати за одним лише потоком</b>', CELLB),
            'Ви не знаєте, що саме стоїть за чужою угодою.'],
           [Paragraph('<b>Не збільшувати розмір після збитку</b>', CELLB),
            'Це не повернення втраченого, а прискорення.'],
           [Paragraph('<b>Не торгувати без журналу</b>', CELLB),
            'Інакше ви не знаєте, чи у вас є перевага, чи просто була вдала неділя.']],
          [52, 122]))
    A(Spacer(1, 6*mm))
    A(Rule(RULE, 0.8)); A(Spacer(1, 3*mm))
    A(Paragraph('0DTE винагороджує точність і карає поспіх. Рівні наносять заздалегідь, рішення '
                'приймають за закритою свічкою, розмір рахують від нуля. Усе інше — деталі.',
                S('end', 10.5, 15, 'DJO', color=MUTED)))

    doc.build(s)
    print('wrote', OUT, os.path.getsize(OUT), 'bytes')


if __name__ == '__main__':
    build()
