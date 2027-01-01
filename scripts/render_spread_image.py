"""Compose a dark-linen Rider-Waite Tarot spread + reading sheet image for Zalo chat."""
import json
import os
import sys
from PIL import Image, ImageDraw, ImageFont

FONT_CANDIDATES = [
    r"C:\Windows\Fonts\segoeui.ttf",
    r"C:\Windows\Fonts\arial.ttf",
    r"C:\Windows\Fonts\tahoma.ttf",
    "/system/fonts/Roboto-Regular.ttf",
    "/system/fonts/NotoSans-Regular.ttf",
    "/system/fonts/DroidSans.ttf",
]
FONT_BOLD_CANDIDATES = [
    r"C:\Windows\Fonts\segoeuib.ttf",
    r"C:\Windows\Fonts\arialbd.ttf",
    r"C:\Windows\Fonts\tahomabd.ttf",
    "/system/fonts/Roboto-Bold.ttf",
    "/system/fonts/Roboto-Regular.ttf",
    "/system/fonts/NotoSans-Bold.ttf",
]


def load_font(candidates, size):
    for p in candidates:
        if os.path.exists(p):
            try:
                return ImageFont.truetype(p, size)
            except Exception:
                pass
    try:
        return ImageFont.load_default(size=size)
    except TypeError:
        return ImageFont.load_default()


def wrap_text(draw, text, font, max_width):
    lines = []
    for para in str(text or "").splitlines():
        p = para.strip()
        if not p:
            lines.append("")
            continue
        words = p.split()
        cur = ""
        for w in words:
            trial = w if not cur else f"{cur} {w}"
            bbox = draw.textbbox((0, 0), trial, font=font)
            if (bbox[2] - bbox[0]) <= max_width:
                cur = trial
            else:
                if cur:
                    lines.append(cur)
                cur = w
        if cur:
            lines.append(cur)
    return lines


def render_spread(spec_path: str, out_path: str):
    with open(spec_path, "r", encoding="utf-8") as f:
        spec = json.load(f)

    cards = spec.get("cards", [])
    cards_dir = spec["cardsDir"]
    title = spec.get("title", "Trải bài Tarot · Arcana Việt")
    subtitle = spec.get("subtitle", "")
    profile_line = spec.get("profileLine", "")
    sections = spec.get("sections", [])

    n = len(cards)
    if n == 0:
        raise ValueError("No cards in spec")

    cols = 1 if n == 1 else (3 if n <= 3 else 5)
    rows = (n + cols - 1) // cols

    card_w, card_h = (280, 476) if cols <= 3 else (220, 374)
    pad_x, pad_y = 36, 30
    cell_w = card_w + 30
    label_top_h = 34
    label_bot_h = 56
    cell_h = label_top_h + card_h + label_bot_h

    canvas_w = max(920, pad_x * 2 + cols * cell_w)

    # Measure text blocks cleanly before creating final canvas
    tmp_img = Image.new("RGB", (canvas_w, 200), (20, 18, 16))
    m_draw = ImageDraw.Draw(tmp_img)

    f_title = load_font(FONT_BOLD_CANDIDATES, 28)
    f_sub = load_font(FONT_CANDIDATES, 17)
    f_pos = load_font(FONT_CANDIDATES, 15)
    f_name = load_font(FONT_BOLD_CANDIDATES, 18)
    f_sec_head = load_font(FONT_BOLD_CANDIDATES, 19)
    f_body = load_font(FONT_CANDIDATES, 17)

    text_max_w = canvas_w - pad_x * 2 - 20
    header_lines = wrap_text(m_draw, title, f_title, text_max_w)
    sub_lines = wrap_text(m_draw, subtitle, f_sub, text_max_w) if subtitle else []
    prof_lines = wrap_text(m_draw, profile_line, f_sub, text_max_w) if profile_line else []

    header_h = 26 + len(header_lines) * 34 + (len(sub_lines) * 24 + 4 if sub_lines else 0) + (len(prof_lines) * 24 + 6 if prof_lines else 0) + 14

    rendered_sections = []
    notes_h = 0
    if sections:
        notes_h += 24
        for sec in sections:
            sec_title = str(sec.get("heading", "")).strip()
            sec_body = str(sec.get("body", "")).strip()
            wrapped_body = wrap_text(m_draw, sec_body, f_body, text_max_w) if sec_body else []
            rendered_sections.append((sec_title, wrapped_body))
            if sec_title:
                notes_h += 28
            for ln in wrapped_body:
                notes_h += 12 if ln == "" else 24
            notes_h += 14

    canvas_h = header_h + rows * cell_h + notes_h + pad_y
    img = Image.new("RGB", (canvas_w, canvas_h), (20, 18, 16))
    draw = ImageDraw.Draw(img)

    # Subtle outer brass frame
    draw.rectangle([12, 12, canvas_w - 13, canvas_h - 13], outline=(184, 145, 73), width=2)

    y = 26
    for ln in header_lines:
        draw.text((pad_x, y), ln, fill=(235, 226, 210), font=f_title)
        y += 34
    for ln in sub_lines:
        draw.text((pad_x, y), ln, fill=(184, 145, 73), font=f_sub)
        y += 24
    for ln in prof_lines:
        draw.text((pad_x, y), ln, fill=(166, 186, 168), font=f_sub)
        y += 24

    start_x = (canvas_w - cols * cell_w) // 2

    for idx, entry in enumerate(cards):
        r = idx // cols
        c = idx % cols
        cx = start_x + c * cell_w + (cell_w - card_w) // 2
        cy = header_h + r * cell_h + label_top_h

        pos_label = str(entry.get("positionTitle", f"Vị trí {idx + 1}"))
        if len(pos_label) > 28:
            pos_label = pos_label[:27] + "…"
        draw.text((cx, cy - 25), pos_label, fill=(175, 164, 146), font=f_pos)

        card_path = os.path.join(cards_dir, f"{entry['cardId']}.jpg")
        card_img = Image.open(card_path).convert("RGB").resize((card_w, card_h), Image.Resampling.LANCZOS)
        if entry.get("reversed"):
            card_img = card_img.rotate(180)

        draw.rectangle([cx + 4, cy + 5, cx + card_w + 4, cy + card_h + 5], fill=(8, 7, 6))
        img.paste(card_img, (cx, cy))
        draw.rectangle([cx, cy, cx + card_w, cy + card_h], outline=(184, 145, 73), width=2)

        name_vi = str(entry.get("nameVi", entry["cardId"]))
        orient = "Ngược" if entry.get("reversed") else "Xuôi"
        orient_color = (196, 110, 94) if entry.get("reversed") else (111, 163, 141)
        draw.text((cx, cy + card_h + 8), name_vi[:26], fill=(235, 226, 210), font=f_name)
        draw.text((cx, cy + card_h + 32), f"({orient})", fill=orient_color, font=f_pos)

    if rendered_sections:
        y = header_h + rows * cell_h + 10
        draw.line([(pad_x, y), (canvas_w - pad_x, y)], fill=(184, 145, 73), width=1)
        y += 16
        for sec_title, wrapped_body in rendered_sections:
            if sec_title:
                draw.text((pad_x, y), sec_title, fill=(214, 174, 98), font=f_sec_head)
                y += 28
            for ln in wrapped_body:
                if ln == "":
                    y += 12
                else:
                    draw.text((pad_x + 4, y), ln, fill=(228, 220, 206), font=f_body)
                    y += 24
            y += 12

    os.makedirs(os.path.dirname(os.path.abspath(out_path)), exist_ok=True)
    img.save(out_path, format="JPEG", quality=90, optimize=True)


if __name__ == "__main__":
    if len(sys.argv) != 3:
        sys.exit("Usage: render_spread_image.py <spec.json> <out.jpg>")
    render_spread(sys.argv[1], sys.argv[2])
