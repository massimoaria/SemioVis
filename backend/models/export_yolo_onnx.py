"""Export YOLOv8n and YOLOv8n-pose to ONNX (build-time only).

Needs ultralytics, which the app itself does not depend on. Run it in a
throwaway environment, e.g.:

    uv run --with ultralytics --with onnx --with onnxslim \
        python backend/models/export_yolo_onnx.py

The class names are stored in the ONNX metadata, which core.local_models reads.
"""

from pathlib import Path

from ultralytics import YOLO

MODEL_DIR = Path(__file__).resolve().parent

for name in ("yolov8n", "yolov8n-pose"):
    out = MODEL_DIR / f"{name}.onnx"
    if out.exists():
        print(f"{out.name} already present")
        continue
    model = YOLO(str(MODEL_DIR / f"{name}.pt"))  # downloads the .pt if missing
    exported = Path(model.export(format="onnx", imgsz=640, opset=17, simplify=True))
    exported.replace(out)
    print(f"wrote {out.name}")
