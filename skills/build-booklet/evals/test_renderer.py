"""Run with python3 -m unittest discover -s evals from the skill directory."""
import json
import re
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


class RendererTests(unittest.TestCase):
    def setUp(self):
        directory = tempfile.TemporaryDirectory()
        self.addCleanup(directory.cleanup)
        self.root = Path(directory.name)

    def render(self, source=None):
        out = self.root / "reader.html"
        subprocess.run([sys.executable, str(ROOT / "scripts/render_booklet.py"),
                        str(source or self.root), "--out", str(out)],
                       check=True, capture_output=True)
        self.page = out.read_text(encoding="utf-8")
        payload = re.search(r'id="booklet-data" type="application/json">(.*?)</script>',
                            self.page, re.S)
        return json.loads(payload[1])

    def test_example_is_portable(self):
        book = self.render(ROOT / "evals/example")
        self.assertEqual(len(book["sections"]), 2)
        pages = book["sections"][0]["pages"]
        self.assertEqual([p["kind"] for p in pages], ["step"]*3 + ["recap"])
        self.assertFalse(pages[-1]["written"])
        self.assertEqual(pages[0]["lesson"]["part"]["name"], "Capture form")
        self.assertIn("form submits", pages[1]["lesson"]["guide"])
        self.assertEqual(book["sections"][1]["pages"][0]["lesson"]["uses"], ["1.2", "1.3"])
        self.assertNotIn("**Try first:**", pages[0]["md"])
        self.assertIn("<summary>Why", pages[0]["md"])
        self.assertNotIn("<script src=", self.page)
        self.assertIn("a markdown parser", self.page)

    def test_legacy_progress_and_branches(self):
        (self.root/"cover.md").write_text("""# Demo
## The bags
### Ideas
| 1 | Layout (design) | Plan | In Progress |
| 2 | Build | Page | Upcoming · after 1 |
""", encoding="utf-8")
        (self.root/"bag-01-design.md").write_text("""# Bag 1: Layout
## Step 1.1: Decide
- [x] Done

```md
## Step 9.9: An example heading
```
## Review
We chose tabs.
""", encoding="utf-8")
        feature = self.root/"features"/"search"
        feature.mkdir(parents=True)
        (feature/"cover.md").touch()
        book = self.render()
        first, second = book["sections"]
        self.assertEqual(first["status"], "done")
        self.assertIsNone(first["pages"][0]["lesson"])
        self.assertEqual(first["type"], "design")
        self.assertTrue(first["pages"][1]["written"])
        self.assertEqual(second["phase"], "Ideas")
        self.assertEqual(second["status"], "outlined")
        self.assertIn("Section 1", second["intro"])
        self.assertEqual(book["features"], ["features/search"])

    def test_embedded_data_is_literal(self):
        title = 'A & B </title> __BOOKLET_DATA__'
        snippet = '</script><script>alert(1)</script>'
        (self.root/"cover.md").write_text(f"# {title}\n{snippet}", encoding="utf-8")
        book = self.render()
        self.assertEqual(book["cover"]["title"], title)
        self.assertEqual(book["cover"]["intro"], snippet)
        self.assertNotIn(snippet, self.page)
        self.assertIn("A &amp; B &lt;/title&gt;", self.page)

    def test_invalid_input_names_the_bad_step(self):
        example = ROOT / "evals/example"
        (self.root/"cover.md").write_bytes((example/"cover.md").read_bytes())
        section = self.root/"section-01-capture.md"
        source = (example/section.name).read_text(encoding="utf-8")
        for original, changed, expected in [
            ("**Uses:** 1.1", "**Uses:** 1.3", "step 1.2 must reference an earlier step"),
            ("Form semantics —", "Form semantics", "step 1.1 needs concept"),
            ("Step 1.2:", "Step 1.1:", "duplicate step 1.1"),
            ("**Guide:** Sketch", "**Notes:** Sketch", "step 1.1 needs **Guide:**"),
        ]:
            with self.subTest(changed=changed):
                section.write_text(source.replace(original, changed), encoding="utf-8")
                with self.assertRaises(subprocess.CalledProcessError) as error:
                    self.render()
                self.assertIn(expected, error.exception.stderr.decode())

    def test_mixed_booklet(self):
        (self.root/"cover.md").write_text("# Mixed")
        (self.root/"section-01-basic.md").write_text(
            "# Intro\n## Step 1.1: Try\n- [x] Done\n\n**Build:** Fold a paper plane.")
        (self.root/"section-02-flight.md").write_text("""# Flight
## Step 2.1: Test
- [ ] Done

**Part:** Test log — Keeps observations.
**Uses:** 1.1
**Concept:** Iteration — Isolate one change at a time.
**Try first:** Can you extend the flight?
**Guide:** Change one fold.

**Check:** Compare two flights.
""", encoding="utf-8")
        a,b = self.render()["sections"]
        self.assertEqual(a["status"], "done")
        self.assertEqual(b["pages"][0]["lesson"]["uses"], ["1.1"])
