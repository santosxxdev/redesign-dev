"""Recommendations must not pass on, without a word, what the skill itself forbids."""

import csv
import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "scripts"))

from design_review import review_design_system  # noqa: E402
from design_system import DesignSystemGenerator, _contrast_ratio, _fits_script, generate_design_system  # noqa: E402


class TestDesignReview(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.generator = DesignSystemGenerator()

    def notes(self, query):
        return "\n".join(self.generator.generate(query)["review"])

    def test_conflicts_with_the_skill_are_named(self):
        salon = self.notes("salon booking app")
        for phrase in ("Purple accent", "Tinted page", "marketing page"):
            self.assertIn(phrase, salon)
        self.assertIn("solid cards", self.notes("real estate listings"))
        self.assertIn("color washes", self.notes("travel agency hotels"))

    def test_unknown_product_says_so(self):
        self.assertIn("No product in the catalog matched", self.notes("zzzqqq"))

    def test_a_system_without_conflicts_gets_no_notes(self):
        clean = {
            "colors": {"primary": "#1D4F73", "accent": "#A84B0B", "background": "#F5F5F7"},
            "style": {"name": "Minimalism & Swiss Style"},
            "pattern": {"name": "Hero-Centric Design", "sections": "Hero > Features"},
            "typography": {"heading": "Figtree", "body": "Figtree"},
            "source_identities": {"product": "Car Rental"},
        }
        self.assertEqual([], review_design_system(clean, "car rental website"))

    def test_notes_reach_every_output(self):
        for style in ("ascii", "markdown"):
            text = generate_design_system("salon booking app", output_format=style)["text"].lower()
            self.assertIn("read first", text)

    def test_products_the_catalog_used_to_miss(self):
        for query, category in {
            "hr attendance dashboard": "HR & Workforce Management",
            "employee payroll and leave": "HR & Workforce Management",
            "school management system": "School Management System",
            "car rental booking": "Car Rental",
            "video editor tool": "Short Video Editor",
            "salon booking app": "Beauty/Spa/Wellness Service",
            "crm sales pipeline": "CRM & Client Management",
        }.items():
            with self.subTest(query=query):
                self.assertEqual(category, self.generator.generate(query)["category"])

    def test_script_fonts_need_their_script(self):
        thai = {"Heading Font": "Noto Sans Thai", "Body Font": "Noto Sans Thai"}
        self.assertFalse(_fits_script(thai, "travel agency"))
        self.assertTrue(_fits_script(thai, "thai travel agency"))
        self.assertTrue(_fits_script({"Heading Font": "Playfair Display SC", "Body Font": "Karla"}, "restaurant"))


class TestPaletteContrast(unittest.TestCase):
    def test_every_palette_is_readable(self):
        pairs = (("On Primary", "Primary"), ("On Accent", "Accent"), ("Foreground", "Background"),
                 ("Card Foreground", "Card"), ("Muted Foreground", "Background"), ("On Destructive", "Destructive"))
        with (ROOT / "data/colors.csv").open(encoding="utf-8", newline="") as handle:
            for row in csv.DictReader(handle):
                for front, back in pairs:
                    if row[front].startswith("#") and row[back].startswith("#"):
                        with self.subTest(product=row["Product Type"], pair=front):
                            self.assertGreaterEqual(_contrast_ratio(row[front], row[back]), 4.5)


if __name__ == "__main__":
    unittest.main()
