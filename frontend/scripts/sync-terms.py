"""Rewrite the TERMS table of backend/core/i18n/terms.py from frontend/src/i18n/terms.ts
(the frontend table is the source). Run after changing a rendering:
    python3 frontend/scripts/sync-terms.py
A backend test fails while the two differ."""
import pathlib, re
root = pathlib.Path(__file__).resolve().parents[2]
ts = (root / "frontend/src/i18n/terms.ts").read_text()
body = ts[ts.index("export const TERMS"):]
body = body[body.index("{") + 1:body.index("\n}\n")]
out = []
for line in body.split("\n"):
    m = re.match(r"^  (?:'([^']+)'|([A-Za-z_]+)): \[(.*)\],?$", line)
    if m:
        key = m.group(1) or m.group(2)
        vals = re.findall(r"'((?:[^'\\]|\\.)*)'", m.group(3))
        assert len(vals) == 4, line
        out.append(f"    {key!r}: ({', '.join(repr(v) for v in vals)}),")
    elif line.strip().startswith("//"):
        out.append("    # " + line.strip()[2:].strip())
    elif not line.strip():
        out.append("")
py = root / "backend/core/i18n/terms.py"
src = py.read_text()
a = src.index("TERMS: dict[str, tuple[str, str, str, str]] = {") 
a = src.index("\n", a) + 1
b = src.index("\n}\n", a)
py.write_text(src[:a] + "\n".join(out).strip("\n") + src[b:])
print("wrote", py.relative_to(root))
