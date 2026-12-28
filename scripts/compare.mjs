// Puts two versions of a screen next to each other and lists what the new one lost.
// Needs Node 22+ and an installed Chrome, Edge or Chromium. Nothing to install.
import { mkdtempSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { openBrowser, wait } from "./browser.mjs";

const usage = `usage: node compare.mjs <old page> <new page> <out.png> [--laptop] [--dark | --light]

Pages are local files or http(s) addresses. The picture shows both, old on the left.
Lists the controls and figures of the old page that have no match in the new one.
A renamed control is listed too, so check each line: renamed on purpose, moved, or lost.
Exit code: 0 nothing missing, 2 something to check, 1 could not run.`;
const stop = (text) => { console.error(text); process.exit(1); };
const flags = process.argv.slice(2).filter((arg) => arg.startsWith("--"));
const [before, after, out, extra] = process.argv.slice(2).filter((arg) => !arg.startsWith("--"));
const unknown = flags.find((flag) => !["--laptop", "--dark", "--light"].includes(flag));
if (unknown) stop(`unknown option ${unknown}\n\n${usage}`);
if (!out || extra) stop(usage);
if (!/\.png$/i.test(out)) stop("the picture has to end in .png");
const address = (place) => {
  if (statSync(place, { throwIfNoEntry: false })?.isFile()) return pathToFileURL(resolve(place)).href;
  if (/^https?:\/\//i.test(place)) return place;
  return stop(`"${place}" is not a file on disk or an http(s) address`);
};
const pages = [address(before), address(after)];
const [width, height] = flags.includes("--laptop") ? [1366, 768] : [390, 844];

// Runs inside the page.
function inventory() {
  const clean = (text) => (text ?? "").replace(/\s+/g, " ").trim();
  const seen = (el) => el.checkVisibility?.({ visibilityProperty: true }) ?? true;
  const labelled = (el) => clean(el.getAttribute("aria-label")) || clean([...(el.labels ?? [])].map((l) => l.innerText).join(" ")) || clean(el.innerText) || clean(el.getAttribute("placeholder")) || clean(el.getAttribute("title")) || clean(el.querySelector?.("img")?.alt) || clean(el.getAttribute("name"));
  const controls = [...document.querySelectorAll('button, a[href], input:not([type="hidden"]), select, textarea, summary, [role="button"], [role="switch"], [role="tab"], [role="checkbox"], [role="slider"]')]
    .filter(seen).map((el) => ({ kind: el.getAttribute("role") || (el.matches("a") ? "link" : el.matches("input") ? `${el.type} field` : el.tagName.toLowerCase()), label: labelled(el).slice(0, 80) }));
  // Text node by text node, because innerText glues neighbouring buttons into one word.
  const written = (root) => {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const found = [];
    while (walker.nextNode()) if (seen(walker.currentNode.parentElement)) found.push(walker.currentNode.data);
    return clean(found.join(" "));
  };
  const words = written(document.body) + " " + [...document.querySelectorAll("[aria-label], [alt], [placeholder], input, select")].filter(seen).map((el) => `${el.getAttribute("aria-label") ?? ""} ${el.getAttribute("alt") ?? ""} ${el.getAttribute("placeholder") ?? ""} ${el.value ?? ""}`).join(" ");
  const scales = [...document.querySelectorAll('[aria-hidden="true"]')].map(written).join(" ");
  return { controls, words, scales };
}

const plain = (text) => text.toLowerCase().normalize("NFKD").replace(/[\u064b-\u065f\u0300-\u036f]/g, "").replace(/[٠-٩]/g, (d) => "٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/[^\p{L}\p{N}.,:]+/gu, " ").trim();
const parts = (text) => plain(text).split(" ").map((word) => word.replace(/^[.,:]+|[.,:]+$/g, "")).filter((word) => word.length > 1 || /\d/.test(word));
const figures = (text) => new Set(plain(text).match(/\d[\d.,:]*\d|\d/g) ?? []);

let browser;
const temp = mkdtempSync(join(tmpdir(), "redesign-compare-"));
try {
  browser = await openBrowser();
  await browser.media({ scheme: flags.includes("--dark") ? "dark" : flags.includes("--light") ? "light" : "", reducedMotion: true });
  const found = [];
  for (const [k, page] of pages.entries()) {
    await browser.viewport({ width, height, mobile: width < 600 });
    await browser.goto(page);
    await browser.wake();
    await wait(300);
    found.push(await browser.evaluate(inventory));
    await browser.screenshot(join(temp, `${k}.png`), { full: true });
  }
  writeFileSync(join(temp, "pair.html"), `<!doctype html><meta charset="utf-8"><style>body{margin:0;padding:32px;display:flex;gap:32px;align-items:flex-start;background:#d9dadd;font:600 20px system-ui;color:#1d1d1f;width:max-content}figure{margin:0}img{display:block;width:${width}px;margin-top:12px;box-shadow:0 0 0 1px rgb(0 0 0/.12),0 12px 32px rgb(0 0 0/.12)}</style><figure>Before<img src="0.png"></figure><figure>After<img src="1.png"></figure>`);
  await browser.viewport({ width: width * 2 + 96, height, mobile: false });
  await browser.goto(pathToFileURL(join(temp, "pair.html")).href);
  await browser.screenshot(resolve(out), { full: true });

  const [old, fresh] = found;
  const freshWords = new Set(parts(fresh.words));
  const missing = old.controls.filter(({ label }) => {
    const wanted = parts(label);
    return wanted.length ? wanted.filter((word) => freshWords.has(word)).length / wanted.length <= 0.5 : false;
  });
  const freshFigures = figures(fresh.words);
  const lost = [...figures(old.words)].filter((figure) => !freshFigures.has(figure));
  console.log(`controls: ${old.controls.length} before, ${fresh.controls.length} after`);
  if (missing.length) console.log(`\nCHECK controls with no match in the new screen\n${missing.map((one) => `      ${one.kind} "${one.label}"`).join("\n")}`);
  if (lost.length) console.log(`\nCHECK figures with no match in the new screen\n      ${lost.join("  ")}`);
  const oldFigures = figures(old.words);
  const decoration = figures(fresh.scales); // tick labels on a ruler or a chart
  const added = [...freshFigures].filter((figure) => !oldFigures.has(figure) && !decoration.has(figure));
  if (added.length) console.log(`\nnote: figures only in the new screen, keep them only if the product really has them\n      ${added.join("  ")}`);
  const nameless = old.controls.filter(({ label }) => !label).length;
  if (nameless) console.log(`\nnote: ${nameless} old controls have no name, so compare them by eye`);
  console.log(`\nsaved ${resolve(out)}`);
  if (missing.length || lost.length) process.exitCode = 2;
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
} finally {
  await browser?.close();
  rmSync(temp, { recursive: true, force: true });
}
