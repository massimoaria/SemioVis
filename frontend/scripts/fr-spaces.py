"""French typography in the catalogs: a non-breaking space (written \\u00a0) before
: ; ? ! % » and after «. Touches only the `fr: { ... }` block of each catalog; safe to run again."""
import pathlib, re, sys
NB = "\\u00a0"
for path in sys.argv[1:]:
    p = pathlib.Path(path); t = p.read_text()
    a = t.find("\n  fr: {"); b = t.find("\n  es: {", a)
    if a < 0 or b < 0: continue
    def fix(m):
        s = re.sub(r" ([:;?!%»])", lambda g: NB + g.group(1), m.group(0))
        return s.replace("« ", "«" + NB)
    block = re.sub(r"(?<=': ')(?:[^'\\]|\\.)*(?=',)", fix, t[a:b])
    p.write_text(t[:a] + block + t[b:])
