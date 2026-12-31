import os
import cv2
import numpy as np

os.makedirs("public/frames", exist_ok=True)

cap = cv2.VideoCapture("public/character.mp4")
if not cap.isOpened():
    raise RuntimeError("Could not open public/character.mp4")

# Save center.webp from frame 0
cap.set(cv2.CAP_PROP_POS_FRAMES, 0)
ret, center_frame = cap.read()
if not ret:
    raise RuntimeError("Failed to read center frame 0")
cv2.imwrite("public/frames/center.webp", center_frame, [cv2.IMWRITE_WEBP_QUALITY, 92])

# Keyframes for 360-degree clockwise trajectory starting at RIGHT (0 deg):
# 0 deg (RIGHT) -> 70
# 45 deg (DOWN-RIGHT) -> 90
# 90 deg (DOWN) -> 110
# 135 deg (DOWN-LEFT) -> 130
# 180 deg (LEFT) -> 155
# 225 deg (UP-LEFT) -> 185
# 270 deg (UP) -> 30 (after wrapping from 205 -> 30)
# 315 deg (UP-RIGHT) -> 50
# 360 deg (RIGHT) -> 70

# Piecewise linear mapping from angle (0..360) to video frame index
# For 225..270 we interpolate 185..205, and for 270..360 we interpolate 30..70
def angle_to_video_frame(deg: float) -> int:
    deg = deg % 360.0
    if deg < 135.0:
        # 0..135 -> 70..130
        return int(round(70 + (deg / 135.0) * (130 - 70)))
    elif deg < 180.0:
        # 135..180 -> 130..155
        return int(round(130 + ((deg - 135.0) / 45.0) * (155 - 130)))
    elif deg < 225.0:
        # 180..225 -> 155..185
        return int(round(155 + ((deg - 180.0) / 45.0) * (185 - 155)))
    elif deg < 270.0:
        # 225..270 -> 185..205
        return int(round(185 + ((deg - 225.0) / 45.0) * (205 - 185)))
    else:
        # 270..360 -> 30..70
        return int(round(30 + ((deg - 270.0) / 90.0) * (70 - 30)))

for i in range(64):
    deg = (i / 64.0) * 360.0
    vframe = angle_to_video_frame(deg)
    cap.set(cv2.CAP_PROP_POS_FRAMES, vframe)
    ret, frame = cap.read()
    if not ret:
        raise RuntimeError(f"Failed to read frame {vframe}")
    out_path = f"public/frames/frame_{i:02d}.webp"
    cv2.imwrite(out_path, frame, [cv2.IMWRITE_WEBP_QUALITY, 90])

cap.release()
print("Extracted 64 WebP frames + center.webp into public/frames/")
