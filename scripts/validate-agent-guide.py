#!/usr/bin/env python3
"""Validate agent guide claims and run its locked semantic examples."""

import csv
import json
import re
import shlex
import subprocess
import sys
from functools import lru_cache
from pathlib import Path
from urllib.parse import unquote

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "data"
TEMPLATES = ROOT / "templates"
PLATFORMS = TEMPLATES / "platforms"
GUIDE = TEMPLATES / "base/skill-content.md"
SKILL = ROOT / "SKILL.md"
README = ROOT / "README.md"
DOMAINS = {
    "product", "style", "typography", "color", "landing", "chart", "ux",
    "gsap", "react", "web", "icons", "google-fonts",
}
FLAGS = {
    "--domain", "-d", "--stack", "-s", "--max-results", "-n", "--json",
    "--full", "--design-system", "-ds", "--project-name", "-p", "--format",
    "-f", "--persist", "--page", "--output-dir", "-o", "--force",
    "--variance", "--motion", "--density", "--rtl",
}
PLATFORM_COUNT = 25
GUIDE_REQUIREMENTS = (
    "## Query Contract", "one dominant intent", "Retry once",
    "Do not persist unverified output", "explicit accessibility outcome terms",
)
SEARCH_COMMAND = re.compile(r"search\.py|\{\{SCRIPT_PATH\}\}")
QUOTED_QUERY = re.compile(r'search\.py"?\s+"[^"]+"')
DOMAIN_FLAG = re.compile(r"--domain\s+(\S+)")
STACK_FLAG = re.compile(r"--stack\s+(\S+)")
LINK = re.compile(r"\]\((?!https?:|#|mailto:)([^)\s#]+)")
COUNT_CLAIMS = {
    "styles": ("styles", lambda: style_counts()["searchable"]),
    "palettes": ("(?:product )?palettes", lambda: row_count("colors.csv")),
    "font pairings": ("font pairings", lambda: row_count("typography.csv")),
    "UX guidelines": ("UX guidelines", lambda: row_count("ux-guidelines.csv")),
    "icons": ("icons", lambda: row_count("icons.csv")),
    "GSAP presets": ("GSAP presets", lambda: row_count("motion.csv")),
    "chart types": ("chart types", lambda: row_count("charts.csv")),
    "stacks": ("stacks", lambda: len(stack_names())),
}
SKILL_COUNTS = ("styles", "palettes", "font pairings", "UX guidelines", "stacks")


@lru_cache(maxsize=None)
def row_count(name):
    with (DATA / name).open(encoding="utf-8", newline="") as handle:
        return sum(1 for _ in csv.DictReader(handle))


@lru_cache(maxsize=1)
def style_counts():
    with (DATA / "styles.csv").open(encoding="utf-8", newline="") as handle:
        rows = list(csv.DictReader(handle))
    return {
        "searchable": sum(row.get("Status") != "deprecated" for row in rows),
        "active": sum(row.get("Status") == "active" for row in rows),
    }


@lru_cache(maxsize=1)
def stack_names():
    return frozenset(path.stem for path in (DATA / "stacks").glob("*.csv"))


def expected_description():
    styles = style_counts()
    return (
        "UI/UX design intelligence for web, mobile, and desktop. This skill should be used when designing, "
        "building, reviewing, or fixing interfaces, including pages, components, design "
        "systems, accessibility, interaction, responsive layout, typography, color, "
        "charts, and stack-specific UI implementation. Searchable local data: "
        f"{styles['searchable']} searchable styles ({styles['active']} active), "
        f"{row_count('colors.csv')} product palettes "
        f"and reasoning profiles, {row_count('typography.csv')} font pairings, "
        f"{row_count('ux-guidelines.csv')} UX guidelines, {row_count('icons.csv')} icons, "
        f"{row_count('motion.csv')} GSAP presets, {row_count('charts.csv')} chart types, "
        f"and {len(stack_names())} stacks."
    )


def run_json(*args):
    command = [
        sys.executable, str(ROOT / "scripts/search.py"),
        *args, "--json",
    ]
    completed = subprocess.run(command, check=True, capture_output=True, text=True, encoding="utf-8")
    return json.loads(completed.stdout)


def validate_commands(label, text):
    errors = []
    commands = []
    for line in text.splitlines():
        command = line.strip()
        if command.startswith(("python ", "python3 ")) and (
                SEARCH_COMMAND.search(command)):
            commands.append(command.replace("{{SCRIPT_PATH}}", "search.py"))
    if not commands:
        errors.append(f"{label}: no documented search commands found")
    for command in commands:
        if not QUOTED_QUERY.search(command):
            errors.append(f"{label}: query must immediately follow search.py: {command}")
        try:
            tokens = shlex.split(command.replace("[", "").replace("]", ""))
        except ValueError as exc:
            errors.append(f"{label}: invalid shell command ({exc}): {command}")
            continue
        unknown_flags = sorted({token for token in tokens
                                if token.startswith("-") and token.split("=")[0] not in FLAGS})
        if unknown_flags:
            errors.append(f"{label}: unknown flags {unknown_flags}: {command}")
        domain = DOMAIN_FLAG.search(command)
        if domain and domain.group(1) not in DOMAINS | {"<domain>"}:
            errors.append(f"{label}: unknown domain {domain.group(1)!r}")
        stack = STACK_FLAG.search(command)
        if stack and stack.group(1) not in stack_names() | {"<stack>"}:
            errors.append(f"{label}: unknown stack {stack.group(1)!r}")
        if "--persist" in tokens and not {"--output-dir", "-o"} & set(tokens):
            errors.append(f"{label}: persisted command lacks --output-dir")
    return errors


def validate_counts(label, text, required=()):
    errors = []
    for name, (pattern, live) in COUNT_CLAIMS.items():
        claims = re.findall(rf"\b(\d[\d,]*) {pattern}\b", text)
        if name in required and not claims:
            errors.append(f"{label}: does not say how many {name} there are")
        for claim in claims:
            if int(claim.replace(",", "")) != live():
                errors.append(f"{label}: says {claim} {name}, the data has {live()}")
    return errors


def validate_links(path):
    text = path.read_text(encoding="utf-8")
    return [f"{path.relative_to(ROOT).as_posix()}: broken link {link}"
            for link in sorted(set(LINK.findall(text)))
            if not (path.parent / unquote(link)).exists()]


def validate():
    errors = []
    product_counts = {
        "products": row_count("products.csv"),
        "palettes": row_count("colors.csv"),
        "reasoning profiles": row_count("ui-reasoning.csv"),
    }
    if len(set(product_counts.values())) != 1:
        errors.append(f"product/palette/reasoning counts differ: {product_counts}")
    skill_text = SKILL.read_text(encoding="utf-8")
    errors.extend(validate_counts("SKILL.md", skill_text, SKILL_COUNTS))
    errors.extend(validate_counts("README.md", README.read_text(encoding="utf-8")))
    for name in sorted(DOMAINS | stack_names()):
        if f"`{name}`" not in skill_text:
            errors.append(f"SKILL.md: does not list `{name}`")
    for path in [SKILL, README, *sorted((ROOT / "references").glob("*.md"))]:
        errors.extend(validate_links(path))
    description = expected_description()
    configs = sorted(PLATFORMS.glob("*.json"))
    if len(configs) != PLATFORM_COUNT:
        errors.append(f"expected {PLATFORM_COUNT} platform configs, got {len(configs)}")
    for path in configs:
        config = json.loads(path.read_text(encoding="utf-8"))
        if config.get("description") != description:
            errors.append(f"{path.name}: stale description")
        frontmatter = config.get("frontmatter") or {}
        if frontmatter.get("description") and frontmatter["description"] != description:
            errors.append(f"{path.name}: stale frontmatter description")
    guide_text = GUIDE.read_text(encoding="utf-8")
    for phrase in GUIDE_REQUIREMENTS:
        if phrase not in guide_text:
            errors.append(f"template guide: missing {phrase!r}")
    errors.extend(validate_commands("template guide", guide_text))
    errors.extend(validate_commands("SKILL.md", skill_text))
    design = run_json("beauty spa wellness service", "--design-system")
    if design["design_system"]["category"] != "Beauty/Spa/Wellness Service":
        errors.append("design-system example resolved wrong product category")
    ux = run_json("keyboard focus modal", "--domain", "ux")
    if ux.get("domain") != "ux" or not ux.get("results"):
        errors.append("focused UX example did not return an explicit UX match")
    stack = run_json("virtualized list", "--stack", "react-native")
    if stack.get("stack") != "react-native" or not stack.get("results"):
        errors.append("React Native stack example did not return a stack match")
    return errors


if __name__ == "__main__":
    problems = validate()
    if problems:
        print("Agent guide validation failed:\n- " + "\n- ".join(problems), file=sys.stderr)
        raise SystemExit(1)
    print(
        f"Agent guide validation passed: {PLATFORM_COUNT} platforms "
        "and 3 locked examples checked."
    )
