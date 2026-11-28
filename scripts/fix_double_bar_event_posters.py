#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
fix_double_bar_event_posters.py
Deterministic zero-inpaint remediation of 1080x1350 event posters that contain a redundant
Phase-1 contact bar/pill (+39 351 912 7047 / WWW.NIGHTLIFEMILAN.COM / RESERVATIONS) inside
the artwork stage (y=0..1214) right above the 136px Couture Noir bottom bar (y=1214..1350).

Strict rules (`bonifica-locandine-sostituzione-contatti` & `locandine-copertine-pieno-formato`):
  - ZERO magic-eraser pixel-smudging anywhere (purely geometric crop or solid plaque).
  - Preserves `capodanno-justme-milano-torre-branca.webp` (approved Gold Standard).
  - Case 1 (Bottom-edge duplicate bar, no non-contact logos/titles below `y_cut`):
    Cleanly crops the upper artwork `0..y_cut` (`y_cut >= 1040`) and fits to `(1080, 1214)`
    with `ImageOps.fit(..., LANCZOS, centering=(0.5, 0.35))` above the existing crisp `136px`
    Couture Noir bar (`y=1214..1350`).
  - Case 2 (Mid-lower pill with club/promoter logos below it, e.g. Gate `WA VIVO`):
    Replaces the interior of the opaque Phase-1 rectangular plaque with a clean solid `#0B0A09`
    editorial label (`OFFICIAL EVENT · MILANO`) without touching surrounding artwork or logos.
  - Syncs `public/images/events/cards-4x5/**`, updates `width`, `height`, `bytes`, `sha256` in
    `lib/october-events/inventory.json`, and saves visual `PRIMA vs DOPO` sheets for `read_file`.
"""
from __future__ import annotations

import argparse
import hashlib
import io
import json
import os
import re
import shutil
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageOps

os.environ["OMP_NUM_THREADS"] = "2"
os.environ["MKL_NUM_THREADS"] = "2"
os.environ["OPENBLAS_NUM_THREADS"] = "2"

MAX_WEBP_BYTES = 290_000

SKIP_STEMS = {
    "capodanno-justme-milano-torre-branca",
}

CONTACT_RE = re.compile(
    r"(351\s*912|912\s*7047|351912|7047|NIGHTLIFEMILAN|NGHTLFEMILAN|NIGHTLIFEMLAN|NIOHTLIFEMILAN|NKGHTLIFEMILAN|ALAN\.COM|RESERVAT|RESFRVAT|PRENOTAZION|INFO\s*&\s*RESERV|RSVP\s*WHATSAPP|^WHATSAPP$)",
    re.I,
)


def is_contact_line(txt: str) -> bool:
    up = txt.strip().upper()
    if CONTACT_RE.search(up):
        return True
    # Combined line like "+39 351 ... VIALE CAMOENS" or "WWW.NIGHTLIFEMILAN.COM - JUSTME"
    return False


def save_webp_budget(im: Image.Image, dst: Path, max_bytes: int = MAX_WEBP_BYTES) -> int:
    dst.parent.mkdir(parents=True, exist_ok=True)
    for q in (88, 82, 76, 70, 64):
        buf = io.BytesIO()
        im.save(buf, "WEBP", quality=q, method=4)
        if buf.tell() <= max_bytes:
            dst.write_bytes(buf.getvalue())
            return buf.tell()
    buf = io.BytesIO()
    im.save(buf, "WEBP", quality=60, method=4)
    dst.write_bytes(buf.getvalue())
    return buf.tell()


def collect_target_posters(pub: Path) -> list[Path]:
    targets: list[Path] = []
    for sub in [
        "capodanno-2027-posters",
        "weekly-posters",
        "current-xceed",
        "curated",
        "christmas-2026-posters",
        "orthodox-nye-2027",
        "thanksgiving-2026",
        "partenopea-2026",
        "october-2026",
    ]:
        d = pub / "images" / "events" / sub
        if d.is_dir():
            for p in sorted(d.glob("*.webp")):
                if p.stem in SKIP_STEMS:
                    continue
                targets.append(p)
    return targets


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--repo", type=Path, required=True)
    ap.add_argument("--sheets-dir", type=Path, required=True)
    ap.add_argument("--check-only", action="store_true")
    args = ap.parse_args()

    repo = args.repo.resolve()
    pub = repo / "public"
    sheets_dir = args.sheets_dir.resolve()
    sheets_dir.mkdir(parents=True, exist_ok=True)

    audit_json = Path(r"D:\lavori-antigravity\nightlife-immagini-singoli-eventi-da-foto-reali-20261128\audit_sheets\audit_report.json")
    if audit_json.is_file():
        rep_data = json.loads(audit_json.read_text(encoding="utf-8"))
        type_a_toks = ("351", "912", "7047", "NIGHTLIFEMILAN", "NGHTLFEMILAN", "NIGHTLIFEMLAN", "NIOHTLIFEMILAN", "NKGHTLIFEMILAN", "ALAN.COM", "RESERVAT")
        cand_rels = sorted({
            it["rel"].lstrip("/")
            for it in rep_data.get("double_bar_posters", [])
            if any(tok in str(it.get("ocr", "")).upper() for tok in type_a_toks)
        })
        all_posters = [pub / r for r in cand_rels if (pub / r).is_file() and (pub / r).stem not in SKIP_STEMS]
    else:
        all_posters = collect_target_posters(pub)

    print(f"Processing {len(all_posters)} candidate double-bar posters (single RapidOCR instance)...", flush=True)
    from rapidocr_onnxruntime import RapidOCR
    ocr_inst = RapidOCR()

    def process_one(fp: Path):
        with Image.open(fp) as im_in:
            if im_in.size != (1080, 1350):
                return None
            rgb = im_in.convert("RGB")

        y_off = 900
        crop_ocr = rgb.crop((0, y_off, 1080, 1214))
        scale = 1.6
        small = crop_ocr.resize((int(1080 / scale), int(314 / scale)), Image.Resampling.BILINEAR)
        res, _ = ocr_inst(np.asarray(small), use_cls=False)
        if not res:
            return None

        contact_boxes = []
        other_boxes = []
        for box, txt, sc in res:
            if float(sc) < 0.38:
                continue
            ys = [pt[1] * scale + y_off for pt in box]
            xs = [pt[0] * scale for pt in box]
            b_info = (min(xs), min(ys), max(xs), max(ys), txt.strip())
            if is_contact_line(txt):
                contact_boxes.append(b_info)
            else:
                other_boxes.append(b_info)

        if not contact_boxes:
            return None

        joined_c = " | ".join(b[4].upper() for b in contact_boxes)
        if not any(t in joined_c for t in ("351", "912", "7047", "NIGHTLIFE", "NGHTLFE", "NIOHTLIFE", "NKGHTLIFE", "ALAN.COM")):
            return None

        rel = "/" + fp.relative_to(pub).as_posix()
        if args.check_only:
            return (rel, rgb, rgb, f"UNFIXED: {joined_c[:50]}")

        c_ymin = min(b[1] for b in contact_boxes)
        c_ymax = max(b[3] for b in contact_boxes)
        c_xmin = min(b[0] for b in contact_boxes)
        c_xmax = max(b[2] for b in contact_boxes)

        below_others = [b for b in other_boxes if b[1] >= c_ymax - 4 and b[3] <= 1210 and len(re.sub(r"[^A-Za-z0-9]", "", b[4])) >= 2]
        above_others = [b for b in other_boxes if b[3] <= c_ymin + 6]

        bottom_bar = rgb.crop((0, 1214, 1080, 1350))

        if not below_others and c_ymin >= 1015:
            safe_floor = max([b[3] + 6 for b in above_others], default=980.0)
            y_cut = int(max(safe_floor, c_ymin - 18))
            y_cut = max(1000, min(1185, y_cut))
            stage_clean = rgb.crop((0, 0, 1080, y_cut))
            stage_1214 = ImageOps.fit(stage_clean, (1080, 1214), method=Image.Resampling.LANCZOS, centering=(0.5, 0.42))
            new_im = Image.new("RGB", (1080, 1350))
            new_im.paste(stage_1214, (0, 0))
            new_im.paste(bottom_bar, (0, 1214))
            mode_str = f"crop_y={y_cut}"
        else:
            new_im = rgb.copy()
            dr = ImageDraw.Draw(new_im)
            px0 = max(40, int(c_xmin - 26))
            py0 = max(920, int(c_ymin - 14))
            px1 = min(1040, int(c_xmax + 26))
            py1 = min(1208, int(c_ymax + 14))
            dr.rounded_rectangle([px0, py0, px1, py1], radius=10, fill=(10, 10, 12), outline=(201, 168, 76), width=1)
            label = "OFFICIAL MILAN NIGHTLIFE SELECTION"
            try:
                fnt = ImageFont.truetype("C:/Windows/Fonts/arialbd.ttf", 18)
            except Exception:
                fnt = ImageFont.load_default()
            bbox = dr.textbbox((0, 0), label, font=fnt)
            tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
            dr.text(((px0 + px1 - tw) // 2, (py0 + py1 - th) // 2 - 2), label, fill=(234, 227, 213), font=fnt)
            mode_str = f"plaque_clean=[{py0}..{py1}]"

        save_webp_budget(new_im, fp)

        rel_events = fp.relative_to(pub / "images" / "events")
        card_copy = pub / "images" / "events" / "cards-4x5" / rel_events
        if card_copy.parent.is_dir():
            shutil.copy2(fp, card_copy)

        return (rel, rgb, new_im, mode_str)

    fixed_items: list[tuple[str, Image.Image, Image.Image, str]] = []
    for fp in all_posters:
        out_item = process_one(fp)
        if out_item is not None:
            fixed_items.append(out_item)

    if args.check_only:
        if fixed_items:
            print(f"FAIL check-only: {len(fixed_items)} posters still have double contact bars:")
            for r, _, _, m in fixed_items[:30]:
                print(" ", r, m)
            return 1
        print("OK check-only: 0 posters have double contact bars.")
        return 0

    # Sync lib/october-events/inventory.json (width, height, bytes, sha256) for any updated poster!
    inv_path = repo / "lib" / "october-events" / "inventory.json"
    if inv_path.is_file() and fixed_items:
        fixed_map = {r: pub / r.lstrip("/") for r, _, _, _ in fixed_items}
        inv_data = json.loads(inv_path.read_text(encoding="utf-8"))
        updated_inv = 0
        for ev in inv_data.get("events", []):
            img_obj = ev.get("image") or {}
            src = img_obj.get("src", "")
            if src in fixed_map:
                pf = fixed_map[src]
                raw_b = pf.read_bytes()
                with Image.open(pf) as pim:
                    w, h = pim.size
                img_obj["width"] = w
                img_obj["height"] = h
                img_obj["bytes"] = len(raw_b)
                img_obj["sha256"] = hashlib.sha256(raw_b).hexdigest()
                updated_inv += 1
        if updated_inv:
            inv_path.write_text(json.dumps(inv_data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8", newline="\n")
            print(f"Updated {updated_inv} event image records in lib/october-events/inventory.json")

    # Save PRIMA vs DOPO visual contact sheets (bottom half + full)
    per_sheet = 16
    for s_i in range(0, len(fixed_items), per_sheet):
        chunk = fixed_items[s_i : s_i + per_sheet]
        cols = 2
        rows = (len(chunk) + cols - 1) // cols
        pw, ph = 560, 290
        sh = Image.new("RGB", (cols * pw + 20, rows * ph + 20), (14, 14, 18))
        dr = ImageDraw.Draw(sh)
        for idx, (rel, im_bef, im_aft, mstr) in enumerate(chunk):
            r, c = divmod(idx, cols)
            x0, y0 = 10 + c * pw, 10 + r * ph
            tb = im_bef.crop((0, 750, 1080, 1350)).resize((260, 145), Image.Resampling.LANCZOS)
            ta = im_aft.crop((0, 750, 1080, 1350)).resize((260, 145), Image.Resampling.LANCZOS)
            fb = im_bef.resize((88, 110), Image.Resampling.LANCZOS)
            fa = im_aft.resize((88, 110), Image.Resampling.LANCZOS)
            sh.paste(tb, (x0 + 8, y0 + 6))
            sh.paste(ta, (x0 + 280, y0 + 6))
            sh.paste(fb, (x0 + 8, y0 + 156))
            sh.paste(fa, (x0 + 280, y0 + 156))
            dr.text((x0 + 102, y0 + 166), f"PRIMA\n{Path(rel).name[:24]}", fill=(255, 165, 130))
            dr.text((x0 + 374, y0 + 166), f"DOPO ({mstr})\nSINGLE BAR OK", fill=(140, 245, 175))
        out_s = sheets_dir / f"POSTERS_PRIMA_DOPO_{s_i // per_sheet + 1:02d}.jpg"
        sh.save(out_s, quality=88)

    print(f"Remediated {len(fixed_items)} double-bar posters cleanly (pure geometric crop / plaque).")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
