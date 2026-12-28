// Runs the browser tools against small pages whose faults are known.
// node --test scripts/tests/tools.test.mjs
import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { after, before, describe, test } from "node:test";
import { fileURLToPath } from "node:url";
import { findBrowser, openBrowser } from "../browser.mjs";

const scripts = dirname(dirname(fileURLToPath(import.meta.url)));
const folder = mkdtempSync(join(tmpdir(), "redesign tools "));
const run = (tool, ...args) => new Promise((done) => {
  execFile(process.execPath, [join(scripts, tool), ...args], { cwd: folder, timeout: 120000 }, (error, stdout, stderr) => done({ code: error ? error.code : 0, text: stdout + stderr }));
});
const page = (css, body, head = '<meta name="viewport" content="width=device-width">') =>
  `<!doctype html><html lang="en"><head><meta charset="utf-8">${head}<style>body{margin:0;padding:16px;font:1rem/1.5 system-ui;color:#111;background:#f4f4f5}button{min-height:48px;min-width:48px}${css}</style></head><body>${body}</body></html>`;
const save = (name, text) => writeFileSync(join(folder, name), text);
const browserMissing = (() => { try { findBrowser(); return false; } catch (error) { return error.message; } })();
const has = (command) => new Promise((done) => execFile(command, ["-version"], (error) => done(!error)));

let server;
let base;
before(async () => {
  save("good.html", page(".card{background:#fff;border-radius:12px;padding:16px;box-shadow:0 0 0 1px rgb(0 0 0/.08),0 1px 2px rgb(0 0 0/.06)}", '<h1>Orders</h1><div class="card">Three orders need review</div><p><button>Review orders</button></p>'));
  save("bad.html", page(
    ".wide{width:700px;height:9px}.clip{overflow:hidden}.clip button{margin-left:900px}.cut{height:20px;overflow:hidden}.faint{color:#bbb}.tiny{font-size:9px}.a,.b{position:absolute;top:600px;left:20px;width:150px}.b{left:60px}.flat{background:#fafafa;border-radius:12px;height:80px}.grad{background:linear-gradient(90deg,#a0f,#f0a);-webkit-background-clip:text;color:transparent}",
    '<h1 class="grad">Title</h1><div class="wide"></div><div class="clip"><button>Lost</button></div><div class="cut">This text needs far more than the one line that its box leaves for it here</div><p class="faint">Faint</p><p class="tiny">Tiny</p><button style="min-height:0;height:20px">x</button><button></button><img src="gone.png" width="50" height="50"><button class="a">One</button><button class="b">Two</button><div class="flat">Flat card</div><p>\u{1F680} Go</p><script>throw new Error("boom")</script>'));
  mkdirSync(join(folder, "css"));
  save("css/site.css", "h1{background:url(../dot.svg)}@media (prefers-color-scheme:dark){h1{color:#eee}}");
  save("dot.svg", '<svg xmlns="http://www.w3.org/2000/svg" width="8" height="8"><circle r="4"/></svg>');
  save("site.html", '<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="css/site.css"></head><body><h1>طلبات اليوم</h1><script>document.querySelector("h1").id="ran"</script></body></html>');
  save("story.html", '<!doctype html><html><head><meta charset="utf-8"><meta name="redesign-steps" content="Copy"><style>html.s1 p{color:#063}</style></head><body><p class="swap" data-at="1"><span class="from">Send</span><span class="to">احفظ الطلب</span></p></body></html>');
  server = createServer((request, response) => {
    if (request.url === "/silent") return;
    const file = join(folder, decodeURIComponent(new URL(request.url, "http://x").pathname));
    const ok = request.url !== "/" && existsSync(file);
    const type = { css: "text/css", svg: "image/svg+xml" }[file.split(".").pop()] ?? "text/html";
    response.writeHead(ok ? 200 : 404, { "content-type": type });
    response.end(ok ? readFileSync(file) : "<h1>Not found</h1>");
  });
  await new Promise((done) => server.listen(0, "127.0.0.1", done));
  base = `http://127.0.0.1:${server.address().port}`;
});
after(() => {
  server.closeAllConnections();
  server.close();
  rmSync(folder, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
});

test("bad arguments are refused with a reason", async () => {
  const cases = [
    [["screens.mjs", "good.html", "o", "--drak"], /unknown option --drak/],
    [["screens.mjs", "good.html", "o", "--only", "watch"], /no screen called "watch"/],
    [["screens.mjs", "nope.html", "o"], /not a file on disk/],
    [["snapshot.mjs", "good.html", "o.html", "--drak"], /unknown option --drak/],
    [["snapshot.mjs", "good.html", "o.html", "--width", "0"], /whole number above 0/],
    [["story.mjs", "good.html", "o.mp4"], /redesign-steps/],
    [["story.mjs", "story.html", "o.mp4", "--fast"], /unknown option --fast/],
  ];
  const results = await Promise.all(cases.map(([args]) => run(...args)));
  results.forEach(({ code, text }, i) => {
    assert.equal(code, 1, cases[i][0].join(" "));
    assert.match(text, cases[i][1]);
  });
});

test("a wrong CHROME_PATH is reported", () => {
  assert.throws(() => findBrowser({ CHROME_PATH: join(folder, "none") }), /CHROME_PATH is set to/);
});

describe("in a browser", { skip: browserMissing, concurrency: 3 }, () => {
  test("screens passes a good page on every screen", async () => {
    const { code, text } = await run("screens.mjs", "good.html", "good");
    assert.equal(code, 0, text);
    assert.match(text, /11 of 11 screens clean/);
    assert.doesNotMatch(text, /LOOK/);
    assert.ok(existsSync(join(folder, "good/ultrawide.png")));
  });

  test("screens names every known fault", async () => {
    const { code, text } = await run("screens.mjs", "bad.html", "bad", "--only=phone,laptop");
    assert.equal(code, 2, text);
    for (const kind of ["page scrolls sideways", "past the screen edge", "control cut off by its container", "text cut off", "control overlaps another control", "touch target under 44px", "control with no name", "picture that did not load", "text under 11px", "text too faint", "script error: Error: boom", "gradient text", "emoji as an icon", "surface with no visible edge"]) {
      assert.ok(text.includes(kind), `missing "${kind}" in:\n${text}`);
    }
    assert.equal(JSON.parse(readFileSync(join(folder, "bad/report.json"), "utf8")).screens.length, 2);
  });

  // Each of these fooled an earlier version on a real site.
  test("screens stays quiet about things that only look broken", async () => {
    const slide = '<button class="slide">Slide</button>';
    save("tricky.html", page(
      ".skip{position:absolute;top:-80px;left:0}.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}.strip{overflow:hidden;white-space:nowrap;width:300px}.slide{width:180px}.name{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;width:120px}.name a{display:inline}.photo{position:relative;height:120px;width:280px}.photo i{position:absolute;inset:0;background:#123}.photo b{position:relative;color:#fff}.ring{position:relative;background:#f4f4f5;border-radius:12px;height:80px}.ring::after{content:'';position:absolute;inset:0;border-radius:12px;border:1px solid #ccc}li{max-width:none}",
      `<a class="skip" href="#m">Skip to content</a><a class="skip" href="#n">Skip to search</a><span class="sr"><button>Hidden label</button></span><h1 id="m">Trips</h1><div class="strip">${slide.repeat(8)}</div><div class="name">Long trip name with <a href="#x">a link at the very end</a></div><div class="photo"><i></i><b>White on a dark layer</b></div><div class="ring">Ringed card</div><ul><li><div>First</div><div>Second</div><noscript>${"<img src='long-address-in-a-fallback.png'>".repeat(12)}</noscript></li></ul><p aria-hidden="true" style="font-size:8px;color:#ddd">decoration</p>`));
    const { code, text } = await run("screens.mjs", "tricky.html", "tricky", "--only", "phone,laptop");
    assert.equal(code, 0, text);
    assert.doesNotMatch(text, /LOOK/);
  });

  test("screens sees inside web components", async () => {
    save("parts.html", page("", `<h1>Orders</h1><x-card></x-card><script>customElements.define("x-card", class extends HTMLElement { connectedCallback() { this.attachShadow({ mode: "open" }).innerHTML = '<p style="color:#ccc">Faint inside</p><button style="width:20px;height:20px;min-height:0">y</button>'; } })</script>`));
    const { code, text } = await run("screens.mjs", "parts.html", "parts", "--only", "phone");
    assert.equal(code, 2, text);
    assert.match(text, /text too faint: p "Faint inside"/);
    assert.match(text, /touch target under 44px: button "y"/);
  });

  test("dark, right to left and 200% text are really applied", async () => {
    save("modes.html", page("@media (prefers-color-scheme:dark){body{background:#111;color:#333}}[dir=rtl] h1{font-size:9px}", "<h1>Orders</h1><p>Text</p>"));
    const [dark, light, rtl] = await Promise.all([
      run("screens.mjs", "modes.html", "m1", "--only", "phone", "--dark"),
      run("screens.mjs", "modes.html", "m2", "--only", "phone,phone-large-text", "--light"),
      run("screens.mjs", "modes.html", "m3", "--only", "phone", "--rtl"),
    ]);
    assert.match(dark.text, /text too faint/);
    assert.equal(light.code, 0, light.text);
    assert.match(light.text, /phone-large-text 390x844 text 200%/);
    assert.match(rtl.text, /text under 11px: h1/);
  });

  test("screens counts sizes, corners and gaps that do not belong to a system", async () => {
    const line = (k) => `<p style="font-size:${11 + k}px">Line ${k}</p><div style="border-radius:${3 + k * 2}px;background:#fff;box-shadow:0 0 0 1px #999;padding:13px;margin:8px 0">Box</div>`;
    save("mess.html", page("", `<h1>Orders</h1>${Array.from({ length: 11 }, (_, k) => line(k)).join("")}`));
    save("flat.html", page("h1{font-size:18px}p{font-size:14px}", `<h1>Orders</h1>${"<p>Row of text</p>".repeat(14)}`));
    const [mess, flat] = await Promise.all([run("screens.mjs", "mess.html", "mess", "--only", "phone,phone-large-text"), run("screens.mjs", "flat.html", "flat", "--only", "phone,phone-large-text")]);
    for (const sign of ["many text sizes", "many corner radii", "spacing off the grid"]) assert.match(mess.text, new RegExp(sign));
    assert.match(flat.text, /nothing leads/);
    assert.match(flat.text, /fixed text size/);
  });

  test("screens notices a page without a viewport tag", async () => {
    save("plain.html", page("", "<h1>Orders</h1>", ""));
    const { code, text } = await run("screens.mjs", "plain.html", "plain", "--only", "phone");
    assert.equal(code, 2, text);
    assert.match(text, /no <meta name="viewport">/);
  });

  test("an error page is not taken for the screen", async () => {
    const [screens, snapshot] = await Promise.all([run("screens.mjs", `${base}/none`, "none"), run("snapshot.mjs", `${base}/none`, "none.html")]);
    for (const { code, text } of [screens, snapshot]) {
      assert.equal(code, 1);
      assert.match(text, /answered 404/);
    }
    assert.ok(!existsSync(join(folder, "none.html")) && !existsSync(join(folder, "none")));
  });

  test("a server that never answers is an error, not a hang", async () => {
    const browser = await openBrowser();
    try {
      await assert.rejects(browser.goto(`${base}/silent`, { timeout: 1500 }), /did not answer within 1.5 seconds/);
    } finally {
      await browser.close();
    }
  });

  test("snapshot saves a page that stands alone", async () => {
    const [web, disk] = await Promise.all([run("snapshot.mjs", `${base}/site.html`, "out/web.html", "pass 1", "--dark"), run("snapshot.mjs", "site.html", "out/disk.html")]);
    assert.equal(web.code, 0, web.text);
    assert.equal(disk.code, 0, disk.text);
    const html = readFileSync(join(folder, "out/web.html"), "utf8");
    assert.match(html, /data:image\/svg\+xml/);
    assert.match(html, /name="redesign-pass" content="pass 1"/);
    assert.match(html, /<h1 id="ran">طلبات اليوم/);
    assert.match(html, /@media \(min-width: 0px\)/);
    assert.doesNotMatch(html, /<script|<link/);
    assert.match(readFileSync(join(folder, "out/disk.html"), "utf8"), /h1\{background/);
    assert.ok(existsSync(join(folder, "out/web.live.png")));
  });

  test("a story renders the same way twice, with every kind of step", async (t) => {
    if (!(await has("ffmpeg"))) return t.skip("ffmpeg is not installed");
    save("full.html", '<!doctype html><html><head><meta charset="utf-8"><meta content="Spacing, Color, Details" name="redesign-steps"><style>div{padding:8px;background:#fff;border-radius:20px}html.s1 div{margin:20px}html.s2 body{color:#063}html.s3 div{border-radius:8px}</style></head><body><div data-gap data-slop="Tight">1</div><div data-gap data-radius>2</div><div data-gap data-radius>3</div><div data-gap>4</div><div data-gap>5</div></body></html>');
    for (const name of ["one.mp4", "two.mp4"]) {
      const { code, text } = await run("story.mjs", "full.html", name, "--draft", "--wide");
      assert.equal(code, 0, text);
      assert.doesNotMatch(text, /warning/);
    }
    const psnr = await new Promise((done) => execFile("ffmpeg", ["-hide_banner", "-i", join(folder, "one.mp4"), "-i", join(folder, "two.mp4"), "-lavfi", "psnr", "-f", "null", "-"], (error, stdout, stderr) => done(stderr)));
    const worst = /min:(inf|[\d.]+)/.exec(psnr)[1];
    assert.ok(worst === "inf" || Number(worst) > 40, `the two videos differ, worst frame ${worst}dB`);
  });

  test("compare names what a redesign lost and what it made up", async () => {
    save("old.html", page("", '<h1>Trip</h1><p>Total 6,300</p><p>\u0627\u0644\u0631\u0635\u064a\u062f \u0661\u0662\u0663</p><button>Book</button><button>Share trip</button><button>Call Nadia</button>'));
    save("new.html", page("", '<h1>Trip</h1><p>Total 6,300, rated 4.9</p><p>123</p><button>Book</button><button aria-label="Call Nadia">C</button><div aria-hidden="true">10 20 30</div>'));
    const lost = await run("compare.mjs", "old.html", "new.html", "pair.png");
    assert.equal(lost.code, 2, lost.text);
    assert.match(lost.text, /button "Share trip"/);
    assert.doesNotMatch(lost.text, /"Book"|"Call Nadia"|CHECK figures/);
    assert.match(lost.text, /only in the new screen[^\n]*\n\s+4\.9\n/);
    assert.ok(readFileSync(join(folder, "pair.png")).length > 2000);
    assert.equal((await run("compare.mjs", "old.html", "old.html", "same.png")).code, 0);
    assert.equal((await run("compare.mjs", "old.html", "missing.html", "x.png")).code, 1);
  });

  test("story renders a video", async (t) => {
    if (!(await has("ffmpeg"))) return t.skip("ffmpeg is not installed");
    const { code, text } = await run("story.mjs", "story.html", "story.mp4", "--draft");
    assert.equal(code, 0, text);
    assert.ok(readFileSync(join(folder, "story.mp4")).length > 5000);
  });

  test("two renders in one folder do not mix", async (t) => {
    if (!(await has("ffmpeg"))) return t.skip("ffmpeg is not installed");
    const both = await Promise.all([run("story.mjs", "story.html", "a.mp4", "--draft"), run("story.mjs", "story.html", "b.mp4", "--draft")]);
    both.forEach(({ code, text }) => assert.equal(code, 0, text));
  });
});
