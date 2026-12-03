"""Grid the 16 style renders with labels; finish pixel-art (downscale+nearest+palette), manga/noir (mono), comic (halftone), psx (dither)."""
import sys, os
from PIL import Image, ImageDraw, ImageFont, ImageOps, ImageFilter
D, OUT = sys.argv[1], sys.argv[2]
ORDER = ["realistic", "stylized", "cartoon", "chibi", "anime", "manga", "comic-book", "noir", "lowpoly", "psx-horror", "voxel", "stop-motion", "hand-painted", "vector", "horror", "pixel-art"]
def post(n, im):
    if n == "pixel-art": return im.resize((im.width // 10, im.height // 10), Image.LANCZOS).quantize(16).convert("RGB").resize(im.size, Image.NEAREST)
    if n == "psx-horror": return im.resize((im.width // 3, im.height // 3)).quantize(48, dither=Image.FLOYDSTEINBERG).convert("RGB").resize(im.size, Image.NEAREST)
    if n in ("manga", "noir"): g = ImageOps.autocontrast(ImageOps.grayscale(im), cutoff=1); return g.convert("RGB")
    if n == "comic-book":
        g = ImageOps.grayscale(im); dots = Image.new("L", im.size, 255); d = ImageDraw.Draw(dots); s = 8
        for y in range(0, im.height, s):
            for x in range(0, im.width, s):
                r = (1 - g.getpixel((x, y)) / 255) * s * 0.55
                if r > 0.5: d.ellipse((x - r, y - r, x + r, y + r), fill=0)
        return Image.composite(im, Image.blend(im, Image.new("RGB", im.size, (20, 20, 30)), 0.35), dots.point(lambda v: 255 if v > 128 else 0))
    if n == "hand-painted": return im.filter(ImageFilter.ModeFilter(7)).filter(ImageFilter.SMOOTH_MORE)
    return im
font = lambda sz: ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", sz) if os.path.exists("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf") else ImageFont.load_default()
W, H, cols = 600, 720, 4; rows = 4; pad = 70
sheet = Image.new("RGB", (W * cols, H * rows + pad + 40), (14, 14, 18)); dr = ImageDraw.Draw(sheet)
dr.text((30, 18), "ONE CHARACTER, 16 STYLES  -  arjun988/blender-skills style skills, rendered in Blender 5.3", font=font(40), fill=(255, 210, 90))
for i, n in enumerate(ORDER):
    p = os.path.join(D, n + ".png")
    if not os.path.exists(p): continue
    im = post(n, Image.open(p).convert("RGB")); x, y = (i % cols) * W, pad + (i // cols) * H; sheet.paste(im, (x, y))
    dr.rectangle((x, y + H - 64, x + W, y + H), fill=(0, 0, 0)); dr.text((x + 20, y + H - 56), n.upper() + "-STYLE" if n != "stop-motion" else "STOP-MOTION-CRAFT-STYLE", font=font(34), fill=(255, 255, 255))
sheet.save(OUT, quality=88); print("sheet", OUT, sheet.size)
