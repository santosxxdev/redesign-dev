// The examples teach the skill, so they have to pass its own check. Photos and fonts need a network.
// node --test scripts/tests/examples.test.mjs
import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { mkdtempSync, readdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { after, describe, test } from "node:test";
import { fileURLToPath } from "node:url";
import { findBrowser } from "../browser.mjs";

const scripts = dirname(dirname(fileURLToPath(import.meta.url)));
const examples = join(scripts, "..", "examples");
const out = mkdtempSync(join(tmpdir(), "redesign examples "));
const browserMissing = (() => { try { findBrowser(); return false; } catch (error) { return error.message; } })();
after(() => rmSync(out, { recursive: true, force: true }));

describe("examples", { skip: browserMissing, concurrency: 2 }, () => {
  for (const name of readdirSync(examples).filter((file) => file.endsWith(".html") && file !== "redesign-before.html")) { // the plain screens are plain on purpose
    test(name, async () => {
      const text = await new Promise((done) => execFile(process.execPath,
        [join(scripts, "screens.mjs"), join(examples, name), join(out, name), "--only", "phone,laptop,phone-large-text"],
        { timeout: 120000 }, (error, stdout, stderr) => done(stdout + stderr)));
      assert.match(text, /screens clean/, text);
      assert.deepEqual(text.split("\n").filter((row) => /^ {6}\S/.test(row) && !/picture that did not load/.test(row)), []);
    });
  }

  test("the redesign keeps everything the old screens had", async () => {
    const { code, text } = await new Promise((done) => execFile(process.execPath,
      [join(scripts, "compare.mjs"), join(examples, "redesign-before.html"), join(examples, "redesign-after.html"), join(out, "pair.png")],
      { timeout: 120000 }, (error, stdout, stderr) => done({ code: error ? error.code : 0, text: stdout + stderr })));
    assert.equal(code, 0, text);
    assert.doesNotMatch(text, /figures only in the new screen/);
  });
});
