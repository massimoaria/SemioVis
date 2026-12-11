"""Build-time export of the UNISAL saliency model to ONNX.

UNISAL (Droste, Jiao & Noble, ECCV 2020; Apache-2.0, code and weights in
github.com/rdroste/unisal) has no ONNX release, so we export it once at
build time. Needs PyTorch, which the app itself never uses:

    uv run --no-project --with "torch>=2.4,<3" --with onnx \\
        python backend/models/export_unisal.py

Only the model files are fetched, from a pinned commit, and each is checked
against its SHA-256. The exported graph is then compared with PyTorch.
For still images the recurrent (video) branch is bypassed and the SALICON
source head is used, as in the repository's own image demo.
"""

from __future__ import annotations

import hashlib
import json
import sys
import tempfile
import types
import urllib.request
from pathlib import Path

COMMIT = "7f8ca1a7ecb3dbc1bf7fca837cb6186a85ac27d9"
RAW = f"https://raw.githubusercontent.com/rdroste/unisal/{COMMIT}/"
FILES = {
    "unisal/model.py": "c00e6643729a57c3268a8f26b20a657895211c5dd0c9068bfef2278515065f43",
    "unisal/utils.py": "34ee7323acd529274555d5a695538d50f194225bf4d5135750329093f386513b",
    "unisal/models/cgru.py": "3211cf456c0063f80557d210b5e2ed10fe5c1d001ba2a693a610cf4530674e0e",
    "unisal/models/MobileNetV2.py": "188a0b98e59f517f686fc5dd0ec9cf5bacb983d774a28b7f60120555772349ef",
    "training_runs/pretrained_unisal/UNISAL.json": "27d620082668f0ff47f439dae8b4049e610f4dab80b50be92ba28ca36b5fbff6",
    "training_runs/pretrained_unisal/weights_best.pth": "4a9157411f1741d588b15670d15295e998805648b8b6348599fe447298338481",
}
OUT = Path(__file__).resolve().parent / "unisal_salicon.onnx"


def fetch(root: Path) -> None:
    for rel, sha in FILES.items():
        dest = root / rel
        dest.parent.mkdir(parents=True, exist_ok=True)
        req = urllib.request.Request(RAW + rel, headers={"User-Agent": "model-export"})
        with urllib.request.urlopen(req, timeout=120) as r:
            data = r.read()
        got = hashlib.sha256(data).hexdigest()
        if got != sha:
            raise SystemExit(f"checksum mismatch for {rel}: {got}")
        dest.write_bytes(data)


def load_model(root: Path):
    """Import unisal.model without the package __init__ (which pulls in training code)."""
    import torch

    for name, sub in (("unisal", "unisal"), ("unisal.models", "unisal/models")):
        pkg = types.ModuleType(name)
        pkg.__path__ = [str(root / sub)]
        sys.modules[name] = pkg
    from unisal.model import UNISAL

    cfg = json.loads((root / "training_runs/pretrained_unisal/UNISAL.json").read_text())
    cfg["cnn_cfg"]["pretrained"] = False
    cfg.pop("verbose", None)
    model = UNISAL(**cfg)
    state = torch.load(root / "training_runs/pretrained_unisal/weights_best.pth", map_location="cpu")
    model.load_state_dict(state, strict=True)
    return model.eval()


def main() -> None:
    import numpy as np
    import torch

    with tempfile.TemporaryDirectory() as tmp:
        root = Path(tmp)
        fetch(root)
        model = load_model(root)

        class Still(torch.nn.Module):
            """[B,3,H,W] ImageNet-normalised -> [B,1,H,W] log-density."""

            def __init__(self, m):
                super().__init__()
                self.m = m

            def forward(self, x):
                return self.m(x.unsqueeze(1), source="SALICON", static=True)[:, 0]

        wrapped = Still(model).eval()
        torch.onnx.export(
            wrapped, (torch.randn(1, 3, 288, 384),), str(OUT),
            input_names=["image"], output_names=["log_density"],
            dynamic_axes={"image": {0: "b", 2: "h", 3: "w"}, "log_density": {0: "b", 2: "h", 3: "w"}},
            opset_version=17, dynamo=False)

        import onnxruntime as ort
        sess = ort.InferenceSession(str(OUT), providers=["CPUExecutionProvider"])
        for hw in ((288, 384), (384, 288)):
            x = torch.randn(1, 3, *hw)
            with torch.no_grad():
                ref = wrapped(x).numpy()
            got = sess.run(None, {"image": x.numpy()})[0]
            diff = float(np.abs(got - ref).max())
            if diff > 1e-3:
                raise SystemExit(f"ONNX output differs from PyTorch by {diff}")
    print(f"UNISAL exported to {OUT} ({OUT.stat().st_size / 1e6:.1f} MB), parity checked")


if __name__ == "__main__":
    main()
