"""Compose the README banner using Coffee Client's existing artwork."""

from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
WIDTH, HEIGHT = 1600, 520
canvas = Image.new("RGB", (WIDTH, HEIGHT))
pixels = canvas.load()
for y in range(HEIGHT):
    for x in range(WIDTH):
        glow = max(0, 1 - ((x - 1280) / 1100) ** 2 - ((y - 250) / 650) ** 2)
        pixels[x, y] = (int(31 + 27 * glow), int(23 + 17 * glow), int(20 + 11 * glow))

draw = ImageDraw.Draw(canvas)
for x, y, size in [(1100, 65, 32), (1480, 340, 48), (1020, 400, 20), (1430, 95, 18)]:
    draw.rectangle((x, y, x + size, y + size), fill="#554034")

fonts = Path("C:/Windows/Fonts")
def font(size, bold=False):
    return ImageFont.truetype(str(fonts / ("segoeuib.ttf" if bold else "segoeui.ttf")), size)

draw.rounded_rectangle((78, 86, 356, 128), radius=21, fill="#493329", outline="#77533b")
draw.text((99, 91), "MINECRAFT, FRESHLY BREWED", font=font(17, True), fill="#e4c4a1")
draw.text((72, 158), "Coffee Client", font=font(94, True), fill="#fff1df")
draw.text((78, 284), "Your next Minecraft session,", font=font(34), fill="#d2bda9")
draw.text((78, 330), "freshly brewed.", font=font(34), fill="#d2bda9")
draw.line((80, 427, 132, 427), fill="#c08b59", width=4)
draw.text((150, 410), "PROFILES  /  MODS  /  MODPACKS", font=font(21, True), fill="#b99c83")

cup = Image.open(ROOT / "assets/coffee-cup.png").convert("RGBA")
ImageDraw.floodfill(cup, (0, 0), (0, 0, 0, 0), thresh=5)
cup.thumbnail((475, 475), Image.Resampling.LANCZOS)
canvas.paste(cup, (1050, 20), cup)
canvas.save(ROOT / "assets/coffee-client-banner.png", optimize=True)
