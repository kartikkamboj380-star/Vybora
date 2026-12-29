#!/usr/bin/env python3
"""Generate Vybora branding assets for the README and the marketing site.

Regenerates the crafted assets (logo, banner, feature showcase, social preview)
and the presentation frames for the real device screenshots in this directory.
The `shot-*.png` files are actual captures from a device; the `screen-*.png`
frames add a phone bezel and a REAL DEVICE CAPTURE badge for presentation. The
frame and badge are presentation only — the picture inside is a genuine capture.

Usage:
    python3 assets/generate_branding.py
"""

from __future__ import annotations

import math
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont

ASSETS = Path(__file__).resolve().parent

# Vybora palette (from the app's colors.xml / Theme.kt seed 0xFF927BFF).
INK = (11, 9, 18)          # #0B0912 deep near-black purple
INK_RAISED = (21, 19, 34)  # #15131F
DEEP = (110, 82, 245)      # #6E52F5
PURPLE = (146, 123, 255)   # #927BFF theme seed
BRIGHT = (184, 166, 255)   # #B8A6FF vybora_accent
MINT = (124, 231, 195)     # small accent
WHITE = (255, 255, 255)

FONT_REG = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
FONT_BOLD = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"


def font(path: str, size: int) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(path, size)


def lerp(a: float, b: float, t: float) -> float:
    return a + (b - a) * t


def lerp_color(c1, c2, t):
    return tuple(int(lerp(c1[i], c2[i], t)) for i in range(3))


def vgradient(size: tuple[int, int], top, bottom) -> Image.Image:
    """Vertical gradient using per-row rectangles (no numpy dependency)."""
    w, h = size
    img = Image.new("RGB", size, top)
    draw = ImageDraw.Draw(img)
    for y in range(h):
        draw.line([(0, y), (w, y)], fill=lerp_color(top, bottom, y / max(1, h - 1)))
    return img


def radial_glow(base: Image.Image, center, radius, color, strength: float = 0.9) -> Image.Image:
    """Add a soft blurred circular glow onto a copy of base."""
    img = base.convert("RGBA")
    layer = Image.new("RGBA", img.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    x, y = center
    d.ellipse([x - radius, y - radius, x + radius, y + radius], fill=color + (int(255 * strength),))
    layer = layer.filter(ImageFilter.GaussianBlur(radius * 0.55))
    return Image.alpha_composite(img, layer)


def cubic_bezier(p0, p1, p2, p3, steps: int = 64):
    pts = []
    for i in range(steps + 1):
        t = i / steps
        x = (1 - t) ** 3 * p0[0] + 3 * (1 - t) ** 2 * t * p1[0] + 3 * (1 - t) * t**2 * p2[0] + t**3 * p3[0]
        y = (1 - t) ** 3 * p0[1] + 3 * (1 - t) ** 2 * t * p1[1] + 3 * (1 - t) * t**2 * p2[1] + t**3 * p3[1]
        pts.append((x, y))
    return pts


def draw_v_mark(canvas: Image.Image, box, outer_width: int, inner_width: int,
                outer_grad_top=BRIGHT, outer_grad_bottom=DEEP):
    """Draw the Vybora 'V' silhouette, matching ic_vybora_mark.xml proportions."""
    # The app mark's viewport is 512x512; scale its coordinates into box.
    vx0, vy0, vx1, vy1 = box
    sx = (vx1 - vx0) / 512.0
    sy = (vy1 - vy0) / 512.0

    def S(p):
        return (vx0 + p[0] * sx, vy0 + p[1] * sy)

    # Outer V (stroked with a top->bottom gradient) and inner strokes.
    outer = [S(p) for p in cubic_bezier((115, 142), (158, 193), (190, 329), (256, 378))] + \
            [S(p) for p in cubic_bezier((256, 378), (322, 329), (354, 193), (397, 142))][1:]
    inner_l = [S(p) for p in cubic_bezier((164, 133), (193, 177), (213, 242), (226, 286))]
    inner_r = [S(p) for p in cubic_bezier((348, 133), (319, 177), (299, 242), (286, 286))]

    # Gradient stroke for the outer V: draw it in segments along its length.
    all_pts = outer + inner_l + inner_r
    layer = Image.new("RGBA", canvas.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)

    def stroke_gradient(pts, width, c_top, c_bottom):
        total = 0.0
        seg_lengths = []
        for i in range(len(pts) - 1):
            length = math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1])
            seg_lengths.append(length)
            total += length
        if total == 0:
            return
        acc = 0.0
        for i, length in enumerate(seg_lengths):
            t0 = acc / total
            acc += length
            t1 = acc / total
            color = lerp_color(c_top, c_bottom, (t0 + t1) / 2)
            d.line([pts[i], pts[i + 1]], fill=color + (255,), width=width, joint="curve")
        # Round caps at the endpoints.
        r = width / 2
        for p in (pts[0], pts[-1]):
            d.ellipse([p[0] - r, p[1] - r, p[0] + r, p[1] + r], fill=lerp_color(c_top, c_bottom, 0) + (255,))
        d.ellipse([pts[-1][0] - r, pts[-1][1] - r, pts[-1][0] + r, pts[-1][1] + r],
                  fill=lerp_color(c_top, c_bottom, 1) + (255,))

    stroke_gradient(outer, outer_width, outer_grad_top, outer_grad_bottom)
    stroke_gradient(inner_l, inner_width, BRIGHT, BRIGHT)
    stroke_gradient(inner_r, inner_width, BRIGHT, BRIGHT)

    canvas.alpha_composite(layer)


def text_spaced(draw, xy, text, font_obj, fill, spacing: int = 0, anchor_center_x=None):
    """Draw text with manual letter spacing; optionally center around anchor_center_x."""
    x, y = xy
    if anchor_center_x is not None:
        widths = [draw.textlength(ch, font=font_obj) for ch in text]
        total = sum(widths) + spacing * (len(text) - 1)
        x = anchor_center_x - total / 2
    for ch in text:
        draw.text((x, y), ch, font=font_obj, fill=fill)
        x += draw.textlength(ch, font=font_obj) + spacing


def rounded_bars(draw, x, y, width, height, count, color_a, color_b, max_h, radius):
    """A row of rounded vertical bars (audio waveform / equaliser motif)."""
    gap = width / count
    bar_w = gap * 0.55
    for i in range(count):
        h = max_h * (0.25 + 0.75 * abs(math.sin(i * 1.7 + 0.4)) * (0.6 + 0.4 * math.sin(i * 0.9)))
        bx = x + i * gap + (gap - bar_w) / 2
        grad = lerp_color(color_a, color_b, i / max(1, count - 1))
        draw.rounded_rectangle([bx, y + (max_h - h), bx + bar_w, y + max_h], radius=radius, fill=grad)


# ---------------------------------------------------------------------------
# Logo
# ---------------------------------------------------------------------------

def make_logo() -> None:
    size = 512
    img = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    draw_v_mark(img, (96, 74, 416, 438), outer_width=52, inner_width=18)
    img.save(ASSETS / "logo-mark.png")

    # Wordmark lockup on transparent background (mark + VYBORA).
    w, h = 1200, 240
    img = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    draw_v_mark(img, (40, 36, 216, 204), outer_width=46, inner_width=16)
    d = ImageDraw.Draw(img)
    f = font(FONT_BOLD, 96)
    text_spaced(d, (256, 66), "VYBORA", f, PURPLE, spacing=18)
    img.save(ASSETS / "logo.png")

    # Lockup on the app's splash background for dark contexts.
    bg = Image.new("RGBA", (w, h), INK + (255,))
    bg.alpha_composite(img)
    bg.convert("RGB").save(ASSETS / "logo-dark.png")


# ---------------------------------------------------------------------------
# Banner
# ---------------------------------------------------------------------------

def make_banner() -> None:
    w, h = 1920, 900
    img = vgradient((w, h), (11, 9, 20), (27, 19, 54))
    img = radial_glow(img, (w * 0.82, h * 0.22), 480, DEEP, 0.55)
    img = radial_glow(img, (w * 0.14, h * 0.85), 420, PURPLE, 0.40)
    img = radial_glow(img, (w * 0.5, h * 0.5), 700, (58, 42, 110), 0.5)
    img = img.convert("RGBA")

    # Soft waveform across the bottom (kept low so it never fights the text).
    wave = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    dw = ImageDraw.Draw(wave)
    rounded_bars(dw, 90, h - 96, w - 180, 0, 96, BRIGHT, DEEP, 74, 18)
    wave = wave.filter(ImageFilter.GaussianBlur(0.6))
    img.alpha_composite(wave)

    d = ImageDraw.Draw(img)

    # Logo mark + wordmark, left aligned.
    draw_v_mark(img, (120, 120, 336, 336), outer_width=52, inner_width=18)
    text_spaced(d, (380, 156), "VYBORA", font(FONT_BOLD, 108), WHITE, spacing=20)

    # Pill badge.
    pill_f = font(FONT_BOLD, 34)
    label = "FREE · AD-FREE · GPL-3.0"
    pw = d.textlength(label, font=pill_f) + 76
    d.rounded_rectangle([120, 400, 120 + pw, 476], radius=38,
                        fill=(255, 255, 255, 26), outline=BRIGHT + (140,), width=2)
    d.text((120 + pw / 2, 438), label, font=pill_f, fill=BRIGHT, anchor="mm")

    # Tagline.
    text_spaced(d, (120, 524), "Music without the", font(FONT_BOLD, 92), WHITE, spacing=2)
    text_spaced(d, (120, 632), "interruptions.", font(FONT_BOLD, 92), BRIGHT, spacing=2)

    # Sub lines.
    sub_f = font(FONT_REG, 36)
    d.text((124, 742), "An open-source Android music player.", font=sub_f, fill=(214, 208, 240))
    d.text((124, 790), "Streaming · synced lyrics · offline downloads · your own library", font=sub_f,
           fill=(190, 184, 222))

    img.convert("RGB").save(ASSETS / "banner.png", optimize=True)


# ---------------------------------------------------------------------------
# Feature showcase
# ---------------------------------------------------------------------------

def _feature_icon(d, cx, cy, kind, size, color):
    """Draw a minimal geometric icon for the feature cards."""
    s = size
    r = s * 0.22
    if kind == "wave":
        for i in range(5):
            bh = s * (0.35 + 0.5 * abs(math.sin(i * 1.7)))
            d.rounded_rectangle([cx - s * 0.30 + i * s * 0.15, cy - bh / 2,
                                 cx - s * 0.30 + i * s * 0.15 + s * 0.09, cy + bh / 2],
                                radius=s * 0.045, fill=color)
    elif kind == "lyrics":
        d.rounded_rectangle([cx - s * 0.30, cy - s * 0.26, cx + s * 0.30, cy + s * 0.26],
                            radius=s * 0.08, outline=color, width=int(s * 0.06))
        d.line([(cx - s * 0.16, cy + s * 0.02), (cx - s * 0.02, cy - s * 0.08)], fill=color, width=int(s * 0.07))
        d.line([(cx - s * 0.02, cy - s * 0.08), (cx + s * 0.12, cy + s * 0.02)], fill=color, width=int(s * 0.07))
    elif kind == "download":
        d.line([(cx, cy - s * 0.28), (cx, cy + s * 0.06)], fill=color, width=int(s * 0.09), joint="curve")
        d.polygon([(cx - s * 0.14, cy - s * 0.12), (cx + s * 0.14, cy - s * 0.12), (cx, cy + s * 0.10)], fill=color)
        d.line([(cx - s * 0.26, cy + s * 0.26), (cx + s * 0.26, cy + s * 0.26)], fill=color, width=int(s * 0.09))
    elif kind == "library":
        for i, dx in enumerate((-s * 0.18, 0, s * 0.18)):
            d.rounded_rectangle([cx + dx - s * 0.10, cy - s * 0.26, cx + dx + s * 0.10, cy + s * 0.26],
                                radius=s * 0.05, fill=color)
    elif kind == "equalizer":
        for i in range(5):
            bh = s * (0.25 + 0.55 * ((i * 37) % 5) / 4)
            d.rounded_rectangle([cx - s * 0.30 + i * s * 0.15, cy - bh / 2,
                                 cx - s * 0.30 + i * s * 0.15 + s * 0.09, cy + bh / 2],
                                radius=s * 0.045, fill=color)
    elif kind == "together":
        for dx, dy in ((-s * 0.17, -s * 0.10), (s * 0.17, -s * 0.10), (0, s * 0.16)):
            d.ellipse([cx + dx - s * 0.10, cy + dy - s * 0.10, cx + dx + s * 0.10, cy + dy + s * 0.10],
                      fill=color)
    elif kind == "video":
        d.rounded_rectangle([cx - s * 0.30, cy - s * 0.24, cx + s * 0.30, cy + s * 0.24],
                            radius=s * 0.07, outline=color, width=int(s * 0.06))
        d.polygon([(cx - s * 0.08, cy - s * 0.12), (cx - s * 0.08, cy + s * 0.12), (cx + s * 0.16, cy)], fill=color)
    elif kind == "cast":
        d.rounded_rectangle([cx - s * 0.30, cy - s * 0.20, cx + s * 0.30, cy + s * 0.20],
                            radius=s * 0.07, outline=color, width=int(s * 0.06))
        d.arc([cx - s * 0.16, cy - s * 0.14, cx + s * 0.16, cy + s * 0.16], 200, 340, fill=color, width=int(s * 0.06))
    else:  # shield
        d.polygon([(cx, cy - s * 0.28), (cx + s * 0.24, cy - s * 0.14), (cx + s * 0.24, cy + s * 0.08),
                   (cx, cy + s * 0.28), (cx - s * 0.24, cy + s * 0.08), (cx - s * 0.24, cy - s * 0.14)], fill=color)


def make_feature_showcase() -> None:
    w, h = 1600, 900
    img = vgradient((w, h), (11, 9, 20), (26, 18, 50))
    img = radial_glow(img, (w * 0.85, h * 0.15), 420, DEEP, 0.45)
    img = radial_glow(img, (w * 0.1, h * 0.9), 380, PURPLE, 0.35)
    img = img.convert("RGBA")
    d = ImageDraw.Draw(img)

    # Header.
    draw_v_mark(img, (90, 74, 168, 152), outer_width=26, inner_width=9)
    text_spaced(d, (196, 88), "VYBORA", font(FONT_BOLD, 52), WHITE, spacing=10)
    text_spaced(d, (90, 190), "Everything a music player should have", font(FONT_BOLD, 66), WHITE, spacing=1)
    d.text((92, 278), "Built into the app today — not a roadmap slide.", font=font(FONT_REG, 34), fill=(206, 200, 232))

    features = [
        ("Ad-free streaming", "wave"),
        ("Synced lyrics", "lyrics"),
        ("Offline downloads", "download"),
        ("Your own library", "library"),
        ("Equalizer & DSP", "equalizer"),
        ("Listen Together", "together"),
    ]
    card_w, card_h = 400, 260
    gap_x, gap_y = 36, 36
    x0 = (w - (3 * card_w + 2 * gap_x)) // 2
    y0 = 380
    for i, (label, kind) in enumerate(features):
        col, row = i % 3, i // 3
        x = x0 + col * (card_w + gap_x)
        y = y0 + row * (card_h + gap_y)
        d.rounded_rectangle([x, y, x + card_w, y + card_h], radius=28,
                            fill=(255, 255, 255, 16), outline=(184, 166, 255, 90), width=2)
        _feature_icon(d, x + card_w / 2, y + 86, kind, 96, BRIGHT)
        d.text((x + card_w / 2, y + 176), label, font=font(FONT_BOLD, 36), fill=WHITE, anchor="mm")

    img.convert("RGB").save(ASSETS / "feature-showcase.png", optimize=True)


# ---------------------------------------------------------------------------
# Social preview
# ---------------------------------------------------------------------------

def make_social_preview() -> None:
    w, h = 1280, 640
    img = vgradient((w, h), (11, 9, 20), (27, 19, 54))
    img = radial_glow(img, (w * 0.85, h * 0.2), 380, DEEP, 0.5)
    img = radial_glow(img, (w * 0.12, h * 0.88), 340, PURPLE, 0.4)
    img = img.convert("RGBA")
    wave = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    rounded_bars(ImageDraw.Draw(wave), 70, h - 110, w - 140, 0, 64, BRIGHT, DEEP, 88, 20)
    img.alpha_composite(wave.filter(ImageFilter.GaussianBlur(0.5)))

    d = ImageDraw.Draw(img)
    draw_v_mark(img, (90, 120, 252, 282), outer_width=40, inner_width=14)
    text_spaced(d, (288, 158), "VYBORA", font(FONT_BOLD, 84), WHITE, spacing=14)
    text_spaced(d, (90, 330), "Music without the interruptions.", font(FONT_BOLD, 60), BRIGHT, spacing=1)
    d.text((92, 428), "A free, ad-free, open-source Android music app.", font=font(FONT_REG, 34), fill=(214, 208, 240))
    pill_f = font(FONT_BOLD, 30)
    label = "GET IT ON GITHUB RELEASES"
    pw = d.textlength(label, font=pill_f) + 68
    d.rounded_rectangle([90, 492, 90 + pw, 556], radius=32, fill=DEEP + (255,))
    d.text((90 + pw / 2, 524), label, font=pill_f, fill=WHITE, anchor="mm")
    img.convert("RGB").save(ASSETS / "social-preview.png", optimize=True)


# ---------------------------------------------------------------------------
# Real device screenshots — framed for presentation
# ---------------------------------------------------------------------------

def make_screenshot_frame(shot_path: Path, out_path: Path, caption: str) -> None:
    """Frame a real device capture in a phone bezel with a REAL DEVICE CAPTURE badge.

    The screenshot inside is an actual capture from a device — the frame and badge are pure
    presentation, and are labelled as such so the image can never be mistaken for concept art.
    """
    shot = Image.open(shot_path).convert("RGB")
    screen_w = 640
    scale = screen_w / shot.width
    screen_h = int(shot.height * scale)
    shot = shot.resize((screen_w, screen_h), Image.LANCZOS)

    bezel = 34
    margin = 46
    radius = 84
    outer_w = screen_w + 2 * bezel
    outer_h = screen_h + 2 * bezel
    canvas_w = outer_w + 2 * margin
    canvas_h = outer_h + 2 * margin + 120  # caption strip

    img = vgradient((canvas_w, canvas_h), (14, 11, 24), (30, 22, 56))
    img = radial_glow(img, (canvas_w * 0.8, canvas_h * 0.25), 300, DEEP, 0.35)
    img = img.convert("RGBA")
    d = ImageDraw.Draw(img)

    ox = margin
    oy = margin
    # Drop shadow.
    shadow = Image.new("RGBA", (canvas_w, canvas_h), (0, 0, 0, 0))
    ImageDraw.Draw(shadow).rounded_rectangle(
        [ox + 8, oy + 18, ox + outer_w + 8, oy + outer_h + 8], radius=radius, fill=(0, 0, 0, 160))
    img.alpha_composite(shadow.filter(ImageFilter.GaussianBlur(22)))

    # Bezel.
    d.rounded_rectangle([ox, oy, ox + outer_w, oy + outer_h], radius=radius,
                        fill=(24, 21, 38, 255), outline=BRIGHT + (120,), width=3)
    # Screen.
    sx, sy = ox + bezel, oy + bezel
    d.rounded_rectangle([sx, sy, sx + screen_w, sy + screen_h], radius=radius - 18, fill=(0, 0, 0, 255))
    img.paste(shot, (sx, sy))
    # Screen sheen.
    sheen = Image.new("RGBA", (canvas_w, canvas_h), (0, 0, 0, 0))
    ImageDraw.Draw(sheen).polygon(
        [(sx, sy), (sx + screen_w, sy), (sx + screen_w, sy + screen_h * 0.35), (sx, sy + screen_h * 0.55)],
        fill=(255, 255, 255, 22))
    img.alpha_composite(sheen.filter(ImageFilter.GaussianBlur(40)))

    # REAL DEVICE CAPTURE badge.
    badge_f = font(FONT_BOLD, 26)
    badge = "REAL DEVICE CAPTURE"
    bw = d.textlength(badge, font=badge_f) + 52
    d.rounded_rectangle([ox, oy + outer_h + 34, ox + bw, oy + outer_h + 78], radius=22,
                        fill=DEEP + (235,))
    d.text((ox + bw / 2, oy + outer_h + 56), badge, font=badge_f, fill=WHITE, anchor="mm")
    # Caption.
    d.text((ox + outer_w / 2, oy + outer_h + 108), caption, font=font(FONT_BOLD, 34),
           fill=BRIGHT, anchor="mm")

    img.convert("RGB").save(out_path, optimize=True)


def make_screenshot_frames() -> None:
    jobs = [
        ("shot-home.png", "screen-home.png", "Home"),
        ("shot-nowplaying.png", "screen-nowplaying.png", "Now Playing"),
        ("shot-library.png", "screen-library.png", "Library"),
        ("shot-playlist.png", "screen-playlist.png", "Playlist"),
    ]
    for src, dst, caption in jobs:
        make_screenshot_frame(ASSETS / src, ASSETS / dst, caption)


def main() -> None:
    make_logo()
    make_banner()
    make_feature_showcase()
    make_social_preview()
    make_screenshot_frames()
    for p in sorted(ASSETS.glob("*.png")):
        print(f"{p.name}: {p.stat().st_size / 1024:.0f} KiB")


if __name__ == "__main__":
    main()
