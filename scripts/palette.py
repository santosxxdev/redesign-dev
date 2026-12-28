"""Build a complete, measured color system from one brand or world color.

    python palette.py "#0f6b5c"                 CSS roles for light and dark
    python palette.py "#0f6b5c" --format flutter
    python palette.py "#0f6b5c" --format json
    python palette.py "#0f6b5c" --tint 0        plain greys, 0 to 1

Roles match references/tokens.md. The brand color is kept exactly for fills.
Where it is too light or too dark for text, `accent-ink` is the readable version
of the same hue. Every pair is measured before anything is printed.
"""
import argparse
import json
import math
import re
import sys


def to_linear(value):
    return value / 12.92 if value <= 0.04045 else ((value + 0.055) / 1.055) ** 2.4


def to_srgb(value):
    return value * 12.92 if value <= 0.0031308 else 1.055 * value ** (1 / 2.4) - 0.055


def rgb(color):
    return [int(color[i:i + 2], 16) / 255 for i in (1, 3, 5)]


def to_oklch(color):
    r, g, b = map(to_linear, rgb(color))
    l = (0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b) ** (1 / 3)
    m = (0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b) ** (1 / 3)
    s = (0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b) ** (1 / 3)
    light = 0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s
    a = 1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s
    b = 0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s
    return light, math.hypot(a, b), math.degrees(math.atan2(b, a)) % 360


def from_oklch(light, chroma, hue):
    """Nearest color a screen can show: chroma gives way, lightness and hue stay."""
    while True:
        a, b = chroma * math.cos(math.radians(hue)), chroma * math.sin(math.radians(hue))
        l = (light + 0.3963377774 * a + 0.2158037573 * b) ** 3
        m = (light - 0.1055613458 * a - 0.0638541728 * b) ** 3
        s = (light - 0.0894841775 * a - 1.2914855480 * b) ** 3
        parts = (4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
                 -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
                 -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s)
        if chroma <= 0 or all(-0.0005 <= part <= 1.0005 for part in parts):
            return "#" + "".join(f"{round(255 * to_srgb(min(1, max(0, part)))):02x}" for part in parts)
        chroma = max(0, chroma - 0.002)


def luminance(color):
    r, g, b = map(to_linear, rgb(color))
    return 0.2126 * r + 0.7152 * g + 0.0722 * b


def contrast(one, two):
    high, low = sorted((luminance(one), luminance(two)), reverse=True)
    return (high + 0.05) / (low + 0.05)


def mix(front, back, share):
    return "#" + "".join(f"{round(255 * (f * share + b * (1 - share))):02x}" for f, b in zip(rgb(front), rgb(back)))


def readable(light, chroma, hue, surfaces, target, step):
    """Move lightness until the color reaches the target on every surface."""
    while 0 < light < 1:
        color = from_oklch(light, chroma, hue)
        if min(contrast(color, surface) for surface in surfaces) >= target:
            return color
        light += step
    return "#000000" if step < 0 else "#ffffff"


# Lightness and tint per role. Dark surfaces get lighter as they rise.
NEUTRALS = {
    "light": {"page": (0.970, 0.3), "card": (1.0, 0), "raised": (0.952, 0.4),
              "ink-1": (0.225, 1.2), "ink-2": (0.43, 1.2), "ink-3": (0.51, 1.2)},
    "dark": {"page": (0.165, 0.8), "card": (0.212, 0.9), "raised": (0.262, 1.0),
             "ink-1": (0.965, 0.3), "ink-2": (0.74, 0.8), "ink-3": (0.685, 0.8)},
}
STATES = {"good": 152, "warn": 75, "bad": 25}


def build(brand, tint=0.6):
    light, chroma, hue = to_oklch(brand)
    notes, modes = [], {}
    # A warm tint on a light page turns into the cream look, so it stays grey there.
    warm = 40 <= hue <= 110
    for mode, table in NEUTRALS.items():
        dark = mode == "dark"
        strength = 0.012 * tint * min(1, chroma / 0.08) * (0.25 if warm and not dark else 1)
        roles = {name: from_oklch(l, strength * share, hue) for name, (l, share) in table.items()}
        surfaces = [roles["page"], roles["card"], roles["raised"]]
        fill = brand
        if contrast(fill, roles["card"]) < 3 and dark:
            fill = readable(light, chroma, hue, surfaces, 3.2, 0.01)
            notes.append(f"dark: the brand color disappears on a dark card, so the fill is lifted to {fill}")
        dark_text = from_oklch(0.2, min(chroma, 0.04), hue)
        on = max(("#ffffff", dark_text), key=lambda text: contrast(text, fill))
        # Colors in the middle can fail both. Black or white always reaches 4.5.
        if contrast(on, fill) < 4.5:
            on = max(("#ffffff", "#000000"), key=lambda text: contrast(text, fill))
        if not dark and contrast(fill, roles["card"]) < 3:
            notes.append(f"light: {brand} is too pale to find on a white card, so give accent fills the line edge")
        share = 0.18 if dark else 0.10
        while contrast(roles["ink-2"], mix(fill, roles["card"], share)) < 4.6 and share > 0.02:
            share -= 0.01
        soft = mix(fill, roles["card"], share)
        start = max(light, 0.62) if dark else min(light, 0.62)
        ink = readable(start, chroma, hue, surfaces + [soft], 4.6, 0.01 if dark else -0.01)
        roles.update({"accent": fill, "on-accent": on, "accent-ink": ink, "accent-soft": soft})
        for state, angle in STATES.items():
            roles[state] = readable(0.70 if dark else 0.60, 0.14 if state != "bad" else 0.18, angle, surfaces, 4.6,
                                    0.01 if dark else -0.01)
        roles["line"] = mix(roles["ink-1"], roles["card"], 0.12)
        roles["line-strong"] = readable(0.5 if dark else 0.7, strength, hue, surfaces, 3.05, 0.01 if dark else -0.01)
        modes[mode] = roles
    if 285 <= hue <= 325 and chroma > 0.08:
        notes.append("purple is the most common AI look, keep it only if it is the real brand color")
    for state, angle in STATES.items():
        if chroma > 0.06 and min(abs(hue - angle), 360 - abs(hue - angle)) < 18:
            notes.append(f"the brand color looks like the '{state}' state, so always pair that state with an icon and a word")
    return {"brand": brand, "modes": modes, "notes": list(dict.fromkeys(notes))}


def measure(system):
    """Every text and control pair with its contrast and what it needs."""
    rows = []
    for mode, roles in system["modes"].items():
        for text in ("ink-1", "ink-2", "ink-3", "accent-ink", "good", "warn", "bad"):
            for surface in ("page", "card", "raised"):
                rows.append((mode, text, surface, contrast(roles[text], roles[surface]), 4.5))
        for text, surface in (("on-accent", "accent"), ("accent-ink", "accent-soft"), ("ink-1", "accent-soft"),
                              ("ink-2", "accent-soft")):
            rows.append((mode, text, surface, contrast(roles[text], roles[surface]), 4.5))
        for surface in ("page", "card", "raised"):
            rows.append((mode, "line-strong", surface, contrast(roles["line-strong"], roles[surface]), 3))
    return rows


def as_css(system):
    light, dark = system["modes"]["light"], system["modes"]["dark"]
    lines = [":root {", "  color-scheme: light dark;"]
    lines += [f"  --{name}: light-dark({light[name]}, {dark[name]});" for name in light]
    return "\n".join(lines + ["}"])


def as_flutter(system):
    def camel(name):
        head, *rest = name.split("-")
        return head + "".join(part.capitalize() for part in rest)

    def argb(color):
        return f"Color(0xFF{color[1:].upper()})"

    scheme = {"primary": "accent", "onPrimary": "on-accent", "primaryContainer": "accent-soft",
              "onPrimaryContainer": "ink-1", "secondary": "ink-2", "onSecondary": "card", "surface": "page",
              "onSurface": "ink-1", "onSurfaceVariant": "ink-2", "surfaceContainerLow": "card",
              "surfaceContainer": "card", "surfaceContainerHigh": "raised", "outline": "line-strong",
              "outlineVariant": "line", "error": "bad", "onError": "card"}
    out = ["import 'package:flutter/material.dart';", ""]
    for mode, roles in system["modes"].items():
        out.append(f"const {mode}Scheme = ColorScheme(")
        out.append(f"  brightness: Brightness.{mode},")
        out += [f"  {name}: {argb(roles[role])}," for name, role in scheme.items()]
        out += [");", ""]
        out.append(f"/// Roles ColorScheme has no place for. Put them in a ThemeExtension.")
        out += [f"const {mode}{camel(role)[0].upper()}{camel(role)[1:]} = {argb(roles[role])};"
                for role in ("accent-ink", "ink-3", "good", "warn")]
        out.append("")
    return "\n".join(out).rstrip()


def main():
    for stream in (sys.stdout, sys.stderr):
        stream.reconfigure(encoding="utf-8", errors="replace")
    parser = argparse.ArgumentParser(description="Color roles for light and dark from one color.")
    parser.add_argument("color", help="brand or world color, like #0f6b5c")
    parser.add_argument("--format", choices=("css", "flutter", "json"), default="css")
    parser.add_argument("--tint", type=float, default=0.6, help="how much of the hue the greys carry, 0 to 1")
    args = parser.parse_args()
    color = args.color.strip().lower().lstrip("#")
    if re.fullmatch(r"[0-9a-f]{3}", color):
        color = "".join(part * 2 for part in color)
    if not re.fullmatch(r"[0-9a-f]{6}", color):
        parser.error(f"{args.color} is not a color like #0f6b5c")
    if not 0 <= args.tint <= 1:
        parser.error("--tint goes from 0 to 1")
    system = build("#" + color, args.tint)
    failed = [row for row in measure(system) if row[3] < row[4]]
    print({"css": as_css, "flutter": as_flutter, "json": lambda s: json.dumps(s, indent=2)}[args.format](system))
    for note in system["notes"]:
        print(f"note: {note}", file=sys.stderr)
    for mode, text, surface, ratio, need in failed:
        print(f"FAIL: {mode} {text} on {surface} is {ratio:.2f}:1, needs {need}:1", file=sys.stderr)
    raise SystemExit(2 if failed else 0)


if __name__ == "__main__":
    main()
