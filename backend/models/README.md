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
| ppocrv6_det_small.onnx | 10 MB | Verbal text: detection (DB) | PaddlePaddle PP-OCRv6 small, ONNX as packaged by RapidOCR v3.10.0 | Apache-2.0 |
| ppocrv6_rec_small.onnx | 21 MB | Verbal text: recognition (CTC, 50 languages; character set in the ONNX metadata) | same | Apache-2.0 |
| unisal_salicon.onnx *(optional)* | 13 MB | Learned saliency (eye-tracking density) | rdroste/unisal `weights_best.pth`, SALICON head, exported by `export_unisal.py` | Apache-2.0 (`licenses/UNISAL-LICENSE.txt`) |

Fetch the first seven with `python download_models.py` (SHA-256 checked).
The OCR pre- and post-processing is ours (`core/ocr.py`, numpy/OpenCV): no
OCR package is bundled. Without the two PP-OCRv6 files the app finds no
verbal text and the Text tab says so.
UNISAL has no ONNX release: `export_unisal.py` downloads its model files from
a pinned commit (SHA-256 checked), exports with PyTorch in a throwaway
environment and checks the result against PyTorch. Without it the
`learned` saliency option falls back to spectral residual.

UNISAL: R. Droste, J. Jiao, J. A. Noble, "Unified Image and Video Saliency
Modeling", ECCV 2020. Trained on eye-tracking of natural images, so it
carries a strong centre bias; on our annotated set it does not classify
composition better than spectral residual, which stays the default.

**Licence note.** All code and weights are Apache-2.0 or MIT, compatible with
the app's MIT licence. Keep the upstream licence texts in the bundle's
third-party notices. The training sets behind the weights (COCO and, for RTMO,
the Body7 mix) carry their own terms; for academic use this is the norm, but
check them before any commercial distribution.
