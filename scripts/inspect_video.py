import cv2
import numpy as np

cap = cv2.VideoCapture("public/character.mp4")
if not cap.isOpened():
    raise RuntimeError("Could not open public/character.mp4")

fps = cap.get(cv2.CAP_PROP_FPS)
frame_count = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
width = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH))
height = int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))

print(f"FPS: {fps:.2f}, Total Frames: {frame_count}, Resolution: {width}x{height}, Duration: {frame_count/fps:.2f}s")

ret, first = cap.read()
if ret:
    # Sample 4 corners (10x10 patches)
    tl = first[5:15, 5:15]
    tr = first[5:15, width-15:width-5]
    bl = first[height-15:height-5, 5:15]
    br = first[height-15:height-5, width-15:width-5]
    corners = np.concatenate([tl.reshape(-1, 3), tr.reshape(-1, 3), bl.reshape(-1, 3), br.reshape(-1, 3)], axis=0)
    bgr = np.median(corners, axis=0).astype(int)
    rgb = (bgr[2], bgr[1], bgr[0])
    hex_color = f"#{rgb[0]:02x}{rgb[1]:02x}{rgb[2]:02x}"
    print(f"Sampled Background RGB: {rgb}, HEX: {hex_color}")

cap.release()
