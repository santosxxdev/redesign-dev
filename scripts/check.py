#!/usr/bin/env python3
"""Run every check of this skill at once: python scripts/check.py

Exit code 0 means everything passed. Nothing in the skill is changed.
"""
import os
import shutil
import subprocess
import sys
import time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SCRIPTS = ROOT / "scripts"


def find_bash():
    # On Windows a bare `bash` is often WSL, which cannot see these paths.
    if os.name != "nt":
        return shutil.which("bash")
    git = shutil.which("git")
    candidates = [parent / "bin/bash.exe" for parent in Path(git).parents] if git else []
    return next((str(path) for path in candidates if path.is_file()), None)


def jobs():
    python, node, bash = sys.executable, shutil.which("node"), find_bash()
    for path in sorted((SCRIPTS / "tests").glob("test_*.py")):
        yield path.stem, [python, "-m", "unittest", str(path)], None
    for name in ("validate_data.py", "validate-csv.py", "validate-agent-guide.py", "evaluate-relevance.py"):
        yield name, [python, str(SCRIPTS / name)], None
    yield "catalog summary", [python, str(SCRIPTS / "generate-catalog-summary.py"), "--check"], None
    for name in ("smoke-domains.sh", "smoke-stacks.sh"):
        yield name, [bash, str(SCRIPTS / name)], None if bash else "bash not found"
    for name, file in (("browser tools", "tools.test.mjs"), ("examples", "examples.test.mjs")):
        yield name, [node, "--test", str(SCRIPTS / "tests" / file)], None if node else "Node not found"


def run(job):
    name, command, skip = job
    if skip:
        return name, "SKIP", 0, skip
    start = time.monotonic()
    done = subprocess.run(command, cwd=ROOT, capture_output=True, text=True, encoding="utf-8",
                          errors="replace",
                          env={**os.environ, "PYTHONDONTWRITEBYTECODE": "1", "PYTHONIOENCODING": "utf-8"})
    return name, "ok" if done.returncode == 0 else "FAIL", time.monotonic() - start, done.stdout + done.stderr


def main():
    for stream in (sys.stdout, sys.stderr):
        stream.reconfigure(encoding="utf-8", errors="replace")
    results = []
    with ThreadPoolExecutor(max_workers=max(2, min(6, (os.cpu_count() or 2) // 2))) as pool:
        for result in pool.map(run, jobs()):
            name, state, seconds, output = result
            print(f"{state:<5} {name:<42} {seconds:5.1f}s" + (f"  {output}" if state == "SKIP" else ""), flush=True)
            results.append(result)
    failed = [result for result in results if result[1] == "FAIL"]
    skipped = sum(result[1] == "SKIP" for result in results)
    for name, _, _, output in failed:
        print(f"\n===== {name}\n{output.strip()[-4000:]}")
    print(f"\n{len(results) - len(failed) - skipped} passed, {len(failed)} failed, {skipped} skipped")
    return 1 if failed else 0


if __name__ == "__main__":
    raise SystemExit(main())
