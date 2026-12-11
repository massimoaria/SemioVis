# Local model files

All inference runs through ONNX Runtime (YuNet through OpenCV's DNN module).
The files are bundled with the app at build time; nothing is downloaded at
run time.

| File | Size | Purpose | Source | Licence |
|---|---|---|---|---|
| yolox_s.onnx | 36 MB | COCO objects / participants | Megvii YOLOX 0.1.1rc0 release | Apache-2.0 |
| rtmo_s.onnx | 40 MB | Persons + 17 COCO keypoints (social distance, angles) | OpenMMLab MMPose RTMO-s body7, `end2end.onnx` from the ONNX SDK zip | Apache-2.0 |
| face_detection_yunet.onnx | 0.2 MB | Faces + 5 landmarks (head pose, gaze) | opencv_zoo, 2023mar | MIT |
| emotion-ferplus-8.onnx | 35 MB | 8 emotion classes per face | ONNX Model Zoo, FER+ | MIT |
| midas_v21_small_256.onnx | 67 MB | Monocular depth | isl-org/MiDaS v2.1 small | MIT |

Fetch them all with `python download_models.py` (SHA-256 checked).

**Licence note.** All code and weights are Apache-2.0 or MIT, compatible with
the app's MIT licence. Keep the upstream licence texts in the bundle's
third-party notices. The training sets behind the weights (COCO and, for RTMO,
the Body7 mix) carry their own terms; for academic use this is the norm, but
check them before any commercial distribution.
