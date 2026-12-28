"""Check a generated design system against this skill's own rules.

The catalog describes what is common in each industry. Some of that is exactly
what the skill calls slop, so every recommendation carries notes that say which
parts to refuse and what to do instead.
"""
import colorsys
import re

_STYLE_ADVICE = (
    ("glass", "use solid cards at depth level 1. Blur belongs only on a bar that content scrolls under"),
    ("aurora", "drop the color washes. Let a real photo, map or chart carry the color"),
    ("ai-native", "drop the glow and the purple. Keep only its conversation and streaming patterns"),
    ("clay", "keep the friendly radius, but use the soft neutral shadows of the depth levels"),
    ("neumorphism", "its edges are too faint to find. Use a hairline and the depth levels"),
    ("soft ui", "keep the soft shadow, and add a hairline so every edge can be found"),
    ("cyberpunk", "drop the neon and glow. Keep the dark ramp and one accent"),
    ("vaporwave", "drop the hue gradients. Keep one accent"),
)
_APP_WORDS = re.compile(
    r"\b(app|application|dashboard|admin|system|management|tracker|panel|console|portal|tool|crm|erp|pos|editor)\b", re.I)


def _hls(value):
    if not re.fullmatch(r"#[0-9a-fA-F]{6}", value or ""):
        return None
    red, green, blue = (int(value[i:i + 2], 16) / 255 for i in (1, 3, 5))
    hue, light, saturation = colorsys.rgb_to_hls(red, green, blue)
    return hue * 360, light, saturation, max(red, green, blue) - min(red, green, blue)


def _is_purple(value):
    color = _hls(value)
    return bool(color) and 238 <= color[0] <= 300 and color[2] > 0.4 and 0.25 < color[1] < 0.85


def _is_tinted_page(value):
    color = _hls(value)
    return bool(color) and color[1] > 0.9 and color[3] > 0.03


def review_design_system(system, query=""):
    """Return short notes, most important first. An empty list means no conflict."""
    notes = []
    colors, style = system.get("colors", {}), system.get("style", {})
    pattern, typography = system.get("pattern", {}), system.get("typography", {})
    if not system.get("source_identities", {}).get("product"):
        notes.append("No product in the catalog matched, so this is a generic default. "
                     "Retry with the industry in 2 to 4 words, or design from your own direction.")
    name = style.get("name", "").lower()
    for marker, advice in _STYLE_ADVICE:
        if marker in name:
            notes.append(f"Style {style['name']}: {advice}.")
            break
    purple = [label for label, key in (("primary", "primary"), ("accent", "accent"))
              if _is_purple(colors.get(key))]
    if purple:
        notes.append(f"Purple {' and '.join(purple)}: the most common AI look. Keep it only if it is the real "
                     "brand color, otherwise take the accent from the product's world.")
    if _is_tinted_page(colors.get("background")):
        notes.append(f"Tinted page {colors['background']}: use a neutral page like #F5F5F7 with white cards, "
                     "and keep the color for the accent.")
    if _APP_WORDS.search(query):
        notes.append("The pattern describes a marketing page. For an app screen take a composition from "
                     "references/adaptive-composition.md instead.")
    elif re.search(r"testimonial|social proof|review|logos?\b",
                   f"{pattern.get('name', '')} {pattern.get('sections', '')}", re.I):
        notes.append("The pattern asks for testimonials or proof. Use real ones, or leave a marked empty slot. "
                     "Never invent them.")
    fonts = {typography.get("heading"), typography.get("body")}
    if fonts & {"Inter", "Geist", "Poppins"}:
        notes.append(f"Font {' and '.join(sorted(fonts & {'Inter', 'Geist', 'Poppins'}))}: the default of generated "
                     "screens. Keep it only if the project already uses it.")
    if re.search(r"\b(Mono|Code)\b", typography.get("heading") or ""):
        notes.append(f"Heading font {typography['heading']} is monospace. Use it for figures and codes, not for titles.")
    return notes
