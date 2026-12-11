# Local model files

All inference runs through ONNX Runtime (YuNet through OpenCV's DNN module).
The files are bundled with the app at build time; nothing is downloaded at
run time.

| File | Size | Purpose | Source | Licence |
|---|---|---|---|---|
| yolov8n.onnx | 13 MB | Objects / participants | exported with `export_yolo_onnx.py` from Ultralytics YOLOv8n | **AGPL-3.0** |
| yolov8n-pose.onnx | 14 MB | Bodies + 17 keypoints (social distance, angles) | exported from Ultralytics YOLOv8n-pose | **AGPL-3.0** |
| face_detection_yunet.onnx | 0.2 MB | Faces + 5 landmarks (head pose, gaze) | opencv_zoo, 2023mar | MIT |
| emotion-ferplus-8.onnx | 35 MB | 8 emotion classes per face | ONNX Model Zoo, FER+ | MIT |
| midas_v21_small_256.onnx | 67 MB | Monocular depth | isl-org/MiDaS v2.1 small | MIT |

Fetch the last three with `python download_models.py` (SHA-256 checked).

**Licence note.** The YOLOv8 weights are AGPL-3.0. Distributing them inside
an MIT-licensed app is not compatible; either the app is released under
AGPL-3.0, or these two models are replaced with permissively licensed ones
(e.g. YOLOX / RTMDet and RTMO, Apache-2.0). `core.local_models` keeps them
behind a small interface so the swap only touches that module.
