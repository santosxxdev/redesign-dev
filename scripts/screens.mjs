// Opens a page on many screens, saves a picture of each, and lists what breaks.
// Needs Node 22+ and an installed Chrome, Edge or Chromium. Nothing to install.
import { mkdirSync, statSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { openBrowser, wait } from "./browser.mjs";

// name, width, height, touch, default text size in px (16 is normal, 32 is 200%)
const SCREENS = [
  ["small-phone", 320, 568, true, 16],
  ["phone", 360, 800, true, 16],
  ["phone-large-text", 390, 844, true, 32],
  ["phone-landscape", 844, 390, true, 16],
  ["foldable-open", 673, 841, true, 16],
  ["tablet", 820, 1180, true, 16],
  ["tablet-landscape", 1180, 820, true, 16],
  ["laptop", 1366, 768, false, 16],
  ["laptop-large-text", 1366, 768, false, 32],
  ["desktop", 1920, 1080, false, 16],
  ["ultrawide", 2560, 1080, false, 16],
];

const usage = `usage: node screens.mjs <url or local file> <out folder> [--dark | --light] [--rtl] [--full] [--only phone,laptop]

--rtl    sets dir="rtl" on the page, for a page that has no Arabic or Hebrew version yet
--full   pictures show the whole page, not just the first view
--only   checks only these screens: ${SCREENS.map(([name]) => name).join(", ")}
Everything found is also written to report.json in the out folder.
Exit code: 0 clean, 2 problems found, 1 the check could not run.
Set CHROME_PATH when the browser is not found.`;

const stop = (text) => {
  console.error(text);
  process.exit(1);
};
const flags = [];
const places = [];
let only = null;
const args = process.argv.slice(2);
for (let i = 0; i < args.length; i++) {
  const match = /^--only(?:=(.*))?$/.exec(args[i]);
  if (match) only = (match[1] ?? args[++i] ?? "").split(",").map((name) => name.trim()).filter(Boolean);
  else if (args[i].startsWith("--")) flags.push(args[i]);
  else places.push(args[i]);
}
const [input, out] = places;
const unknown = flags.find((f) => !["--dark", "--light", "--rtl", "--full"].includes(f));
if (unknown) stop(`unknown option ${unknown}\n\n${usage}`);
if (flags.includes("--dark") && flags.includes("--light")) stop("pick --dark or --light, not both");
if (!input || !out || places.length > 2) stop(usage);
const badName = only?.find((name) => !SCREENS.some(([known]) => known === name));
if (only && (!only.length || badName)) stop(`${badName ? `no screen called "${badName}"` : "--only needs screen names"}\n\n${usage}`);
const onDisk = statSync(input, { throwIfNoEntry: false })?.isFile();
if (!onDisk && !/^https?:\/\//i.test(input)) stop(`"${input}" is not a file on disk or an http(s) address`);
const target = onDisk ? pathToFileURL(resolve(input)).href : input;
const scheme = flags.includes("--dark") ? "dark" : flags.includes("--light") ? "light" : "";
const screens = only ? SCREENS.filter(([name]) => only.includes(name)) : SCREENS;

// Runs inside the page.
function audit(touch) {
  const root = document.documentElement;
  const CONTROLS = 'button, [role="button"], a[href], input:not([type="hidden"]), select, textarea, summary';
  const label = (el) => (el.getAttribute("aria-label") || el.innerText || el.textContent || "").trim().replace(/\s+/g, " ");
  const name = (el) => {
    const text = label(el).slice(0, 30);
    const cls = typeof el.className === "string" && el.className ? `.${el.className.trim().split(/\s+/)[0]}` : "";
    return `${el.tagName.toLowerCase()}${el.id ? `#${el.id}` : cls}${text ? ` "${text}"` : ""}`;
  };
  const styles = new Map();
  const css = (el) => styles.get(el) ?? styles.set(el, getComputedStyle(el)).get(el);
  // Walks up the way the page is drawn, out of slots and web components too.
  const above = (el) => el.assignedSlot || el.parentElement || el.getRootNode().host || null;
  const parents = function* (el) { for (let p = above(el); p && p !== root; p = above(p)) yield p; };
  const everything = (from) => [...from.querySelectorAll("*")].flatMap((el) => [el, ...(el.shadowRoot ? everything(el.shadowRoot) : [])]);
  const inside = (el, selector) => [el, ...parents(el)].some((p) => p.matches(selector));
  const visible = (el) => {
    const r = el.getBoundingClientRect();
    return r.width > 1 && r.height > 1 && el.checkVisibility({ opacityProperty: true, visibilityProperty: true });
  };
  const scrolls = (el) => [...parents(el)].some((p) => p !== document.body && /auto|scroll|hidden|clip/.test(css(p).overflowX));
  const hasText = (el) => [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
  // Skip links and text kept for screen readers are drawn, but nobody sees them.
  const parked = (el) => {
    const r = el.getBoundingClientRect();
    if (r.bottom + scrollY <= 0 || r.right <= -500 || r.left >= root.scrollWidth + 500) return true;
    return [el, ...parents(el)].some((p) => {
      const s = css(p);
      if (/inset\((50|100)%/.test(s.clipPath) || (s.clip !== "auto" && s.position === "absolute")) return true;
      const box = p.getBoundingClientRect();
      return /hidden|clip/.test(s.overflowX) && /hidden|clip/.test(s.overflowY) && box.width <= 2 && box.height <= 2;
    });
  };
  const all = everything(document.body).filter((el) => !el.closest("noscript") && visible(el) && !parked(el));
  // What a box with hidden overflow leaves nothing of. The box itself is reported, not its content.
  const swallowed = new Set(all.filter((el) => {
    const r = el.getBoundingClientRect();
    for (const p of parents(el)) {
      const s = css(p);
      const box = p.getBoundingClientRect();
      if (/hidden|clip/.test(s.overflowX) && (r.left >= box.right - 1 || r.right <= box.left + 1)) return true;
      if (/hidden|clip/.test(s.overflowY) && (r.top >= box.bottom - 1 || r.bottom <= box.top + 1)) return true;
    }
    return false;
  }));
  const drawn = all.filter((el) => !swallowed.has(el));
  const controls = all.filter((el) => el.matches(CONTROLS));
  const problems = [];
  const add = (kind, list, detail = () => "") => {
    if (!list.length) return;
    const shown = list.slice(0, 3).map((el) => name(el) + detail(el)).join(", ");
    problems.push({ kind, count: list.length, text: `${kind}: ${shown}${list.length > 3 ? ` and ${list.length - 3} more` : ""}` });
  };

  const past = all.filter((el) => {
    const r = el.getBoundingClientRect();
    return (r.right > root.clientWidth + 1 || r.left < -1) && !scrolls(el);
  });
  const sideways = root.scrollWidth - root.clientWidth;
  if (sideways > 1) problems.push({ kind: "page scrolls sideways", count: 1, text: `page scrolls sideways by ${sideways}px` });
  const pastSet = new Set(past);
  add("past the screen edge", past.filter((el) => ![...parents(el)].some((p) => pastSet.has(p))));

  // A box that hides its overflow and cannot be scrolled takes the control with it.
  const kin = (el) => `${el.tagName} ${typeof el.className === "string" ? el.className : ""}`;
  const cut = controls.filter((el) => {
    if (inside(el, '[aria-hidden="true"], [inert]')) return false;
    const r = el.getBoundingClientRect();
    for (const p of parents(el)) {
      const x = css(p).overflowX;
      if (/auto|scroll/.test(x)) return false;
      if (!/hidden|clip/.test(x)) continue;
      if (css(p).textOverflow === "ellipsis") return false; // shortened on purpose
      const box = p.getBoundingClientRect();
      if (box.width > 1 && (r.right > box.right + 4 || r.left < box.left - 4)) return true;
    }
    return false;
  });
  // Four or more of a kind is a carousel or a moving strip, which has its own way to reach them.
  add("control cut off by its container", cut.filter((el) => cut.filter((other) => kin(other) === kin(el)).length < 4));

  add("text cut off", drawn.filter((el) => {
    if (!hasText(el)) return false;
    const s = css(el);
    const hidesX = /hidden|clip/.test(s.overflowX) && s.textOverflow !== "ellipsis";
    const hidesY = /hidden|clip/.test(s.overflowY) && s.webkitLineClamp === "none";
    return (hidesX && el.scrollWidth > el.clientWidth + 1) || (hidesY && el.scrollHeight > el.clientHeight + 2);
  }));

  const boxes = controls.filter((el) => !swallowed.has(el)).slice(0, 400).filter((el) => ![el, ...parents(el)].some((p) => /fixed|sticky/.test(css(p).position)))
    .map((el) => ({ el, r: el.getBoundingClientRect() }));
  const covered = new Set();
  boxes.forEach((a, i) => boxes.slice(i + 1).forEach((b) => {
    if (a.el.contains(b.el) || b.el.contains(a.el)) return;
    const w = Math.min(a.r.right, b.r.right) - Math.max(a.r.left, b.r.left);
    const h = Math.min(a.r.bottom, b.r.bottom) - Math.max(a.r.top, b.r.top);
    if (w <= 1 || h <= 1) return;
    const big = a.r.width * a.r.height > b.r.width * b.r.height ? a : b;
    const small = big === a ? b : a;
    // A small button inside a field or a clickable card is a normal pattern.
    if (w * h > 0.95 * small.r.width * small.r.height && w * h < 0.6 * big.r.width * big.r.height) return;
    if (w * h > 0.15 * small.r.width * small.r.height) covered.add(small.el);
  }));
  add("control overlaps another control", [...covered]);

  if (touch) {
    add("touch target under 44px", controls.filter((el) => {
      if (swallowed.has(el) || inside(el, '[aria-hidden="true"], [inert]')) return false;
      if (el.matches("a[href]") && css(el).display === "inline") return false; // a link inside a sentence
      const r = (el.closest("label") || el).getBoundingClientRect();
      return r.height < 43.5 || r.width < 43.5;
    }));
  }

  add("control with no name for a screen reader", controls.filter((el) => {
    if (label(el) || inside(el, '[aria-hidden="true"], [inert]')) return false;
    if (el.getAttribute("aria-labelledby") || el.title || el.placeholder || el.alt || el.labels?.length) return false;
    if (el.matches('input[type="submit"], input[type="reset"]')) return false;
    if (el.matches('input[type="button"]') && el.value) return false;
    return !el.querySelector("img[alt]:not([alt='']), svg title, [aria-label], [title]");
  }));

  add("picture that did not load", all.filter((img) => img.matches("img") && img.getAttribute("src") && img.complete && !img.naturalWidth));

  add("text under 11px", drawn.filter((el) => hasText(el) && !inside(el, '[aria-hidden="true"], svg') && parseFloat(css(el).fontSize) < 10.95), (el) => ` ${parseFloat(css(el).fontSize)}px`);

  add("line longer than 90 characters", drawn.filter((el) => {
    if (!el.matches("p, li, dd, blockquote")) return false;
    if ([...el.children].some((child) => !/^(inline|none|contents)/.test(css(child).display))) return false; // a layout, not a paragraph
    const range = document.createRange();
    range.selectNodeContents(el);
    const lines = new Set([...range.getClientRects()].map((r) => Math.round(r.top))).size;
    return lines > 1 && el.innerText.trim().length / lines > 90;
  }));

  // Contrast. A canvas turns any CSS color, oklch included, into plain numbers.
  const pen = Object.assign(document.createElement("canvas"), { width: 1, height: 1 }).getContext("2d", { willReadFrequently: true });
  const colors = new Map();
  const rgba = (value) => {
    if (!colors.has(value)) {
      pen.clearRect(0, 0, 1, 1);
      pen.fillStyle = value;
      pen.fillRect(0, 0, 1, 1);
      const [r, g, b, a] = pen.getImageData(0, 0, 1, 1).data;
      colors.set(value, [r, g, b, a / 255]);
    }
    return colors.get(value);
  };
  const over = (top, under) => [0, 1, 2].map((i) => top[i] * top[3] + under[i] * (1 - top[3]));
  const light = (color) => {
    const [r, g, b] = color.map((v) => (v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  // A picture or a filled box can sit behind the text without being its parent.
  // Look through the page at that point before calling the text faint.
  const somethingBetween = (el) => {
    el.scrollIntoView({ block: "center", inline: "nearest", behavior: "instant" });
    const range = document.createRange();
    range.selectNodeContents(el);
    const r = range.getBoundingClientRect();
    const family = new Set([el, ...parents(el), root]);
    const stack = el.getRootNode().elementsFromPoint(r.left + r.width / 2, r.top + r.height / 2);
    const from = stack.indexOf(el);
    if (from < 0) return true;
    for (const other of stack.slice(from + 1)) {
      const s = css(other);
      const filled = rgba(s.backgroundColor)[3] > 0.03;
      if (family.has(other)) {
        if (rgba(s.backgroundColor)[3] > 0.99) return false;
      } else if (filled || s.backgroundImage !== "none" || other.matches("img, video, canvas, picture") || other.closest("svg")) return true;
    }
    return false;
  };
  let unmeasured = 0;
  const ratios = new Map();
  for (const el of drawn) {
    if (!hasText(el) || inside(el, 'svg, [aria-hidden="true"], :disabled, [aria-disabled="true"], [inert]')) continue;
    const s = css(el);
    const layers = [];
    let known = s.webkitTextFillColor === s.color && s.mixBlendMode === "normal";
    let opaque = false;
    let fade = 1;
    for (const p of [el, ...parents(el), root]) {
      const ps = css(p);
      if (ps.backgroundImage !== "none" || ps.filter !== "none") known = false;
      for (const layer of ["::before", "::after"]) {
        const extra = getComputedStyle(p, layer);
        if (extra.content !== "none" && /absolute|fixed/.test(extra.position) && (extra.backgroundImage !== "none" || rgba(extra.backgroundColor)[3] > 0.03)) known = false;
      }
      const background = rgba(ps.backgroundColor);
      if (!opaque && background[3] > 0) layers.push(background);
      if (background[3] > 0.99) opaque = true;
      fade *= parseFloat(ps.opacity);
      if (opaque) break;
      // It floats over something this walk up the tree cannot see.
      if (/absolute|fixed/.test(ps.position)) known = false;
    }
    if (!known) { unmeasured++; continue; }
    // With no background set anywhere the browser paints its own canvas.
    const canvas = /dark/.test(css(root).colorScheme) && matchMedia("(prefers-color-scheme: dark)").matches ? [18, 18, 18] : [255, 255, 255];
    const behind = layers.reduceRight((under, layer) => over(layer, under), canvas);
    const color = rgba(s.color);
    const front = over([color[0], color[1], color[2], color[3] * fade], behind);
    const [hi, lo] = [light(front), light(behind)].sort((a, b) => b - a);
    const ratio = (hi + 0.05) / (lo + 0.05);
    const size = parseFloat(s.fontSize);
    const need = size >= 24 || (size >= 18.66 && Number(s.fontWeight) >= 700) ? 3 : 4.5;
    if (ratio < need - 0.05 && somethingBetween(el)) unmeasured++;
    else if (ratio < need - 0.05) ratios.set(el, `${ratio.toFixed(1)}:1, needs ${need}:1`);
  }
  window.scrollTo({ top: 0, behavior: "instant" });
  add("text too faint", [...ratios.keys()], (el) => ` ${ratios.get(el)}`);

  // Signs of generated design. They are for a person to judge, so they are not failures.
  const looks = [];
  const look = (kind, list) => { if (list.length) looks.push(`${kind}: ${list.slice(0, 3).map(name).join(", ")}${list.length > 3 ? ` and ${list.length - 3} more` : ""}`); };
  const gradient = (el) => /gradient\(/.test(css(el).backgroundImage);
  look("gradient text", drawn.filter((el) => gradient(el) && /text/.test(css(el).webkitBackgroundClip || css(el).backgroundClip)));
  look("emoji as an icon", drawn.filter((el) => hasText(el) && [...el.childNodes].some((n) => n.nodeType === 3 && /\p{Emoji_Presentation}|\p{Extended_Pictographic}\uFE0F/u.test(n.textContent))));
  look("spaced out capitals", drawn.filter((el) => {
    const s = css(el);
    const text = el.textContent.trim();
    return hasText(el) && parseFloat(s.letterSpacing) > parseFloat(s.fontSize) * 0.04 && text.length > 3 && (s.textTransform === "uppercase" || (/[A-Z]/.test(text) && text === text.toUpperCase()));
  }));
  look("side stripe", drawn.filter((el) => {
    const s = css(el);
    const start = parseFloat(s.borderLeftWidth);
    const end = parseFloat(s.borderRightWidth);
    return Math.max(start, end) >= 3 && Math.min(start, end) <= 1 && parseFloat(s.borderTopWidth) <= 1 && el.getBoundingClientRect().height > 40 && !el.matches("blockquote");
  }));
  const behind = (el) => {
    for (const p of [...parents(el), root]) if (rgba(css(p).backgroundColor)[3] > 0.99) return rgba(css(p).backgroundColor);
    return [255, 255, 255, 1];
  };
  look("surface with no visible edge", drawn.filter((el) => {
    const s = css(el);
    const r = el.getBoundingClientRect();
    if (parseFloat(s.borderTopLeftRadius) < 6 || r.width < 120 || r.height < 56 || s.boxShadow !== "none" || s.backgroundImage !== "none") return false;
    const edged = (one) => (parseFloat(one.borderTopWidth) > 0 && rgba(one.borderTopColor)[3] > 0.03) || one.boxShadow !== "none" || (one.outlineStyle !== "none" && parseFloat(one.outlineWidth) > 0);
    if (edged(s) || ["::before", "::after"].some((layer) => getComputedStyle(el, layer).content !== "none" && edged(getComputedStyle(el, layer)))) return false;
    // The edge can also belong to a wrapper or an overlay of the same size.
    const same = (one) => { const o = one.getBoundingClientRect(); return Math.abs(o.width - r.width) < 14 && Math.abs(o.height - r.height) < 14 && edged(css(one)); };
    if ([...[...parents(el)].slice(0, 3), ...el.children, ...(el.parentElement?.children ?? [])].some((one) => one !== el && same(one))) return false;
    const own = rgba(s.backgroundColor);
    if (own[3] < 0.99 || el.matches("img, video, canvas")) return false;
    const [hi, lo] = [light(own.slice(0, 3)), light(behind(el).slice(0, 3))].sort((a, b) => b - a);
    return (hi + 0.05) / (lo + 0.05) < 1.15;
  }));
  look("colored glow", drawn.filter((el) => {
    const shadow = css(el).boxShadow;
    if (shadow === "none") return false;
    return shadow.split(/,(?![^(]*\))/).some((part) => {
      const color = /(?:rgba?|oklch|oklab|color|hsla?|lab|lch)\([^)]*\)/.exec(part);
      const [, , blur = 0] = [...part.replace(color?.[0] ?? "", "").matchAll(/-?[\d.]+(?=px)/g)].map(Number);
      if (!color || blur < 16) return false;
      const [r, g, b, a] = rgba(color[0]);
      return a > 0.15 && Math.max(r, g, b) - Math.min(r, g, b) > 90;
    });
  }));
  // A system repeats itself. These count how many different answers the page gives to one question.
  const words = drawn.filter((el) => hasText(el) && !inside(el, 'svg, [aria-hidden="true"]'));
  const tally = (list, of) => list.reduce((map, el) => map.set(of(el), (map.get(of(el)) ?? 0) + 1), new Map());
  const listed = (map) => [...map.keys()].sort((a, b) => a - b).join(", ");
  const sizes = tally(words, (el) => Math.round(parseFloat(css(el).fontSize)));
  if (sizes.size > 9) looks.push(`many text sizes: ${sizes.size} on one page (${listed(sizes)})`);
  const reading = [...sizes].sort((a, b) => b[1] - a[1])[0]?.[0] ?? 16;
  if (words.length > 12 && Math.max(...sizes.keys()) < reading * 1.5) looks.push(`nothing leads: the largest text is ${Math.max(...sizes.keys())}px and most text is ${reading}px`);
  const corners = tally(drawn.filter((el) => {
    const r = el.getBoundingClientRect();
    const radius = parseFloat(css(el).borderTopLeftRadius);
    return radius > 0 && radius < Math.min(r.width, r.height) / 2 - 1 && (css(el).boxShadow !== "none" || rgba(css(el).backgroundColor)[3] > 0.03 || el.matches("img"));
  }), (el) => Math.round(parseFloat(css(el).borderTopLeftRadius)));
  if (corners.size > 6) looks.push(`many corner radii: ${corners.size} on one page (${listed(corners)})`);
  look("spacing off the grid", drawn.filter((el) => {
    const s = css(el);
    return [s.paddingTop, s.paddingBottom, s.paddingLeft, s.paddingRight, s.rowGap, s.columnGap].some((value) => /^[\d.]+px$/.test(value) && Number.isInteger(parseFloat(value)) && parseFloat(value) > 4 && parseFloat(value) % 2);
  }));
  look("wall of equal cards", drawn.filter((el) => {
    const twins = [...el.children].filter((child) => {
      const s = css(child);
      return visible(child) && parseFloat(s.borderTopLeftRadius) >= 6 && !child.matches("button, a, input, img, li") && child.getBoundingClientRect().height > 90 && (s.boxShadow !== "none" || parseFloat(s.borderTopWidth) > 0) && !child.querySelector("img, canvas, video");
    });
    const box = twins[0]?.getBoundingClientRect();
    return twins.length >= 6 && twins.every((child) => Math.abs(child.getBoundingClientRect().width - box.width) < 2 && Math.abs(child.getBoundingClientRect().height - box.height) < 2);
  }));
  return { problems, looks, unmeasured, reading, viewport: !!document.querySelector('meta[name="viewport" i]') };
}

let browser;
let failed = 0;
try {
  browser = await openBrowser();
  await browser.media({ scheme, reducedMotion: true });
  const report = { target, scheme: scheme || "default", rtl: flags.includes("--rtl"), screens: [], looks: [], pageErrors: [] };
  const looks = new Map();
  const pageErrors = new Set();
  const reading = {};
  let viewportTag = true;
  let slowest = false;
  let unmeasured = 0;

  for (const [name, width, height, touch, text] of screens) {
    await browser.viewport({ width, height, mobile: touch });
    await browser.send("Page.setFontSizes", { fontSizes: { standard: text } });
    const page = await browser.goto(target);
    mkdirSync(out, { recursive: true }); // only once there is a page to save
    if (flags.includes("--rtl")) await browser.evaluate('void (document.documentElement.dir = "rtl")');
    await browser.wake();
    await wait(250);
    const found = await browser.evaluate(audit, touch);
    await browser.screenshot(join(out, `${name}.png`), { full: flags.includes("--full") });
    page.errors.forEach((error) => pageErrors.add(error));
    for (const line of found.looks) if (!looks.has(line.split(":")[0])) looks.set(line.split(":")[0], line);
    reading[name] = found.reading;
    viewportTag &&= found.viewport;
    slowest ||= page.slow;
    unmeasured = Math.max(unmeasured, found.unmeasured);
    if (found.problems.length) failed++;
    report.screens.push({ name, width, height, textScale: text / 16, problems: found.problems });
    console.log(`${found.problems.length ? "CHECK" : "ok   "} ${name} ${width}x${height}${text === 32 ? " text 200%" : ""}`);
    for (const problem of found.problems) console.log(`      ${problem.text}`);
  }

  const pageProblems = [];
  if (reading["phone-large-text"] && reading["phone-large-text"] <= (reading.phone ?? 0)) looks.set("fixed text size", "fixed text size: text ignores the reader's font size, so use rem instead of px");
  if (!viewportTag) pageProblems.push('no <meta name="viewport">, so phones shrink the desktop page');
  for (const error of [...pageErrors].slice(0, 5)) pageProblems.push(`script error: ${error}`);
  if (pageProblems.length) console.log(`\nCHECK whole page\n${pageProblems.map((line) => `      ${line}`).join("\n")}`);
  if (looks.size) console.log(`\nLOOK  signs of generated design, judge them yourself\n${[...looks.values()].map((line) => `      ${line}`).join("\n")}`);
  if (slowest) console.log("\nnote: the page was still loading after 20 seconds, so parts of it may be missing here");
  if (unmeasured) console.log(`\nnote: contrast was not measured for up to ${unmeasured} pieces of text, because they sit on a picture, a gradient or a floating layer`);
  report.looks = [...looks.values()];
  report.pageErrors = pageProblems;
  report.contrastNotMeasured = unmeasured;
  writeFileSync(join(out, "report.json"), JSON.stringify(report, null, 2) + "\n");
  console.log(`\n${screens.length - failed} of ${screens.length} screens clean. Pictures and report.json are in ${resolve(out)}. Look at them too: this finds broken layouts, not weak ones.`);
  if (failed || pageProblems.length) process.exitCode = 2;
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
} finally {
  await browser?.close();
}
