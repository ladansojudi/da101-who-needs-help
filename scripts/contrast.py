# WCAG AA contrast check for the colours of the plain JavaScript version.
# Run: python3 scripts/contrast.py < scripts/contrast-pairs.txt
# Each line: name | text or part colour | background | needed ratio (4.5 text, 3 large text or UI parts)
def rgb(h):h=h.lstrip('#');return [int(h[i:i+2],16)/255 for i in (0,2,4)]
def blend(fg,a,bg):return '#'+''.join('%02x'%round((a*f+(1-a)*b)*255) for f,b in zip(rgb(fg),rgb(bg)))
def L(h):return sum(w*((c/12.92) if c<=.03928 else ((c+.055)/1.055)**2.4) for w,c in zip((.2126,.7152,.0722),rgb(h)))
def cr(a,b):x,y=sorted([L(a),L(b)],reverse=True);return (x+.05)/(y+.05)
import sys
pairs=[l.split('|') for l in sys.stdin.read().strip().split('\n')]
for name,fg,bg,need in pairs:
    r=cr(fg.strip(),bg.strip());print(f"{'OK  ' if r>=float(need) else 'FAIL'} {r:5.2f} (need {need.strip()}) {name.strip()}")
