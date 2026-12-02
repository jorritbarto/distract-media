import sys, math, subprocess, os
from PIL import Image, ImageDraw, ImageFont, ImageFilter

W, H, FPS = 1080, 1920, 30
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "assets", "screens") + "/"
OUT = os.environ.get("DM_OUT", "/tmp/dm_out") + "/"
os.makedirs(OUT, exist_ok=True)

BG = (248, 244, 239)
NIGHT = (24, 20, 18)
INK = (30, 26, 23)
ACC = (217, 104, 74)
MUTED = (120, 110, 102)
FONT_B = os.path.join(ROOT, "assets", "fonts", "InterDisplay-Bold.otf")
FONT_X = os.path.join(ROOT, "assets", "fonts", "InterDisplay-ExtraBold.otf")
FONT_S = os.path.join(ROOT, "assets", "fonts", "InterDisplay-SemiBold.otf")
FONT_M = os.path.join(ROOT, "assets", "fonts", "InterDisplay-Medium.otf")


def clamp(x, a=0.0, b=1.0):
    return max(a, min(b, x))


def ease_out(t):
    t = clamp(t)
    return 1 - (1 - t) ** 3


def ease_in_out(t):
    t = clamp(t)
    return 3 * t * t - 2 * t * t * t


def ease_back(t, s=1.6):
    t = clamp(t) - 1
    return t * t * ((s + 1) * t + s) + 1


def prog(t, start, dur):
    return clamp((t - start) / dur)


# ---------- text ----------
_cache = {}


def text_img(txt, size, color, font=FONT_B):
    key = (txt, size, color, font)
    if key in _cache:
        return _cache[key]
    f = ImageFont.truetype(font, size)
    l, tp, r, b = f.getbbox(txt)
    im = Image.new("RGBA", (r - l + 8, int(size * 1.25)), (0, 0, 0, 0))
    ImageDraw.Draw(im).text((4 - l, int(size * 0.1)), txt, font=f, fill=color)
    _cache[key] = im
    return im


def wrap(txt, size, font, maxw):
    f = ImageFont.truetype(font, size)
    words, lines, cur = txt.split(" "), [], ""
    for w_ in words:
        test = (cur + " " + w_).strip()
        if f.getlength(test) <= maxw or not cur:
            cur = test
        else:
            lines.append(cur)
            cur = w_
    lines.append(cur)
    return lines


def paste_alpha(base, im, xy, alpha):
    if alpha <= 0:
        return
    if alpha < 1:
        im = im.copy()
        a = im.getchannel("A").point(lambda v: int(v * alpha))
        im.putalpha(a)
    base.alpha_composite(im, (int(xy[0]), int(xy[1])))


def headline(base, t, blocks, top=230, start=0.15, stagger=0.22, center=True, maxw=940, starts=None, alpha=1.0):
    """blocks: list of (text, size, color, font). Each wrapped line animates in."""
    lines = []
    for bi, (txt, size, color, font) in enumerate(blocks):
        for li, ln in enumerate(wrap(txt, size, font, maxw)):
            st = (starts[bi] + li * 0.12) if starts else None
            lines.append((ln, size, color, font, st))
    y = top
    for i, (ln, size, color, font, st) in enumerate(lines):
        im = text_img(ln, size, color, font)
        p = ease_out(prog(t, st if st is not None else start + i * stagger, 0.45)) * alpha
        x = (W - im.width) / 2 if center else 70
        paste_alpha(base, im, (x, y + (1 - p) * 40), p)
        y += int(size * 1.12)
    return y


# ---------- phone ----------
def make_phone(name, width=760):
    shot = Image.open(SRC + name).convert("RGBA")
    h = int(shot.height * width / shot.width)
    shot = shot.resize((width, h), Image.LANCZOS)
    rgb = shot.convert("RGB").filter(ImageFilter.UnsharpMask(radius=1.0, percent=45, threshold=2))
    rgb.putalpha(shot.getchannel("A")); shot = rgb
    r = int(width * 0.135)
    bez = 14
    pw, ph = width + 2 * bez, h + 2 * bez
    pad = 70
    canvas = Image.new("RGBA", (pw + 2 * pad, ph + 2 * pad), (0, 0, 0, 0))
    # shadow
    sh = Image.new("RGBA", canvas.size, (0, 0, 0, 0))
    ImageDraw.Draw(sh).rounded_rectangle((pad, pad + 24, pad + pw, pad + ph + 24), r + bez, fill=(60, 35, 20, 70))
    sh = sh.filter(ImageFilter.GaussianBlur(28))
    canvas.alpha_composite(sh)
    ImageDraw.Draw(canvas).rounded_rectangle((pad, pad, pad + pw, pad + ph), r + bez, fill=(28, 26, 26, 255))
    mask = Image.new("L", shot.size, 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, width - 1, h - 1), r, fill=255)
    screen = Image.new("RGBA", shot.size, (0, 0, 0, 0))
    screen.paste(shot, (0, 0), mask)
    canvas.alpha_composite(screen, (pad + bez, pad + bez))
    canvas.info["screen_off"] = (pad + bez, pad + bez)
    canvas.info["scale"] = width / Image.open(SRC + name).width
    return canvas


def place_phone(base, phone, t, top=660, enter=0.0, dur=0.6, zoom=1.0, zoom_center=None, pan=None):
    p = ease_out(prog(t, enter, dur))
    y = top + (1 - p) * 700
    if pan:
        y += pan[2] * ease_in_out(prog(t, pan[0], pan[1]))
    ph = phone
    if zoom != 1.0:
        nw, nh = int(phone.width * zoom), int(phone.height * zoom)
        big = phone.info.get("big")
        ph = big.resize((nw, nh), Image.LANCZOS) if big is not None else phone.resize((nw, nh), Image.LANCZOS)
    x = (W - ph.width) / 2
    yy = y - 70 * zoom
    if zoom_center is not None:
        # keep a screen point (in phone canvas px at zoom 1) fixed relative to its zoom-1 position
        cx, cy = zoom_center
        x = (W - phone.width) / 2 + cx - cx * zoom
        yy = (y - 70) + cy - cy * zoom
    paste_alpha(base, ph, (x, yy), min(1.0, p * 1.6))
    return x, yy


def ripple(base, center, t, start, color=ACC):
    p = prog(t, start, 0.55)
    if p <= 0 or p >= 1:
        return
    r = 20 + 70 * ease_out(p)
    a = int(150 * (1 - p))
    lay = Image.new("RGBA", base.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(lay)
    cx, cy = center
    d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=color + (int(a * 0.45),), outline=color + (a,), width=6)
    dot = 34 * (1 - 0.3 * p)
    d.ellipse((cx - dot, cy - dot, cx + dot, cy + dot), fill=(255, 255, 255, int(170 * (1 - p))))
    base.alpha_composite(lay)


def pill(base, txt, t, start, y, size=44, fg=(255, 255, 255), bg=ACC):
    p = ease_back(prog(t, start, 0.5))
    if p <= 0:
        return
    im = text_img(txt, size, fg, FONT_S)
    pw, ph = im.width + 70, int(size * 1.9)
    lay = Image.new("RGBA", (pw, ph), (0, 0, 0, 0))
    ImageDraw.Draw(lay).rounded_rectangle((0, 0, pw - 1, ph - 1), ph // 2, fill=bg + (255,))
    lay.alpha_composite(im, ((pw - im.width) // 2, (ph - im.height) // 2 + 2))
    s = max(0.01, p)
    lay = lay.resize((max(1, int(pw * s)), max(1, int(ph * s))), Image.BILINEAR)
    paste_alpha(base, lay, ((W - lay.width) / 2, y + (ph - lay.height) / 2), clamp(p))


# ---------- scenes ----------
ICON = Image.open(os.path.join(ROOT, "assets", "icon.png")).convert("RGBA")


def rounded_icon(size):
    ic = ICON.resize((size, size), Image.LANCZOS)
    m = Image.new("L", (size, size), 0)
    ImageDraw.Draw(m).rounded_rectangle((0, 0, size - 1, size - 1), int(size * 0.225), fill=255)
    out = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    out.paste(ic, (0, 0), m)
    return out


ICON_BIG = rounded_icon(300)


def fade_to(base, color, a):
    if a <= 0:
        return
    lay = Image.new("RGBA", base.size, color + (int(255 * clamp(a)),))
    base.alpha_composite(lay)


def s_hook(t, D):
    base = Image.new("RGBA", (W, H), NIGHT + (255,))
    clock = text_img("23:47", 300, (255, 255, 255), FONT_X)
    p = ease_out(prog(t, 0.05, 0.5))
    paste_alpha(base, clock, ((W - clock.width) / 2, 560 + (1 - p) * 40), p)
    lines = [("You were going", (200, 190, 182)), ("to sleep", (255, 255, 255)), ("an hour ago.", ACC)]
    y = 980
    for i, (ln, c) in enumerate(lines):
        im = text_img(ln, 84, c, FONT_B)
        q = ease_out(prog(t, [1.6, 2.0, 3.3][i], 0.45))
        paste_alpha(base, im, ((W - im.width) / 2, y + (1 - q) * 30), q)
        y += 100
    return base


def s_guilt(t, D):
    base = Image.new("RGBA", (W, H), NIGHT + (255,))
    switch = 0.15 + 3.86
    a1 = 1 - prog(t, switch - 0.35, 0.3)
    if a1 > 0:
        headline(base, t, [("Another hour gone.", 100, (255, 255, 255), FONT_X), ("That heavy feeling again.", 74, (200, 190, 182), FONT_B)],
                 top=720, starts=[0.2, 1.7], alpha=a1)
    if t >= switch - 0.05:
        headline(base, t, [("It\u2019s not your willpower.", 84, ACC, FONT_X), ("These apps are built to keep you scrolling.", 74, (255, 255, 255), FONT_B)],
                 top=700, starts=[switch + 0.05, switch + 2.0], maxw=900)
    fade_to(base, BG, prog(t, D - 0.35, 0.35))
    return base


def s_brand(t, D):
    base = Image.new("RGBA", (W, H), BG + (255,))
    p = ease_back(prog(t, 0.0, 0.6))
    s = max(0.01, p)
    ic = ICON_BIG.resize((max(1, int(300 * s)), max(1, int(300 * s))), Image.BILINEAR)
    paste_alpha(base, ic, ((W - ic.width) / 2, 560 + (300 - ic.height) / 2), clamp(p * 1.5))
    name = text_img("Distract", 128, INK, FONT_X)
    q = ease_out(prog(t, 0.35, 0.45))
    paste_alpha(base, name, ((W - name.width) / 2, 920 + (1 - q) * 30), q)
    y = 1100
    for i, ln in enumerate(["Put the pause back,", "before the scroll begins."]):
        im = text_img(ln, 66, ACC if i else MUTED, FONT_B if i else FONT_S)
        q = ease_out(prog(t, [1.4, 2.7][i], 0.45))
        paste_alpha(base, im, ((W - im.width) / 2, y + (1 - q) * 25), q)
        y += 82
    return base


PHONES = {}


def phone(name, zoom_max=1.0):
    if name not in PHONES:
        ph = make_phone(name)
        if zoom_max > 1.0:
            big = make_phone(name, int(760 * zoom_max + 1))
            ph.info["big"] = big
        PHONES[name] = ph
    return PHONES[name]


BAND = Image.new("RGBA", (W, 700), BG + (0,))
for _y in range(700):
    _a = 255 if _y < 560 else int(255 * (1 - (_y - 560) / 140))
    ImageDraw.Draw(BAND).line((0, _y, W, _y), fill=BG + (_a,))


def feature(lines, shot, extras=None, zoom_to=None, zoom_pt=None, pan=None, starts=None):
    def f(t, D):
        base = Image.new("RGBA", (W, H), BG + (255,))
        ph = phone(shot, zoom_to or 1.0)
        z = 1.0
        if zoom_to:
            z = 1.0 + (zoom_to - 1.0) * ease_in_out(prog(t, 1.0, D - 1.0))
        zc = None
        if zoom_pt:
            sc = ph.info["scale"]
            ox, oy = ph.info["screen_off"]
            zc = (ox + zoom_pt[0] * sc, oy + zoom_pt[1] * sc)
        px, py = place_phone(base, ph, t, enter=0.05, zoom=z, zoom_center=zc, pan=pan)
        if pan:
            base.alpha_composite(BAND)
        headline(base, t, lines, starts=starts)
        if extras:
            extras(base, t, D, ph, px, py, z)
        return base
    return f


def screen_pt(ph, px, py, pt, z=1.0):
    sc = ph.info["scale"]
    ox, oy = ph.info["screen_off"]
    return (px + (ox + pt[0] * sc) * z, py + (oy + pt[1] * sc) * z)


def blocknow_extras(base, t, D, ph, px, py, z):
    ripple(base, screen_pt(ph, px, py, (408, 1704)), t, 2.75)
    ripple(base, screen_pt(ph, px, py, (564, 1968)), t, 3.15)
    ripple(base, screen_pt(ph, px, py, (660, 2616)), t, 3.6)


def s_end(live):
    def f(t, D):
        base = Image.new("RGBA", (W, H), BG + (255,))
        p = ease_back(prog(t, 0.0, 0.6))
        s = max(0.01, p)
        ic = ICON_BIG.resize((max(1, int(300 * s)), max(1, int(300 * s))), Image.BILINEAR)
        paste_alpha(base, ic, ((W - ic.width) / 2, 470 + (300 - ic.height) / 2), clamp(p * 1.5))
        name = text_img("Distract", 128, INK, FONT_X)
        q = ease_out(prog(t, 0.3, 0.45))
        paste_alpha(base, name, ((W - name.width) / 2, 830 + (1 - q) * 30), q)
        sub = text_img("Get your evenings back.", 60, MUTED, FONT_S)
        q = ease_out(prog(t, 0.9, 0.45))
        paste_alpha(base, sub, ((W - sub.width) / 2, 1000 + (1 - q) * 25), q)
        pill(base, "Now on the App Store" if live else "Coming soon to iPhone", t, 2.2, 1150, size=50)
        return base
    return f




# ---------- v4/v5 additions ----------
def pop_text(base, txt, size, color, font, t, st, y):
    im = text_img(txt, size, color, font)
    p = ease_back(prog(t, st, 0.35))
    if p <= 0:
        return
    s = max(0.01, p)
    im2 = im.resize((max(1, int(im.width * s)), max(1, int(im.height * s))), Image.BILINEAR)
    paste_alpha(base, im2, ((W - im2.width) / 2, y + (im.height - im2.height) / 2), clamp(p * 1.5))


def s_end4(t, D):
    base = Image.new("RGBA", (W, H), BG + (255,))
    p = ease_back(prog(t, 0.0, 0.45))
    s = max(0.01, p)
    ic = ICON_BIG.resize((max(1, int(300 * s)), max(1, int(300 * s))), Image.BILINEAR)
    paste_alpha(base, ic, ((W - ic.width) / 2, 470 + (300 - ic.height) / 2), clamp(p * 1.5))
    name = text_img("Distract", 128, INK, FONT_X)
    q = ease_out(prog(t, 0.2, 0.35))
    paste_alpha(base, name, ((W - name.width) / 2, 830 + (1 - q) * 30), q)
    sub = text_img("Screen Time + app blocker in one", 56, MUTED, FONT_S)
    q = ease_out(prog(t, 0.4, 0.35))
    paste_alpha(base, sub, ((W - sub.width) / 2, 1000 + (1 - q) * 25), q)
    pill(base, "Free on the App Store", t, 2.0, 1150, size=50)
    return base


def render_fn(fn, D, path):
    n = int(round(D * FPS))
    tmp = path + ".part.mp4"
    cmd = ["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS),
           "-i", "-", "-c:v", "libx264", "-crf", "14", "-preset", "slow", "-tune", "stillimage", "-profile:v", "high", "-pix_fmt", "yuv420p", "-r", str(FPS), tmp]
    pr = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    for i in range(n):
        pr.stdin.write(fn(i / FPS, D).convert("RGB").tobytes())
    pr.stdin.close()
    if pr.wait() != 0:
        raise RuntimeError("ffmpeg failed for " + path)
    os.replace(tmp, path)
