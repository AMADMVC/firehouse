import glob
import os
import cv2
import numpy as np

# Target red background in BGR: (21, 10, 210) -> RGB (210, 10, 21)
# In HSV, pure red wraps around 0 and 180.
# We use a combination of HSV red-chroma detection + Euclidean distance from (21, 10, 210)
# to produce a smooth, halo-free alpha matte.

frame_paths = sorted(glob.glob("public/frames/*.webp"))
print(f"Processing {len(frame_paths)} frames...")

for path in frame_paths:
    bgr = cv2.imread(path, cv2.IMREAD_COLOR)
    if bgr is None:
        continue

    b = bgr[:, :, 0].astype(np.float32)
    g = bgr[:, :, 1].astype(np.float32)
    r = bgr[:, :, 2].astype(np.float32)

    # Redness score: how much R exceeds max(G, B)
    max_gb = np.maximum(g, b)
    redness = r - max_gb

    # Distance from exact background BGR (21, 10, 210)
    dist = np.sqrt((b - 21.0) ** 2 + (g - 10.0) ** 2 + (r - 210.0) ** 2)

    # Smooth alpha mask:
    # dist < 45 and redness > 70 -> fully transparent (0)
    # dist > 95 or redness < 25 -> fully opaque (255)
    alpha_dist = np.clip((dist - 42.0) / (92.0 - 42.0), 0.0, 1.0)
    alpha_red = np.clip(1.0 - (redness - 30.0) / (85.0 - 30.0), 0.0, 1.0)
    alpha = np.maximum(alpha_dist, alpha_red)

    # Clean up tiny isolated speckles with slight morphological open/close on binary core
    alpha_u8 = (alpha * 255.0).astype(np.uint8)
    alpha_u8 = cv2.GaussianBlur(alpha_u8, (3, 3), 0)

    # Despill: on semi-transparent edge pixels, clamp R so it doesn't exceed max(G, B) + 15
    edge_mask = (alpha_u8 > 0) & (alpha_u8 < 245)
    r_despilled = np.where(edge_mask, np.minimum(r, max_gb + 15.0), r).astype(np.uint8)

    bgra = cv2.merge([bgr[:, :, 0], bgr[:, :, 1], r_despilled, alpha_u8])
    cv2.imwrite(path, bgra, [cv2.IMWRITE_WEBP_QUALITY, 90])

print("Done! All frames now have transparent backgrounds.")
