"""Generate the two section backgrounds as SVG (original artwork, no licensing).

research-bg.svg  : dark analytics-dashboard wall (charts, bars, scatter, network)
education-bg.svg : dark timeline / journey (flowing paths, milestone nodes)

Both are 2400x1200 (wide, for the horizontal parallax) and deterministic.
Usage: python make_bgs.py <output_dir>
"""
import math
import random
import sys
from pathlib import Path

W, H = 2400, 1200
ORANGE = "#f97316"
OUT = Path(sys.argv[1])


def header(defs=""):
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">'
        "<defs>"
        '<radialGradient id="glow" cx="50%" cy="50%" r="50%">'
        f'<stop offset="0" stop-color="{ORANGE}" stop-opacity="0.22"/>'
        f'<stop offset="1" stop-color="{ORANGE}" stop-opacity="0"/></radialGradient>'
        '<pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">'
        '<path d="M48 0H0V48" fill="none" stroke="#ffffff" stroke-opacity="0.045" stroke-width="1"/></pattern>'
        '<filter id="blur"><feGaussianBlur stdDeviation="2.2"/></filter>'
        + defs
        + "</defs>"
        '<rect width="100%" height="100%" fill="#070707"/>'
        '<rect width="100%" height="100%" fill="url(#grid)"/>'
    )


def f(x):
    return f"{x:.1f}"


# ------------------------------------------------------------------ research
def panel(x, y, w, h, kind, rnd):
    s = [
        f'<rect x="{f(x)}" y="{f(y)}" width="{f(w)}" height="{f(h)}" rx="14" '
        'fill="#ffffff" fill-opacity="0.018" stroke="#ffffff" stroke-opacity="0.07"/>'
    ]
    # title bar stubs
    s.append(
        f'<rect x="{f(x+18)}" y="{f(y+16)}" width="{f(w*0.28)}" height="6" rx="3" fill="#ffffff" fill-opacity="0.10"/>'
    )
    s.append(
        f'<rect x="{f(x+18)}" y="{f(y+28)}" width="{f(w*0.16)}" height="4" rx="2" fill="#ffffff" fill-opacity="0.05"/>'
    )
    px, py, pw, ph = x + 18, y + 50, w - 36, h - 68

    if kind == "line":
        for k, (op, col) in enumerate([(0.75, ORANGE), (0.22, "#ffffff")]):
            pts, v = [], rnd.uniform(0.35, 0.65)
            n = 28
            for i in range(n):
                v = min(0.95, max(0.05, v + rnd.uniform(-0.12, 0.12) + (0.012 if k == 0 else 0)))
                pts.append((px + pw * i / (n - 1), py + ph * (1 - v)))
            d = " ".join(f"{f(a)},{f(b)}" for a, b in pts)
            if k == 0:
                area = f"{f(px)},{f(py+ph)} {d} {f(px+pw)},{f(py+ph)}"
                s.append(f'<polygon points="{area}" fill="{ORANGE}" fill-opacity="0.06"/>')
                s.append(f'<polyline points="{d}" fill="none" stroke="{col}" stroke-opacity="0.14" stroke-width="7"/>')
            s.append(f'<polyline points="{d}" fill="none" stroke="{col}" stroke-opacity="{op}" stroke-width="2"/>')
    elif kind == "bars":
        n = rnd.randint(10, 16)
        bw = pw / n * 0.62
        for i in range(n):
            v = rnd.uniform(0.15, 0.95)
            hot = rnd.random() < 0.25
            s.append(
                f'<rect x="{f(px + pw*i/n)}" y="{f(py + ph*(1-v))}" width="{f(bw)}" height="{f(ph*v)}" rx="3" '
                f'fill="{ORANGE if hot else "#ffffff"}" fill-opacity="{0.55 if hot else 0.10}"/>'
            )
    elif kind == "scatter":
        for _ in range(70):
            a = rnd.random()
            cx = px + pw * a
            cy = py + ph * (1 - min(0.95, max(0.05, a * 0.8 + rnd.gauss(0.1, 0.12))))
            hot = rnd.random() < 0.2
            s.append(
                f'<circle cx="{f(cx)}" cy="{f(cy)}" r="{f(rnd.uniform(2, 4.5))}" '
                f'fill="{ORANGE if hot else "#ffffff"}" fill-opacity="{0.6 if hot else 0.16}"/>'
            )
        s.append(
            f'<line x1="{f(px)}" y1="{f(py+ph*0.85)}" x2="{f(px+pw)}" y2="{f(py+ph*0.1)}" '
            f'stroke="{ORANGE}" stroke-opacity="0.45" stroke-width="1.5" stroke-dasharray="6 6"/>'
        )
    elif kind == "donut":
        r = min(pw, ph) * 0.36
        cx, cy = px + pw * 0.32, py + ph / 2
        circ = 2 * math.pi * r
        s.append(f'<circle cx="{f(cx)}" cy="{f(cy)}" r="{f(r)}" fill="none" stroke="#ffffff" stroke-opacity="0.08" stroke-width="16"/>')
        p = rnd.uniform(0.55, 0.8)
        s.append(
            f'<circle cx="{f(cx)}" cy="{f(cy)}" r="{f(r)}" fill="none" stroke="{ORANGE}" stroke-opacity="0.7" '
            f'stroke-width="16" stroke-dasharray="{f(circ*p)} {f(circ)}" transform="rotate(-90 {f(cx)} {f(cy)})"/>'
        )
        for i in range(4):
            yy = py + ph * (0.2 + i * 0.2)
            s.append(f'<rect x="{f(px+pw*0.66)}" y="{f(yy)}" width="{f(pw*rnd.uniform(0.15,0.3))}" height="6" rx="3" fill="#ffffff" fill-opacity="0.10"/>')
    elif kind == "network":
        nodes = [(px + rnd.uniform(0.05, 0.95) * pw, py + rnd.uniform(0.08, 0.92) * ph) for _ in range(16)]
        for i, a in enumerate(nodes):
            for b in nodes[i + 1 :]:
                if math.dist(a, b) < min(pw, ph) * 0.45:
                    s.append(
                        f'<line x1="{f(a[0])}" y1="{f(a[1])}" x2="{f(b[0])}" y2="{f(b[1])}" '
                        'stroke="#ffffff" stroke-opacity="0.09" stroke-width="1"/>'
                    )
        for i, (a, b) in enumerate(nodes):
            hot = i % 5 == 0
            s.append(
                f'<circle cx="{f(a)}" cy="{f(b)}" r="{5 if hot else 3}" '
                f'fill="{ORANGE if hot else "#ffffff"}" fill-opacity="{0.75 if hot else 0.25}"/>'
            )
    elif kind == "kpi":
        for i in range(3):
            cx = px + pw * (i / 3)
            s.append(f'<rect x="{f(cx)}" y="{f(py+ph*0.15)}" width="{f(pw/3-16)}" height="{f(ph*0.32)}" rx="6" fill="{ORANGE if i == 0 else "#ffffff"}" fill-opacity="{0.4 if i == 0 else 0.08}"/>')
            s.append(f'<rect x="{f(cx)}" y="{f(py+ph*0.6)}" width="{f((pw/3-16)*0.7)}" height="6" rx="3" fill="#ffffff" fill-opacity="0.08"/>')
    return "".join(s)


def research(rnd):
    s = [header()]
    s.append('<ellipse cx="1750" cy="260" rx="900" ry="520" fill="url(#glow)"/>')
    s.append('<ellipse cx="450" cy="1050" rx="700" ry="380" fill="url(#glow)" opacity="0.6"/>')
    kinds = ["line", "bars", "scatter", "donut", "network", "kpi"]
    # masonry-ish dashboard wall, 6 columns
    cols = 6
    colw = (W - 60) / cols
    for c in range(cols):
        y = rnd.uniform(-120, 20)
        while y < H:
            h = rnd.choice([220, 260, 300, 340])
            kind = rnd.choice(kinds)
            s.append(panel(30 + c * colw + 12, y, colw - 24, h - 24, kind, rnd))
            y += h
    s.append("</svg>")
    return "".join(s)


# ----------------------------------------------------------------- education
def education(rnd):
    s = [header()]
    s.append('<ellipse cx="1900" cy="300" rx="800" ry="460" fill="url(#glow)"/>')
    s.append('<ellipse cx="300" cy="950" rx="700" ry="420" fill="url(#glow)" opacity="0.9"/><ellipse cx="1200" cy="640" rx="900" ry="320" fill="url(#glow)" opacity="0.5"/>')

    # faint concentric arcs (like rings of growth)
    for i in range(9):
        r = 260 + i * 120
        s.append(
            f'<circle cx="2050" cy="250" r="{r}" fill="none" stroke="#ffffff" '
            f'stroke-opacity="{0.10 - i*0.008:.3f}" stroke-width="1.2"/>'
        )

    # flowing journey paths
    def wave(y0, amp, phase, n=60):
        pts = []
        for i in range(n + 1):
            x = -50 + (W + 100) * i / n
            y = y0 + amp * math.sin(i / n * math.pi * 2.2 + phase) - (i / n) * 220
            pts.append((x, y))
        return pts

    main = wave(820, 120 + 3 * 6, 0.4 + 3 * 0.08)  # same curve as the orange k == 3 path
    for k in range(7):
        pts = wave(820 + (k - 3) * 38, 120 + k * 6, 0.4 + k * 0.08)
        d = "M" + " L".join(f"{f(a)},{f(b)}" for a, b in pts)
        s.append(
            f'<path d="{d}" fill="none" stroke="{ORANGE if k in (3, 5) else "#ffffff"}" '
            f'stroke-opacity="{0.9 if k == 3 else 0.35 if k == 5 else 0.12}" stroke-width="{2.8 if k == 3 else 1.6 if k == 5 else 1.2}"/>'
        )
    d = "M" + " L".join(f"{f(a)},{f(b)}" for a, b in main)
    s.append(f'<path d="{d}" fill="none" stroke="{ORANGE}" stroke-opacity="0.16" stroke-width="14"/>')

    # milestones along the main path
    for i in range(6, len(main) - 3, 9):
        x, y = main[i]
        s.append(f'<circle cx="{f(x)}" cy="{f(y)}" r="22" fill="{ORANGE}" fill-opacity="0.08"/>')
        s.append(f'<circle cx="{f(x)}" cy="{f(y)}" r="7" fill="#070707" stroke="{ORANGE}" stroke-opacity="0.9" stroke-width="2"/>')
        s.append(f'<line x1="{f(x)}" y1="{f(y-26)}" x2="{f(x)}" y2="{f(y-120)}" stroke="#ffffff" stroke-opacity="0.08" stroke-dasharray="3 5"/>')
        s.append(f'<rect x="{f(x-60)}" y="{f(y-150)}" width="120" height="8" rx="4" fill="#ffffff" fill-opacity="0.18"/>')
        s.append(f'<rect x="{f(x-40)}" y="{f(y-136)}" width="80" height="5" rx="2.5" fill="#ffffff" fill-opacity="0.05"/>')

    # scattered stars / dust
    for _ in range(260):
        x, y = rnd.uniform(0, W), rnd.uniform(0, H)
        hot = rnd.random() < 0.08
        s.append(
            f'<circle cx="{f(x)}" cy="{f(y)}" r="{f(rnd.uniform(0.6, 1.8))}" '
            f'fill="{ORANGE if hot else "#ffffff"}" fill-opacity="{rnd.uniform(0.15, 0.6 if hot else 0.3):.2f}"/>'
        )
    s.append("</svg>")
    return "".join(s)


# -------------------------------------------------------------- achievements
def achievements(rnd):
    """A stage spotlight: light rays fanning down from above, rings like a
    medal's rim, a soft podium glow and scattered sparkles."""
    s = [header()]
    cx, cy = 1200, -160  # light source just above the frame
    s.append(f'<ellipse cx="{cx}" cy="80" rx="1100" ry="520" fill="url(#glow)"/>')
    s.append('<ellipse cx="1200" cy="1150" rx="1000" ry="260" fill="url(#glow)" opacity="0.8"/>')

    # light rays
    for i in range(23):
        a = math.radians(30 + i * (120 / 22))
        spread = math.radians(1.6)
        L = 2200
        p1 = (cx + L * math.cos(a - spread), cy + L * math.sin(a - spread))
        p2 = (cx + L * math.cos(a + spread), cy + L * math.sin(a + spread))
        hot = i % 4 == 1
        s.append(
            f'<polygon points="{f(cx)},{f(cy)} {f(p1[0])},{f(p1[1])} {f(p2[0])},{f(p2[1])}" '
            f'fill="{ORANGE if hot else "#ffffff"}" fill-opacity="{0.07 if hot else 0.025}"/>'
        )

    # medal-rim rings centred lower in the frame
    for i in range(7):
        r = 180 + i * 95
        dash = "" if i % 2 else ' stroke-dasharray="2 10"'
        s.append(
            f'<circle cx="1200" cy="760" r="{r}" fill="none" stroke="{ORANGE if i == 1 else "#ffffff"}" '
            f'stroke-opacity="{0.45 if i == 1 else 0.10 - i * 0.008:.3f}" stroke-width="{2 if i == 1 else 1.2}"{dash}/>'
        )

    # four-point sparkles
    def sparkle(x, y, r, op, col):
        d = (f"M{f(x)},{f(y-r)} Q{f(x)},{f(y)} {f(x+r)},{f(y)} Q{f(x)},{f(y)} {f(x)},{f(y+r)} "
             f"Q{f(x)},{f(y)} {f(x-r)},{f(y)} Q{f(x)},{f(y)} {f(x)},{f(y-r)}Z")
        return f'<path d="{d}" fill="{col}" fill-opacity="{op:.2f}"/>'

    for _ in range(46):
        x, y = rnd.uniform(40, W - 40), rnd.uniform(40, H - 40)
        hot = rnd.random() < 0.35
        s.append(sparkle(x, y, rnd.uniform(5, 16), rnd.uniform(0.25, 0.7 if hot else 0.35), ORANGE if hot else "#ffffff"))
    for _ in range(220):
        x, y = rnd.uniform(0, W), rnd.uniform(0, H)
        s.append(f'<circle cx="{f(x)}" cy="{f(y)}" r="{f(rnd.uniform(0.6, 1.6))}" fill="#ffffff" fill-opacity="{rnd.uniform(0.1, 0.3):.2f}"/>')
    s.append("</svg>")
    return "".join(s)


# -------------------------------------------------------------------- skills
def skills(rnd):
    """A constellation: clusters of linked nodes (skills connecting to each
    other), with a few brighter orange hubs."""
    s = [header()]
    s.append('<ellipse cx="600" cy="300" rx="800" ry="460" fill="url(#glow)" opacity="0.8"/>')
    s.append('<ellipse cx="1900" cy="950" rx="800" ry="420" fill="url(#glow)" opacity="0.7"/>')
    hubs = [(420, 360), (1150, 260), (1850, 420), (760, 880), (1500, 860), (2150, 980)]
    nodes = []
    for hx, hy in hubs:
        for _ in range(16):
            a, r = rnd.uniform(0, 2 * math.pi), abs(rnd.gauss(0, 170))
            nodes.append((hx + r * math.cos(a), hy + r * math.sin(a)))
    for i, a in enumerate(nodes):
        for b in nodes[i + 1 :]:
            d = math.dist(a, b)
            if d < 150:
                s.append(f'<line x1="{f(a[0])}" y1="{f(a[1])}" x2="{f(b[0])}" y2="{f(b[1])}" stroke="#ffffff" stroke-opacity="{0.16 * (1 - d / 150):.3f}" stroke-width="1"/>')
    for i in range(len(hubs) - 1):
        (x1, y1), (x2, y2) = hubs[i], hubs[i + 1]
        s.append(f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{ORANGE}" stroke-opacity="0.22" stroke-width="1.4" stroke-dasharray="4 8"/>')
    for x, y in nodes:
        s.append(f'<circle cx="{f(x)}" cy="{f(y)}" r="{f(rnd.uniform(1.5, 3.2))}" fill="#ffffff" fill-opacity="{rnd.uniform(0.25, 0.55):.2f}"/>')
    for x, y in hubs:
        s.append(f'<circle cx="{x}" cy="{y}" r="26" fill="{ORANGE}" fill-opacity="0.10"/>')
        s.append(f'<circle cx="{x}" cy="{y}" r="7" fill="{ORANGE}" fill-opacity="0.85"/>')
    for _ in range(200):
        s.append(f'<circle cx="{f(rnd.uniform(0, W))}" cy="{f(rnd.uniform(0, H))}" r="{f(rnd.uniform(0.5, 1.4))}" fill="#ffffff" fill-opacity="{rnd.uniform(0.08, 0.25):.2f}"/>')
    s.append("</svg>")
    return "".join(s)


OUT.mkdir(parents=True, exist_ok=True)
(OUT / "skills-bg.svg").write_text(skills(random.Random(3)), encoding="utf-8")
(OUT / "research-bg.svg").write_text(research(random.Random(7)), encoding="utf-8")
(OUT / "education-bg.svg").write_text(education(random.Random(11)), encoding="utf-8")
(OUT / "achievements-bg.svg").write_text(achievements(random.Random(5)), encoding="utf-8")
for n in ("research-bg.svg", "education-bg.svg", "achievements-bg.svg"):
    print(n, (OUT / n).stat().st_size, "bytes")
