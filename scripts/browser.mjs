// Drives an installed Chrome, Edge or Chromium for the other tools.
// Needs Node 22+. Nothing to install.
import { spawn } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

export const wait = (ms) => new Promise((done) => setTimeout(done, Math.max(0, ms)));

export function findBrowser(env = process.env) {
  // A wrong CHROME_PATH is a mistake to report, not one to quietly work around.
  if (env.CHROME_PATH) {
    if (existsSync(env.CHROME_PATH)) return env.CHROME_PATH;
    throw new Error(`CHROME_PATH is set to "${env.CHROME_PATH}", and there is no file there`);
  }
  const programs = [env.PROGRAMFILES, env["PROGRAMFILES(X86)"], env.LOCALAPPDATA].filter(Boolean);
  const found = [
    ...programs.map((p) => join(p, "Google/Chrome/Application/chrome.exe")),
    ...programs.map((p) => join(p, "Microsoft/Edge/Application/msedge.exe")),
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
    "/Applications/Chromium.app/Contents/MacOS/Chromium",
    "/usr/bin/google-chrome",
    "/usr/bin/google-chrome-stable",
    "/usr/bin/microsoft-edge",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
    "/snap/bin/chromium",
  ].find((p) => existsSync(p));
  if (!found) throw new Error("No Chrome, Edge or Chromium found. Set CHROME_PATH to one.");
  return found;
}

export async function openBrowser({ headless = true, width = 1440, height = 900 } = {}) {
  if (typeof WebSocket === "undefined") throw new Error(`Node 22 or newer is needed, this is ${process.version}`);
  const program = findBrowser();
  const profile = mkdtempSync(join(tmpdir(), "redesign-browser-"));
  const child = spawn(program, [
    ...(headless ? ["--headless=new", "--hide-scrollbars", "about:blank"] : ["--app=about:blank", `--window-size=${width},${height}`]),
    "--remote-debugging-port=0", `--user-data-dir=${profile}`,
    "--no-first-run", "--no-default-browser-check", "--mute-audio",
  ], { stdio: "ignore" });
  let spawnError;
  child.once("error", (error) => { spawnError = error; });
  const killNow = () => { if (child.exitCode === null) child.kill(); };
  const interrupted = () => { killNow(); process.exit(130); };
  process.once("exit", killNow);
  process.once("SIGINT", interrupted);

  let socket;
  let open = false;
  const close = async () => {
    if (open) await Promise.race([send("Browser.close").catch(() => {}), wait(2000)]);
    if (child.exitCode === null && !spawnError) {
      await Promise.race([new Promise((done) => child.once("exit", done)), wait(700)]);
      killNow();
    }
    process.off("exit", killNow);
    process.off("SIGINT", interrupted);
    // Windows keeps the files locked until the last browser process is gone.
    for (let i = 0; i < 40; i++) {
      try {
        rmSync(profile, { recursive: true, force: true });
        break;
      } catch {
        await wait(250);
      }
    }
  };

  let id = 0;
  const waiting = new Map();
  const listeners = new Map();
  const on = (method, handler) => listeners.set(method, [...(listeners.get(method) ?? []), handler]);
  // Nothing waits for ever: a stuck page or server becomes an error.
  function send(method, params = {}, timeout = 60000) {
    if (!open) return Promise.reject(new Error("the browser was closed"));
    return new Promise((done, fail) => {
      const key = ++id;
      const timer = setTimeout(() => {
        waiting.delete(key);
        fail(new Error(`the browser did not answer ${method} within ${timeout / 1000} seconds`));
      }, timeout);
      const settled = (next) => (value) => { clearTimeout(timer); next(value); };
      waiting.set(key, { done: settled(done), fail: settled(fail) });
      socket.send(JSON.stringify({ id: key, method, params }));
    });
  }

  try {
    const portFile = join(profile, "DevToolsActivePort");
    let port = "";
    for (let i = 0; i < 200 && !port; i++) {
      if (spawnError) throw spawnError;
      // The file can exist for a moment before its content does.
      if (existsSync(portFile)) port = readFileSync(portFile, "utf8").split("\n")[0].trim();
      if (!port) await wait(100);
    }
    if (!port) throw new Error(`the browser did not start (${program})`);
    let tab;
    for (let i = 0; i < 50 && !tab; i++) {
      tab = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find((t) => t.type === "page");
      if (!tab) await wait(100);
    }
    if (!tab) throw new Error("the browser opened without a page");
    socket = new WebSocket(tab.webSocketDebuggerUrl);
    await new Promise((done, fail) => {
      socket.onopen = done;
      socket.onerror = () => fail(new Error("could not talk to the browser"));
    });
    open = true;
    socket.onclose = () => {
      open = false;
      for (const { fail } of waiting.values()) fail(new Error("the browser was closed"));
      waiting.clear();
    };
    socket.onmessage = ({ data }) => {
      const message = JSON.parse(data);
      if (message.method) {
        for (const handler of listeners.get(message.method) ?? []) handler(message.params);
        return;
      }
      const entry = waiting.get(message.id);
      if (!entry) return;
      waiting.delete(message.id);
      if (message.error) entry.fail(new Error(message.error.message));
      else entry.done(message.result);
    };

    // What the page is doing, so goto can tell loaded from still loading.
    const requests = new Set();
    let lastChange = Date.now();
    let loader = "";
    let status = 0;
    let loaded = 0;
    let errors = [];
    const settle = ({ requestId }) => { requests.delete(requestId); lastChange = Date.now(); };
    on("Network.requestWillBeSent", ({ requestId, type }) => {
      if (type === "WebSocket" || type === "EventSource") return;
      requests.add(requestId);
      lastChange = Date.now();
    });
    on("Network.loadingFinished", settle);
    on("Network.loadingFailed", settle);
    // A live stream never finishes, so its first answer is enough.
    on("Network.responseReceived", ({ requestId, loaderId, type, response }) => {
      if (type === "Document" && requestId === loaderId) { loader = loaderId; status = response.status; }
      if (response.mimeType === "text/event-stream") settle({ requestId });
    });
    on("Page.loadEventFired", () => { loaded = Date.now(); });
    on("Runtime.exceptionThrown", ({ exceptionDetails }) => {
      errors.push((exceptionDetails.exception?.description || exceptionDetails.text).split("\n")[0]);
    });
    // An alert would freeze the page and every call after it.
    on("Page.javascriptDialogOpening", () => { send("Page.handleJavaScriptDialog", { accept: true }).catch(() => {}); });
    await Promise.all([send("Page.enable"), send("Network.enable"), send("Runtime.enable")]);

    const evaluate = async (code, ...args) => {
      const expression = typeof code === "function" ? `(${code})(...${JSON.stringify(args)})` : code;
      const { result, exceptionDetails } = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
      if (exceptionDetails) throw new Error(exceptionDetails.exception?.description || exceptionDetails.text);
      return result.value;
    };

    // Opens a page and waits for its load event and a quiet network.
    // Returns { status, slow, errors }. Throws when there is no page to look at.
    const goto = async (url, { timeout = 20000 } = {}) => {
      requests.clear();
      loaded = 0;
      status = 0;
      loader = "";
      errors = [];
      lastChange = Date.now();
      const answer = await send("Page.navigate", { url }, timeout)
        .catch((error) => { throw open ? new Error(`${url} did not answer within ${timeout / 1000} seconds`) : error; });
      if (answer.errorText) throw new Error(`could not open ${url}: ${answer.errorText}`);
      const end = Date.now() + timeout;
      // Big sites never go quiet, so six seconds after the load event is enough.
      const quiet = () => requests.size === 0 && Date.now() - lastChange >= 400;
      while (Date.now() < end && !(loaded && (quiet() || Date.now() - loaded > 6000))) await wait(50);
      const slow = !loaded;
      if (/^https?:/i.test(url) && loader === answer.loaderId && status >= 400) throw new Error(`${url} answered ${status}, so this is an error page and not the screen`);
      return { status, slow, errors };
    };

    const viewport = ({ width, height, scale = 1, mobile = false }) =>
      Promise.all([
        send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: scale, mobile }),
        send("Emulation.setTouchEmulationEnabled", { enabled: mobile }),
      ]);

    const media = ({ scheme, reducedMotion } = {}) =>
      send("Emulation.setEmulatedMedia", { features: [
        ...(reducedMotion ? [{ name: "prefers-reduced-motion", value: "reduce" }] : []),
        ...(scheme ? [{ name: "prefers-color-scheme", value: scheme }] : []),
      ] });

    const screenshot = async (path, { type = "png", quality, full = false, maxHeight = 12000 } = {}) => {
      let clip;
      if (full) {
        const { cssContentSize, cssLayoutViewport } = await send("Page.getLayoutMetrics");
        clip = { x: 0, y: 0, width: cssLayoutViewport.clientWidth, height: Math.min(maxHeight, Math.ceil(cssContentSize.height)), scale: 1 };
      }
      const { data } = await send("Page.captureScreenshot", { format: type, quality, ...(clip ? { clip, captureBeyondViewport: true } : {}) });
      writeFileSync(path, Buffer.from(data, "base64"));
    };

    // Scrolls to the end and back so lazy images and scroll reveals are there.
    const wake = () => evaluate(async () => {
      const pause = (ms) => new Promise((done) => setTimeout(done, ms));
      const root = document.scrollingElement || document.documentElement;
      for (let step = 0; step < 30 && root.scrollTop < 20000; step++) {
        const before = root.scrollTop;
        window.scrollTo({ top: before + window.innerHeight, behavior: "instant" });
        await pause(60);
        if (root.scrollTop <= before) break;
      }
      window.scrollTo({ top: 0, behavior: "instant" });
      const loaded = (image) => new Promise((done) => {
        image.addEventListener("load", done, { once: true });
        image.addEventListener("error", done, { once: true });
      });
      await Promise.race([Promise.all([...document.images].filter((image) => !image.complete).map(loaded)), pause(5000)]);
      await Promise.race([document.fonts.ready, pause(3000)]);
    });

    return { program, send, on, evaluate, goto, viewport, media, screenshot, wake, close, isOpen: () => open };
  } catch (error) {
    await close();
    throw error;
  }
}
