"""Vérifier la reconstruction et les échecs de l’assembleur sur des copies jetables."""
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile
import unittest

ROOT = Path(__file__).resolve().parents[1]


class Assembly(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.root = Path(temp.name)
        self.src = self.root / "_src"
        self.html = self.root / "index.html"
        shutil.copytree(ROOT / "_src", self.src)
        shutil.copy(ROOT / "assembler.py", self.root)

    def invoke(self, *args, error=""):
        result = subprocess.run([sys.executable, "-X", "utf8", "assembler.py", *args],
                                cwd=self.root, capture_output=True, encoding="utf-8")
        self.assertEqual(result.returncode, int(bool(error)), result.stderr)
        if error:
            self.assertIn(error, result.stderr)

    def test_roundtrip(self):
        self.invoke("--write")
        original = (ROOT / "index.html").read_bytes()
        self.assertEqual(self.html.read_bytes(), original)
        self.invoke()
        self.invoke("--write")
        self.assertEqual(self.html.read_bytes(), original)
        style = self.src / "modules/reviewer/style.css"
        style.write_bytes(style.read_bytes() + b"/* ATL-003 */\n")
        self.invoke(error="diffère")
        self.assertEqual(self.html.read_bytes(), original)
        self.invoke("--write")
        changed = self.html.read_bytes()
        self.assertEqual(changed.count(b"/* ATL-003 */"), 1)
        self.assertEqual(changed.replace(b"\n/* ATL-003 */", b""), original)

    def test_failure_retains_last_build(self):
        self.invoke("--write")
        previous = self.html.read_bytes()
        script = self.src / "modules/reviewer/stockage.js"
        template = self.src / "atlas.html.in"
        for path, value, error in [
            (script, None, "absente"),
            (script, b" \n", "vide"),
            (script, b"</ScRiPt>", "Fermeture"),
            (self.src / "nouveau.js", b"// test", "sans emplacement"),
            (template, template.read_bytes() + b"{{@modules/reviewer/stockage.js}}", "répétée"),
            (self.src / "donnees/catalogue.json", b"{", "Assemblage impossible"),
        ]:
            with self.subTest(path=path, error=error):
                old = path.read_bytes() if path.exists() else None
                if value is None:
                    path.unlink()
                else:
                    path.write_bytes(value)
                self.invoke("--write", error=error)
                self.assertEqual(self.html.read_bytes(), previous)
                if old is None:
                    path.unlink()
                else:
                    path.write_bytes(old)
        self.invoke()


if __name__ == "__main__":
    unittest.main()
