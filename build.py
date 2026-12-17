#!/usr/bin/env python3
"""Builds dist/index.html: one self-contained file (engine + game + base64 assets)."""
import base64, json, pathlib

ROOT = pathlib.Path(__file__).resolve().parent
SRC, ASSETS, DIST = ROOT / "src", ROOT / "assets", ROOT / "dist"


def b64(path):
    return base64.b64encode(path.read_bytes()).decode("ascii")


def main():
    manifest = json.loads((ASSETS / "manifest.json").read_text())
    entries = ",\n".join(f'    {json.dumps(key)}: "{b64(ASSETS / name)}"' for key, name in manifest)
    assets_js = "  var XI = {\n" + entries + "\n  };\n"
    script = "".join(
        (SRC / name).read_text() for name in ("engine.js", "items.js", "game.js", "art.js", "art2.js")
    ) + assets_js + (SRC / "boot.js").read_text()
    shell = (SRC / "shell.html").read_text()
    html = shell.replace("{{FONT}}", b64(ASSETS / "lilita.ttf")).replace("{{SCRIPT}}", script)
    DIST.mkdir(exist_ok=True)
    (DIST / "index.html").write_text(html)
    print(f"dist/index.html  {len(html) / 1e6:.1f} MB")


if __name__ == "__main__":
    main()
