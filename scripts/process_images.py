"""
Simply copies original images from 'new images' folder to public/images/products
with clean names. No processing - originals as-is.
The Gemini watermark (tiny star in bottom-right corner) will be naturally
hidden by CSS object-fit:cover when the card zooms in on the food.
"""
import os
import shutil

RENAME_MAP = {
    "crunch burger 299rs.png":                     "crunch-burger.png",
    "double crunch burger 449.png":                "double-crunch.png",
    "spicy crunch burger 399.png":                 "spicy-crunch.png",
    "spicy inferno 449rs.png":                     "spicy-inferno.png",
    "double spicy inferno 599rs.png":              "double-spicy-inferno.png",
    "double spicy crunch burger 499rs.png":        "double-spicy-crunch.png",
    "prime smash beef burger-rs649.png":           "prime-smash-beef.png",
    "double prime smash beef burger 799.png":      "double-prime-smash-beef.png",
    "spicly beast beef burger-rs699.png":          "spicy-beast.png",
    "double spicy beast beef burger 849rs.png":    "double-spicy-beast.png",
    "grill beef burger 649rs.png":                 "grill-beef.png",
    "double grill beef burger 799rs.png":          "double-grill-beef.png",
    "flery fusion wrap 449.png":                   "fiery-fusion-wrap.png",
    "classy zinger wrap 399rs.png":                "classic-zinger-wrap.png",
    "reg french fries 149.png":                    "fries-regular.png",
    "medium french fries rs 180.png":              "fries-medium.png",
    "large french fries 230.png":                  "fries-large.png",
    "masala fries reg 180rs.png":                  "masala-fries-regular.png",
    "masala fries medium 210.png":                 "masala-fries-medium.png",
    "masala fries large 260.png":                  "masala-fries-large.png",
    "loaded fries 449.png":                        "loaded-fries.png",
    "fiery bites 9pcs 349 and 6 pcs 250.png":     "fiery-bites.png",
}

INPUT_DIR  = r"E:\PROJECTS\Grasio\Images\new images"
OUTPUT_DIR = r"E:\PROJECTS\Grasio\public\images\products"

os.makedirs(OUTPUT_DIR, exist_ok=True)

done = 0
for src_name, dst_name in RENAME_MAP.items():
    src = os.path.join(INPUT_DIR, src_name)
    dst = os.path.join(OUTPUT_DIR, dst_name)
    if os.path.exists(src):
        shutil.copy2(src, dst)
        print(f"  COPIED  {src_name}  ->  {dst_name}")
        done += 1
    else:
        print(f"  SKIP (not found): {src_name}")

print(f"\nDone! {done} files copied.")
