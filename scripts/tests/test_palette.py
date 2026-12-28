"""Any brand color must give a palette people can read, in light and in dark."""

import colorsys
import subprocess
import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "scripts"))

from palette import as_css, as_flutter, build, contrast, from_oklch, measure, to_oklch  # noqa: E402


class TestPalette(unittest.TestCase):
    def test_every_hue_and_lightness_is_readable(self):
        for hue in range(0, 360, 15):
            for value in (0.15, 0.35, 0.55, 0.8, 1.0):
                for saturation in (0.0, 0.5, 1.0):
                    r, g, b = colorsys.hsv_to_rgb(hue / 360, saturation, value)
                    brand = f"#{round(r * 255):02x}{round(g * 255):02x}{round(b * 255):02x}"
                    for mode, text, surface, ratio, need in measure(build(brand)):
                        self.assertGreaterEqual(ratio, need, f"{brand} {mode} {text} on {surface}")

    def test_color_math_goes_there_and_back(self):
        for color in ("#0f6b5c", "#ff0000", "#123456", "#ffffff", "#000000", "#f5a623"):
            back = from_oklch(*to_oklch(color))
            self.assertLessEqual(max(abs(int(color[i:i + 2], 16) - int(back[i:i + 2], 16)) for i in (1, 3, 5)), 1, color)
        self.assertAlmostEqual(21, contrast("#000000", "#ffffff"), places=1)

    def test_the_brand_color_is_kept_on_light(self):
        for brand in ("#0f6b5c", "#f5c518", "#c8102e"):
            self.assertEqual(brand, build(brand)["modes"]["light"]["accent"])

    def test_a_warm_brand_does_not_give_a_cream_page(self):
        page = build("#c26a1b", tint=1)["modes"]["light"]["page"]
        channels = [int(page[i:i + 2], 16) for i in (1, 3, 5)]
        self.assertLessEqual(max(channels) - min(channels), 4)

    def test_dark_surfaces_rise(self):
        dark = build("#0f6b5c")["modes"]["dark"]
        levels = [to_oklch(dark[name])[0] for name in ("page", "card", "raised")]
        self.assertEqual(sorted(levels), levels)

    def test_outputs_and_errors(self):
        system = build("#0f6b5c")
        self.assertIn("--accent: light-dark(#0f6b5c,", as_css(system))
        self.assertIn("primary: Color(0xFF0F6B5C)", as_flutter(system))
        script = str(ROOT / "scripts/palette.py")
        self.assertEqual(2, subprocess.run([sys.executable, script, "teal"], capture_output=True).returncode)
        purple = subprocess.run([sys.executable, script, "#8b5cf6"], capture_output=True, text=True, encoding="utf-8")
        self.assertEqual(0, purple.returncode)
        self.assertIn("purple", purple.stderr)


if __name__ == "__main__":
    unittest.main()
