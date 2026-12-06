#!/usr/bin/env python3
"""Build the Scalp Levels user manual as a PDF.

Font note: DejaVuSans covers the geometric symbols the indicator uses on the chart
(triangles, star, warning sign) but NOT the coloured emoji the A+ message carries
(cross mark, red triangles, arrows). Those render as .notdef boxes, so the manual
substitutes the outline equivalents and says so once, on the symbols page.
"""
import os
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.lib.enums import TA_CENTER
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import (BaseDocTemplate, PageTemplate, Frame, Paragraph,
                                Spacer, Image, Table, TableStyle, PageBreak,
                                KeepTogether, Flowable)

FIG = '/home/user/manual-figs/%s'
OUT = '/home/user/Scalp-Levels-Manual.pdf'

D = '/usr/share/fonts/truetype/dejavu/'
pdfmetrics.registerFont(TTFont('DJ',  D + 'DejaVuSans.ttf'))
pdfmetrics.registerFont(TTFont('DJB', D + 'DejaVuSans-Bold.ttf'))
pdfmetrics.registerFont(TTFont('DJO', '/usr/share/fonts/truetype/liberation/LiberationSans-Italic.ttf'))  # DejaVu ships no oblique sans
pdfmetrics.registerFont(TTFont('DJM', D + 'DejaVuSansMono.ttf'))
pdfmetrics.registerFontFamily('DJ', normal='DJ', bold='DJB', italic='DJO')

# the indicator's own palette, so the manual and the chart agree
BULL   = colors.HexColor('#00c853')
BEAR   = colors.HexColor('#ff7043')
REJ    = colors.HexColor('#ff5252')
BNC    = colors.HexColor('#00acc1')
EXTRA  = colors.HexColor('#8e6fd8')
SWING  = colors.HexColor('#00897b')
GRAY   = colors.HexColor('#78909c')
WARN   = colors.HexColor('#f57c00')
STAR   = colors.HexColor('#f9a825')
SELL   = colors.HexColor('#f23645')
BUY    = colors.HexColor('#089981')
INK    = colors.HexColor('#1a1c1e')
MUTED  = colors.HexColor('#5e656c')
RULE   = colors.HexColor('#d8dade')
PANEL  = colors.HexColor('#f4f5f7')
ACCENT = colors.HexColor('#9a6410')

def S(name, size=9.6, leading=14, font='DJ', color=INK, **kw):
    return ParagraphStyle(name, fontName=font, fontSize=size, leading=leading,
                          textColor=color, **kw)

BODY   = S('body', spaceAfter=6)
LEAD   = S('lead', 11, 16.5, color=MUTED, spaceAfter=10)
H1     = S('h1', 19, 23, 'DJB', spaceAfter=3, spaceBefore=0)
H2     = S('h2', 13, 17, 'DJB', spaceAfter=5, spaceBefore=13)
H3     = S('h3', 10.5, 14, 'DJB', spaceAfter=3, spaceBefore=9)
CAP    = S('cap', 8.2, 11.5, 'DJO', color=MUTED, spaceBefore=4, spaceAfter=12)
MONO   = S('mono', 8.4, 12.6, 'DJM', spaceAfter=6)
CELL   = S('cell', 8.8, 12.4)
CELLB  = S('cellb', 8.8, 12.4, 'DJB')
NOTE   = S('note', 9.2, 13.5, color=INK)

PW, PH = A4
MX, MY = 18*mm, 17*mm


class Rule(Flowable):
    def __init__(self, w, color=RULE, th=0.6, space=0):
        self.w, self.c, self.th, self.space = w, color, th, space
        self.height = th + space
    def wrap(self, aw, ah):
        self.w = aw
        return aw, self.height
    def draw(self):
        self.canv.setStrokeColor(self.c); self.canv.setLineWidth(self.th)
        self.canv.line(0, self.space/2, self.w, self.space/2)


class Ladder(Flowable):
    """Anatomy of one ladder: the two triggers straddling the anchor, rungs at 1u spacing."""
    def __init__(self, w=170*mm, h=86*mm):
        self.width, self.height = w, h
    def wrap(self, aw, ah):
        return self.width, self.height
    def draw(self):
        c = self.canv
        W, H = self.width, self.height
        x0, x1 = 26*mm, W - 72*mm
        rows = [  # (y, colour, label, price-ish, note)
            (0.94, BULL, 'T3',      '+4.2 u', 'furthest target up'),
            (0.84, BULL, 'T2',      '+2.2 u', 'exactly 1 u past T1'),
            (0.76, BULL, 'T1',      '+1.2 u', 'first target'),
            (0.66, BULL, 'TRIGGER', '', 'the long - a close above here arms the upside'),
            (0.50, GRAY, 'anchor',  '', 'pre-market price - never drawn'),
            (0.34, BEAR, 'TRIGGER', '', 'the short - a close below here arms the downside'),
            (0.24, BEAR, 'T1',      '-1.2 u', 'first target'),
            (0.16, BEAR, 'T2',      '-2.2 u', 'exactly 1 u past T1'),
            (0.06, BEAR, 'T3',      '-5.8 u', 'reaches further than T3 up'),
        ]
        for frac, col, name, mult, note in rows:
            y = 6*mm + frac * (H - 14*mm)
            dashed = (name == 'anchor')
            c.setStrokeColor(col); c.setLineWidth(1.6 if 'TRIGGER' in name else 1.0)
            if dashed:
                c.setDash(2, 3); c.setLineWidth(0.8)
            c.line(x0, y, x1, y)
            c.setDash()
            c.setFont('DJB' if 'TRIGGER' in name else 'DJ', 8)
            c.setFillColor(col)
            c.drawRightString(x0 - 3*mm, y - 1.1*mm, name)
            c.setFillColor(MUTED)
            if mult:
                c.setFont('DJM', 7.0); c.drawString(x1 + 3*mm, y - 1.0*mm, mult)
            c.setFont('DJ', 7.0); c.drawString(x1 + 15*mm, y - 1.0*mm, note)
        # u bracket between bull T1 and T2
        yb = 6*mm + 0.76 * (H - 14*mm); yt = 6*mm + 0.84 * (H - 14*mm)
        bx = x0 + 14*mm
        c.setStrokeColor(ACCENT); c.setLineWidth(0.8)
        c.line(bx, yb, bx, yt); c.line(bx-1.4*mm, yb, bx+1.4*mm, yb); c.line(bx-1.4*mm, yt, bx+1.4*mm, yt)
        lbl = 'u = 0.157 x daily ATR(14)'
        c.setFont('DJB', 8); tw = c.stringWidth(lbl, 'DJB', 8)
        lx, ly = bx + 2.5*mm, (yb+yt)/2 - 1.2*mm
        c.setFillColor(colors.white)
        c.rect(lx - 1.2*mm, ly - 1.0*mm, tw + 2.4*mm, 4.2*mm, stroke=0, fill=1)
        c.setFillColor(ACCENT); c.drawString(lx, ly, lbl)


def fig(name, width_mm, caption):
    from PIL import Image as PILImage
    p = FIG % name
    iw, ih = PILImage.open(p).size
    w = width_mm*mm
    img = Image(p, width=w, height=w*ih/iw)
    img.hAlign = 'CENTER'
    return [img, Paragraph(caption, CAP)]


def kv_table(rows, widths, header=None, size=8.8):
    data = []
    if header:
        data.append([Paragraph('<b>%s</b>' % h, CELLB) for h in header])
    for r in rows:
        data.append([x if isinstance(x, Paragraph) else Paragraph(str(x), CELL) for x in r])
    t = Table(data, colWidths=[w*mm for w in widths], hAlign='LEFT')
    st = [('VALIGN', (0,0), (-1,-1), 'TOP'),
          ('TOPPADDING', (0,0), (-1,-1), 3.4), ('BOTTOMPADDING', (0,0), (-1,-1), 3.4),
          ('LEFTPADDING', (0,0), (-1,-1), 5), ('RIGHTPADDING', (0,0), (-1,-1), 5),
          ('LINEBELOW', (0,0), (-1,-2), 0.4, RULE)]
    if header:
        st += [('BACKGROUND', (0,0), (-1,0), PANEL),
               ('LINEBELOW', (0,0), (-1,0), 0.8, colors.HexColor('#b9bdc4'))]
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
        canv.drawString(MX, 11*mm, 'Scalp Levels (clone) - user manual')
        canv.drawRightString(PW - MX, 11*mm, str(doc.page))
        canv.setStrokeColor(RULE); canv.setLineWidth(0.5)
        canv.line(MX, 14.5*mm, PW - MX, 14.5*mm)
    canv.restoreState()


def build():
    doc = BaseDocTemplate(OUT, pagesize=A4, title='Scalp Levels - User Manual',
                          author='Scalp Levels', subject='How to read and trade the Scalp Levels indicator',
                          leftMargin=MX, rightMargin=MX, topMargin=MY, bottomMargin=MY+6*mm)
    frame = Frame(MX, MY + 6*mm, PW - 2*MX, PH - MY - MY - 6*mm, id='f', showBoundary=0)
    doc.addPageTemplates([PageTemplate(id='p', frames=[frame], onPage=on_page)])
    s = []
    A = s.append

    # ---------------------------------------------------------------- cover
    A(Spacer(1, 30*mm))
    A(Paragraph('Scalp Levels', S('t', 40, 44, 'DJB')))
    A(Paragraph('<font color="#9a6410">user manual</font>', S('t2', 20, 26, 'DJB')))
    A(Spacer(1, 7*mm))
    A(Rule(0, ACCENT, 2))
    A(Spacer(1, 7*mm))
    A(Paragraph(
        'A TradingView indicator that takes the levels you are given each morning - the A+ Scalp '
        'Setups message, or a trade plan posted in chat - and draws them on the chart, then marks '
        'them as price trades through them.',
        S('ld', 12, 18, color=MUTED)))
    A(Spacer(1, 4*mm))
    A(Paragraph(
        'It predicts nothing. Where nothing was published it computes a ladder and draws it in '
        'grey, so the two can never be confused. That is the one rule worth remembering: '
        '<b>solid means somebody published it, grey means the indicator guessed. Trade the first, '
        'read the second.</b>',
        S('ld2', 12, 18, color=MUTED)))
    A(Spacer(1, 16*mm))
    A(kv_table([
        ['1', 'What it draws, and what each line means'],
        ['2', 'The four setups'],
        ['3', 'Line styles: solid, dashed, grey'],
        ['4', 'Symbols on the chart'],
        ['5', 'Signals: SELL / BUY, warnings, stars'],
        ['6', 'The levels box, and its four markers'],
        ['7', 'Settings'],
        ['8', 'Strategies'],
        ['9', 'Daily workflow and troubleshooting'],
    ], [10, 150]))
    A(PageBreak())

    # ---------------------------------------------------------- 1. what it draws
    A(Paragraph('1 &nbsp; What it draws', H1))
    A(Paragraph('Every horizontal line on the chart is a price somebody published for today. '
                'Nothing is a moving average, and nothing moves during the session.', LEAD))
    A(fig('fig_spy_ladder.png', 174,
          'Figure 1 - SPY on 5m. Eight lines: four green above, four red below. '
          'This is one A+ message rendered.')[0])
    A(Paragraph('Figure 1 - SPY on 5m. Eight lines: four green above, four orange-red below. '
                'That is one A+ message rendered - nothing else.', CAP))
    A(Paragraph('Green lines are upside levels, orange-red are downside. The label on the right '
                'of each line carries the symbol and the exact price, so you never have to read a '
                'level off the axis.', BODY))
    A(Spacer(1, 2*mm))
    A(Table([[Image(FIG % 'fig_spy_labels.png', width=38*mm, height=38*mm*1024/448),
              [Paragraph('Reading a label', H3),
               Paragraph('Each label is <b>symbol + price</b>. The symbol tells you which setup '
                         'the level belongs to; the price is exact to the tick.', BODY),
               Paragraph('Where two levels sit close together, the labels are staggered sideways '
                         'so they do not cover each other. That is why some labels are further '
                         'right than others - it carries no meaning.', BODY),
               Paragraph('When one price belongs to two setups at once, it gets one label with '
                         'both symbols, not two labels stacked.', BODY)]]],
            colWidths=[42*mm, 132*mm], hAlign='LEFT',
            style=TableStyle([('VALIGN', (0,0), (-1,-1), 'TOP'),
                              ('LEFTPADDING', (0,0), (0,0), 0),
                              ('RIGHTPADDING', (0,0), (0,0), 6)])))
    A(Paragraph('Figure 2 - the label column from Figure 1, enlarged.', CAP))
    A(PageBreak())

    # ------------------------------------------------------------- 2. setups
    A(Paragraph('2 &nbsp; The four setups', H1))
    A(Paragraph('The A+ message gives four setups per ticker. Each is one trigger and three '
                'targets. The trigger is the price that puts you in; the targets are where you '
                'take profit.', LEAD))
    A(kv_table([
        [Paragraph('<font color="#00c853" size="13"><b>&#9650;</b></font>', CELL),
         Paragraph('<b>Breakout</b>', CELLB),
         'Price closes <b>above</b> the trigger. The upside is live; targets are above.'],
        [Paragraph('<font color="#ff7043" size="13"><b>&#9660;</b></font>', CELL),
         Paragraph('<b>Breakdown</b>', CELLB),
         'Price closes <b>below</b> the trigger. The downside is live; targets are below.'],
        [Paragraph('<font color="#ff5252" size="13"><b>&#10005;</b></font>', CELL),
         Paragraph('<b>Rejection</b>', CELLB),
         'A wick <b>reaches</b> the trigger but the candle body closes back under it. '
         'Sellers defended the level. Off by default.'],
        [Paragraph('<font color="#00acc1" size="13"><b>&#8635;</b></font>', CELL),
         Paragraph('<b>Bounce</b>', CELLB),
         'A wick reaches down to the trigger but the body closes back above it. '
         'Buyers defended the level. Off by default.'],
    ], [10, 30, 134], header=['', 'Setup', 'What has to happen']))
    A(Spacer(1, 3*mm))
    A(panel([Paragraph('Why Rejection and Bounce are off by default', H3),
             Paragraph('The original indicator draws only Breakout and Breakdown. Turning the '
                       'other two on adds four more lines per ticker, and their targets add '
                       'twelve. Switch them on under <b>Levels</b> when you want them; tick '
                       '<b>targets</b> as well to draw their targets too.', BODY)]))
    A(Spacer(1, 5*mm))
    A(Paragraph('Anatomy of one ladder', H2))
    A(Paragraph('Both ladders are built from a single base unit, written <b>u</b>. Every rung is '
                'a multiple of it. This matters because it is how you judge whether a level is '
                'within reach: one daily ATR is about 6.4 u, so a target 8 u away is more than a '
                'normal day\'s range.', BODY))
    A(Ladder())
    A(Paragraph('Figure 3 - the shape every ladder has. The anchor itself is never drawn; it is '
                'only where the two triggers are measured from.', CAP))
    A(PageBreak())

    # -------------------------------------------------------- 3. line styles
    A(Paragraph('3 &nbsp; Line styles', H1))
    A(Paragraph('The style of a line tells you where the number came from. This is the single '
                'most important thing to read on the chart, because it tells you how much to '
                'trust it.', LEAD))
    A(kv_table([
        [Paragraph('<b>Solid, green / red</b>', CELLB),
         'A level somebody published, for today. Exact. Trade it as given.'],
        [Paragraph('<b>Dashed, purple</b>', CELLB),
         'An <b>extra</b> set - a second published source for the same ticker, or the rest of a '
         'trade plan that would not fit four rungs. Also exact, just secondary.'],
        [Paragraph('<b>Dashed, teal</b>', CELLB),
         'A <b>swing</b> plan on a longer horizon. Hidden on 5m and 15m on purpose, shown on '
         '4h and daily.'],
        [Paragraph('<b>Solid, grey</b>', CELLB),
         'Nobody published a level for this ticker, so the indicator computed one. '
         '<b>Treat it as an estimate.</b> The two triggers carry a shaded band around them '
         'showing roughly how far out they can be.'],
    ], [34, 140], header=['Style', 'Meaning']))
    A(Spacer(1, 4*mm))
    A(fig('fig_tsla_dashed.png', 174,
          'Figure 4 - TSLA pre-market. Solid green and red are the published ladder; the dashed '
          'purple lines between and above them are the extra set from a separate trade plan.')[0])
    A(Paragraph('Figure 4 - TSLA pre-market. Solid green and red are the published ladder; the '
                'dashed purple lines are the extra set from a separate trade plan for the same '
                'ticker. Both are real published prices.', CAP))
    A(panel([Paragraph('The grey band is the honest part', H3),
             Paragraph('Computed triggers are drawn as a shaded band rather than a line, because '
                       'that is what they are. Measured against real published ladders the '
                       'computed trigger lands about 0.8 u out on average. The <i>spacing</i> of '
                       'the rungs is reliable; <i>where the pair of triggers sits</i> is not. '
                       'If you are going to trade it, use published levels.', BODY)],
            bg=colors.HexColor('#fdf6e8'), border=colors.HexColor('#e8d9b5')))
    A(PageBreak())

    # ----------------------------------------------------------- 4. symbols
    A(Paragraph('4 &nbsp; Symbols', H1))
    A(Paragraph('Two kinds of symbol appear. Level symbols sit in the price labels on the right '
                'and never move. Event symbols appear on candles as things happen.', LEAD))
    A(Paragraph('On the price labels', H2))
    A(kv_table([
        [Paragraph('<font color="#00c853" size="13"><b>&#9650;</b></font>', CELL), 'An upside level - a Breakout trigger or one of its targets.'],
        [Paragraph('<font color="#ff7043" size="13"><b>&#9660;</b></font>', CELL), 'A downside level - a Breakdown trigger or one of its targets.'],
        [Paragraph('<font color="#ff5252" size="13"><b>&#10005;</b></font>', CELL), 'A Rejection trigger (only when those are switched on).'],
        [Paragraph('<font color="#00acc1" size="13"><b>&#8635;</b></font>', CELL), 'A Bounce trigger (only when those are switched on).'],
        [Paragraph('<font color="#f57c00" size="13"><b>&#9888;</b></font>', CELL),
         'Next to a symbol in the label: that setup is flagged <b>counter-trend</b> in the '
         'message - it runs against the day\'s bias. Smaller size, faster exit.'],
    ], [12, 162], header=['', 'On a price label it means']))
    A(Spacer(1, 4*mm))
    A(Paragraph('On the candles', H2))
    A(kv_table([
        [Paragraph('<font color="#f23645" size="10"><b>SELL</b></font>', CELL),
         'Confluence short. Four things agreed on one 5m candle: RSI under 40, a break of the '
         'opening or afternoon range, price under EMA9, and price under VWAP.'],
        [Paragraph('<font color="#089981" size="10"><b>BUY</b></font>', CELL),
         'The same four agreeing the other way - RSI over 60, price over EMA9 and VWAP.'],
        [Paragraph('<font color="#f57c00" size="13"><b>&#9888;</b></font>', CELL),
         'A wick reached a level and the body closed back off it. A warning, not an entry: '
         'the level held on that touch.'],
        [Paragraph('<font color="#f23645" size="12"><b>&#9660;</b></font> / '
                   '<font color="#089981" size="12"><b>&#9650;</b></font>', CELL),
         'The warning was confirmed within three candles - price actually turned away from the '
         'level. Red down after a sell rejection, green up after a buy one.'],
        [Paragraph('<font color="#f9a825" size="14"><b>&#9733;</b></font>', CELL),
         'A target was reached, or a 10-minute RSI move hit one of its stages. Hover it: the '
         'tooltip names which target and the price.'],
        [Paragraph('<font color="#00c853" size="11"><b>&#9650;</b></font> '
                   '<font color="#00c853" size="9">705.90</font>', CELL),
         'A trigger fired. The label names the setup and lists its three targets in the tooltip.'],
    ], [26, 148], header=['Mark', 'What just happened']))
    A(Spacer(1, 3*mm))
    A(panel([Paragraph('A note on the symbols in this manual', H3),
             Paragraph('The A+ message uses coloured emoji - a cross mark, red triangles, circling '
                       'arrows. This document uses the outline equivalents '
                       '(<font color="#ff5252"><b>&#10005;</b></font> '
                       '<font color="#ff7043"><b>&#9660;</b></font> '
                       '<font color="#00c853"><b>&#9650;</b></font> '
                       '<font color="#00acc1"><b>&#8635;</b></font>) because the PDF fonts do not '
                       'carry colour emoji. On your chart you will see the emoji themselves. '
                       'They mean the same thing.', BODY)]))
    A(PageBreak())

    # ----------------------------------------------------------- 5. signals
    A(Paragraph('5 &nbsp; Signals in action', H1))
    A(fig('fig_pltr_zoom.png', 138,
          'Figure 5 - PLTR. A SELL and a BUY on adjacent candles, a warning triangle where a '
          'wick tested a level, and a star where a target was reached.')[0])
    A(Paragraph('Figure 5 - PLTR, enlarged. A SELL and a BUY on adjacent candles, a warning '
                'triangle where a wick tested a level and the body closed back off it, and a '
                'star where a target was reached.', CAP))
    A(fig('fig_qqq_zoom.png', 138, '')[0])
    A(Paragraph('Figure 6 - QQQ. Two SELL labels, stars beneath where downside targets were '
                'reached, and the shaded "Morning" session box.', CAP))
    A(Paragraph('How a warning differs from a trigger', H2))
    A(Paragraph('This is the distinction that matters most, and it is easy to misread.', BODY))
    A(kv_table([
        ['A candle <b>closes through</b> the level',
         'The setup <b>triggers</b>. A labelled mark appears and the targets are now live.'],
        ['A wick <b>touches</b> the level and the body closes back off it',
         'A <b>warning</b> only. The level held. Nothing has triggered.'],
    ], [62, 112], header=['What price did', 'What you get']))
    A(Spacer(1, 3*mm))
    A(Paragraph('A candle that slices straight through a level is a break, not a rejection - so '
                'it will never give you a warning triangle. Each level warns once per approach, '
                'then stays quiet until price has moved a full ATR away and comes back.', BODY))
    A(Spacer(1, 3*mm))
    A(Paragraph('Each setup fires once per session', H2))
    A(Paragraph('After a trigger fires, the indicator stops looking for it again that day and '
                'starts marking its targets with stars instead. Everything resets at the next '
                'regular session open.', BODY))
    A(Spacer(1, 4*mm))
    A(Paragraph('The bias line', H2))
    A(Paragraph('Bottom right of the chart is the day\'s bias, taken from the message. It changes '
                'at 10:00 New York time, because the message gives two: one for the open and one '
                'for the rest of the day. Green text for bullish, red for bearish, grey for '
                'neutral.', BODY))
    A(PageBreak())

    # -------------------------------------------------------- 6. levels box
    A(Paragraph('6 &nbsp; The levels box', H1))
    A(Paragraph('Settings - <b>Levels</b> - <b>Pasted levels</b>. This is where everything comes '
                'from. Paste the A+ message in exactly as it arrives; the emoji, commas and line '
                'breaks are all handled.', LEAD))
    A(Paragraph('For anything that is not an A+ message - a trade plan posted in chat, levels '
                'read off another indicator - use the simple one-line form:', BODY))
    A(Spacer(1, 1*mm))
    A(panel([Paragraph('TICKER: bull trigger, T1, T2, T3 | bear trigger, T1, T2, T3', MONO)],
            bg=colors.HexColor('#f7f4ee')))
    A(Spacer(1, 4*mm))
    A(Paragraph('The four markers', H2))
    A(Paragraph('A character in front of a line changes what that line means. This is how one '
                'ticker can carry several sources at once without them blurring together.', BODY))
    A(kv_table([
        [Paragraph('<b>(none)</b>', CELLB), 'Published',
         'Solid green / red. The real thing, exact. Always wins over a computed line.'],
        [Paragraph('<b>+</b>', CELLB), 'Extra',
         'Dashed purple, drawn <i>beside</i> whatever else that ticker has rather than instead '
         'of it. For a second source, or the rest of a plan that has more than three targets.'],
        [Paragraph('<b>^</b>', CELLB), 'Swing',
         'Dashed teal. Shown only on 4h and above. Use it for anything on a longer horizon, so '
         'a hundred-point structure stays off your 5m chart.'],
        [Paragraph('<b>~</b>', CELLB), 'Computed',
         'Grey with the uncertainty band. Marks a number you worked out rather than one that was '
         'published, so it can never be mistaken for the real thing.'],
    ], [16, 26, 132], header=['Mark', 'Means', 'How it draws']))
    A(Spacer(1, 4*mm))
    A(panel([Paragraph('The rule that protects your levels', H3),
             Paragraph('A pasted setup <b>always</b> beats a simple line for the same ticker, and '
                       'computed levels only ever appear for a ticker that has nothing pasted at '
                       'all. There is no setting that can override a published level with a '
                       'computed one. If you paste it, it is what you see.', BODY)],
            bg=colors.HexColor('#eef6ef'), border=colors.HexColor('#c3ddc8')))
    A(Spacer(1, 4*mm))
    A(Paragraph('A ticker carrying a swing line splits by timeframe', H2))
    A(Paragraph('Give a ticker a <b>^</b> line and it changes behaviour: the scalp ladder then '
                'draws on 5m and 15m only, and the swing levels on 4h and daily only. Neither '
                'buries the other. A ticker with no <b>^</b> line is unaffected and draws on '
                'every intraday timeframe as before. Both thresholds are settings.', BODY))
    A(PageBreak())

    # ---------------------------------------------------------- 7. settings
    A(Paragraph('7 &nbsp; Settings worth knowing', H1))
    A(Paragraph('Most defaults reproduce the original indicator and are best left alone. These '
                'are the ones you may actually want to change.', LEAD))
    A(kv_table([
        ['Levels source', 'Pasted, compute the rest',
         'Switch to <b>Pasted only</b> to suppress every grey ladder and show nothing where '
         'nothing was published.'],
        ['Use Rejection / Bounce setups', 'off',
         'Adds the other two setups per ticker. Tick <b>targets</b> too for their targets.'],
        ['Scalp levels stop above', '15 min',
         'Only applies to a ticker that also has a <b>^</b> line.'],
        ['Swing levels show from', '240 min',
         'Lower it to 60 to see swing levels on the 1h as well.'],
        ['Warn on', 'Setup triggers',
         'Triggers only, or every drawn level. With sixteen prices on the chart and only four '
         'triggers, the second setting is most of the clutter.'],
        ['Show (warnings)', 'Latest level',
         'Keeps only the markers of the level tested most recently, like the original. '
         '<b>All today</b> accumulates.'],
        ['Shade computed triggers', '0.8 u',
         'Width of the grey uncertainty band. Set it to 0 for plain lines.'],
        ['Current session only', 'on',
         'Clears labels and stars at each session open. Untick to keep the history.'],
        ['Price labels: bars right', '12',
         'How far right of the last candle the labels sit.'],
        ['Calibration', 'off',
         'Shows, top right, what <b>u</b> and which multiples the pasted levels actually imply. '
         'Useful for checking a plan you typed in by hand.'],
    ], [38, 28, 108], header=['Setting', 'Default', 'What it does']))
    A(PageBreak())

    # --------------------------------------------------------- 8. strategies
    A(Paragraph('8 &nbsp; Strategies', H1))
    A(Paragraph('The indicator marks what happened. These are the ways the marks are normally '
                'traded - read them as the conventions behind the tool, not as advice.', LEAD))

    A(Paragraph('Breakout and Breakdown - the main two', H2))
    A(Paragraph('Wait for a <b>candle close</b> through the trigger, not a touch. Enter on the '
                'close or the retest. First target is roughly 1.2 u away, second exactly 1 u '
                'past that, third much further. Scale out: take something at T1, move the stop '
                'to break-even, let the rest run to T2. T3 is a structural level and is reached '
                'far less often than the first two.', BODY))

    A(Paragraph('Rejection and Bounce - fading the level', H2))
    A(Paragraph('These are the opposite trade: the level <i>holds</i>. A wick into the trigger '
                'with the body closing back off it says the level was defended. The entry is the '
                'close of that candle, the stop just past the wick. These fire more often than '
                'breaks and are smaller trades.', BODY))

    A(Paragraph('Using the warning triangle', H2))
    A(Paragraph('A warning is not an entry. It says a level was tested and held on that touch. '
                'Its value is as a <b>filter</b>: a long into a level that has just warned twice '
                'is a long into proven supply. Wait for the confirmation arrow, or for a close '
                'through, before acting.', BODY))

    A(Paragraph('Confluence SELL / BUY', H2))
    A(Paragraph('These need four conditions on one 5m candle, so they are rare - often none in a '
                'session. Treated as a timing signal rather than a level: a SELL that prints '
                'right under a Breakdown trigger is the two sources agreeing, and that is the '
                'setup worth sizing into.', BODY))

    A(Paragraph('Respect the bias, and the counter-trend flag', H2))
    A(Paragraph('The bias line is the message\'s own read of the day. A setup carrying the '
                '<font color="#f57c00"><b>&#9888;</b></font> counter-trend flag is one the author '
                'expects to work against that bias - it is published so you can take it, but with '
                'smaller size and a faster exit. Trading a counter-trend breakout on a day flagged '
                'bearish is the single most common way to give money back.', BODY))

    A(Spacer(1, 3*mm))
    A(panel([Paragraph('Levels far from the rest of their ladder are deliberate', H3),
             Paragraph('A target twenty units out, or a first target four times further than '
                       'normal, is not a typo - it is a flush target, and they recur. They are '
                       'reached rarely, and when they are, the move is large. Size the expectation '
                       'to the distance, not to the fact that it is listed as T1.', BODY)]))
    A(Spacer(1, 4*mm))
    A(Paragraph('Lines that are not levels', H2))
    A(Paragraph('Your chart may also carry reference lines from the source indicator - previous '
                'day low, pre-market low, opening-range low. They are labelled with their name '
                'rather than a symbol, and they are <b>not</b> part of any ladder. Do not count '
                'them as targets.', BODY))
    A(Spacer(1, 2*mm))
    A(fig('fig_aapl_refs.png', 174, '')[0])
    A(Paragraph('Figure 7 - AAPL. The labels reading "OR 30 Low" and "PrevD Low" are reference '
                'lines, not ladder rungs. Everything with a triangle and a price is a level.', CAP))

    # ------------------------------------------------------- 9. daily workflow
    A(Spacer(1, 5*mm))
    A(Paragraph('9 &nbsp; Daily workflow', H1))
    A(kv_table([
        ['1', 'Before the open, paste the morning\'s A+ message into <b>Pasted levels</b>, '
              'replacing yesterday\'s. Tickers not covered keep whatever they had.'],
        ['2', 'Add any trade plans as simple <b>TICKER:</b> lines, with <b>+</b> for the overflow '
              'targets and <b>^</b> for anything on a swing horizon.'],
        ['3', 'Check the bias line bottom right before taking the first trade.'],
        ['4', 'Trade the solid lines. Treat grey ones as context only.'],
        ['5', 'At 10:00 New York the bias switches to its after-open reading. Re-read it.'],
    ], [8, 166]))
    A(Spacer(1, 6*mm))
    A(Paragraph('Troubleshooting', H1))
    A(kv_table([
        ['Nothing is drawn at all',
         'The chart is on a timeframe the levels do not cover. The ladder is intraday only; if '
         'that ticker has a <b>^</b> line it is also hidden above 15m. Check the timeframe first.'],
        ['A ticker shows grey lines when you pasted levels for it',
         'The ticker symbol in your line does not match the chart. It must match the chart\'s '
         'ticker exactly - an exchange prefix is fine, a different spelling is not.'],
        ['A pasted plan is being ignored',
         'That ticker also has an A+ setup block, and setups always win. Remove the block, or '
         'move the plan to a <b>+</b> line so it draws alongside.'],
        ['Swing levels will not appear',
         'You are below the swing timeframe. Default is 4h.'],
        ['Too many lines',
         'Set <b>Warn on</b> to <i>Setup triggers</i>, <b>Show</b> to <i>Latest level</i>, and '
         'move anything far from price onto a <b>^</b> line.'],
        ['The pre-market anchor is not being used',
         'Extended hours must be on: chart settings, Symbol, Extended trading hours. Without it '
         'the computed ladders fall back to the open, then to the previous close, and are worse.'],
    ], [48, 126], header=['Symptom', 'Cause']))

    doc.build(s)
    print('wrote', OUT, os.path.getsize(OUT), 'bytes')


if __name__ == '__main__':
    build()
