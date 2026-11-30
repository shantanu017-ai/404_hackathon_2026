import puppeteer from "puppeteer-core";
import { mkdir } from "node:fs/promises";
import { rmSync } from "node:fs";

const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const BASE = "http://localhost:3001";
const OUT = ".qa";
const PROFILE = `${OUT}/qa-profile`;
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

const shots = [];
const problems = [];

async function main() {
  await mkdir(OUT, { recursive: true });
  rmSync(PROFILE, { recursive: true, force: true });

  const browser = await puppeteer.launch({
    executablePath: CHROME,
    headless: "new",
    userDataDir: PROFILE,
    args: ["--hide-scrollbars", "--force-device-scale-factor=1"],
  });

  const page = await browser.newPage();
  const consoleErrors = [];
  const failedRequests = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") consoleErrors.push(msg.text());
  });
  page.on("pageerror", (err) => consoleErrors.push(`pageerror: ${err.message}`));
  page.on("response", (res) => {
    if (res.status() >= 400)
      failedRequests.push(
        `${res.status()} ${res.request().method()} ${res.request().resourceType()} ${res.url()}`,
      );
  });
  page.on("requestfailed", (req) =>
    failedRequests.push(`FAILED ${req.url()} ${req.failure()?.errorText ?? ""}`),
  );

  // --- desktop 404 ---
  await page.setViewport({ width: 1440, height: 980 });
  const nav = await page.goto(`${BASE}/registry/room-9`, {
    waitUntil: "networkidle2",
  });
  const documentStatus = nav?.status();
  const title = await page.title();
  const h1 = await page.$eval("h1", (el) => el.textContent?.trim());
  await page.screenshot({ path: `${OUT}/desk-404-full.png`, fullPage: true });
  shots.push(`${OUT}/desk-404-full.png`);

  // --- carry the lamp's light to the seal ---
  const seal = await page.$eval("#seal", (el) => {
    const r = el.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  });
  await page.mouse.move(seal.x - 170, seal.y - 90, { steps: 6 });
  await wait(450);
  await page.screenshot({ path: `${OUT}/desk-404-lamp.png` });
  shots.push(`${OUT}/desk-404-lamp.png`);

  await page.mouse.move(seal.x, seal.y, { steps: 8 });
  await wait(900);
  const heatMid = await page.evaluate(() =>
    getComputedStyle(document.querySelector(".desk")).getPropertyValue("--heat").trim(),
  );
  await page.screenshot({ path: `${OUT}/desk-404-heat.png` });
  shots.push(`${OUT}/desk-404-heat.png`);

  const lampOpened = await page
    .waitForFunction(() => document.querySelector("dialog")?.open === true, {
      timeout: 4000,
    })
    .then(() => true)
    .catch(() => false);
  if (!lampOpened) problems.push("lamp did not open the letter");
  await wait(300);
  await page.screenshot({ path: `${OUT}/desk-404-dialog.png` });
  shots.push(`${OUT}/desk-404-dialog.png`);

  await page.keyboard.press("Escape");
  await wait(300);
  const closedByEscape = !(await page.evaluate(
    () => document.querySelector("dialog")?.open ?? false,
  ));
  const sealRestored = await page.evaluate(() => document.querySelector("#seal") !== null);

  // --- the bell rings and nothing happens, on purpose ---
  const bellBox = await page.$eval("#bell", (el) => {
    const r = el.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  });
  await page.mouse.click(bellBox.x, bellBox.y);
  await wait(200);
  const bellState = await page.evaluate(() => ({
    ringing: document.querySelector("#bell-body")?.classList.contains("is-ringing") ?? false,
    hint: document.querySelector(".desk-hint")?.textContent?.replace(/\s+/g, " ").trim() ?? null,
  }));
  if (!bellState.ringing) problems.push("bell did not ring");
  if (!bellState.hint?.includes("Nobody comes")) problems.push("bell hint did not change");

  // --- filing desk ---
  await page.evaluate(() => {
    const btn = [...document.querySelectorAll("button")].find((b) =>
      b.textContent?.includes("Open the letter"),
    );
    btn?.click();
  });
  await page
    .waitForFunction(() => document.querySelector("dialog")?.open === true, { timeout: 3000 })
    .catch(() => problems.push("dialog did not reopen for the filing test"));
  await wait(300);

  const trayCount = await page.evaluate(
    () => document.querySelectorAll('input[name="tray"]').length,
  );
  await page.evaluate(() => {
    const radios = [...document.querySelectorAll('input[name="tray"]')];
    const guess = radios.find((r) => r.closest("label")?.textContent?.includes("clerk"));
    (guess ?? radios[1]).click();
  });
  await wait(450);
  const stampText = await page.evaluate(
    () => document.querySelector(".stamp")?.innerText.replace(/\s+/g, " ").trim() ?? null,
  );
  const filedHref = await page.evaluate(
    () =>
      [...document.querySelectorAll("a")]
        .find((a) => a.textContent?.includes("Take the letter"))
        ?.getAttribute("href") ?? null,
  );
  await page.screenshot({ path: `${OUT}/desk-404-filed.png` });
  shots.push(`${OUT}/desk-404-filed.png`);

  await page.evaluate(() => {
    document.querySelector('input[name="tray"]')?.focus();
  });
  await page.keyboard.press("ArrowDown");
  await wait(200);
  const keyboardChecked = await page.evaluate(
    () => document.querySelector('input[name="tray"]:checked')?.value ?? null,
  );

  await page.keyboard.press("Escape");
  await wait(300);

  // --- the plain button still opens it ---
  await page.evaluate(() => {
    const btn = [...document.querySelectorAll("button")].find((b) =>
      b.textContent?.includes("Open the letter"),
    );
    btn?.click();
  });
  const buttonOpened = await page
    .waitForFunction(() => document.querySelector("dialog")?.open === true, {
      timeout: 3000,
    })
    .then(() => true)
    .catch(() => false);
  if (!buttonOpened) problems.push("button did not open the letter");
  const resetAfterClose = await page.evaluate(
    () => !document.querySelector(".stamp") && !document.querySelector('input[name="tray"]:checked'),
  );
  await page.keyboard.press("Escape");
  await wait(250);

  // --- ledger remembers a second miss ---
  await page.goto(`${BASE}/nope`, { waitUntil: "networkidle2" });
  const ledgerLine = await page.evaluate(() => {
    const el = [...document.querySelectorAll("p")].find((p) =>
      p.textContent?.includes("This browser has been lost"),
    );
    return el?.textContent?.replace(/\s+/g, " ").trim() ?? null;
  });

  // --- keyboard focus reaches the letter and returns ---
  const focusFlow = await page.evaluate(() => {
    const btn = [...document.querySelectorAll("button")].find((b) =>
      b.textContent?.includes("Open the letter"),
    );
    btn?.focus();
    return document.activeElement?.textContent?.includes("Open the letter") ?? false;
  });

  // --- the hidden room: cord, ledger line, sound toggle ---
  await page.goto(`${BASE}/room-04`, { waitUntil: "networkidle2" });
  const room04Idle = await page.$eval("#room04-note", (el) => el.innerText.trim());
  await page.evaluate(() => {
    [...document.querySelectorAll("button")]
      .find((b) => b.textContent?.includes("Pull the cord"))
      ?.click();
  });
  await wait(700);
  const room04After = await page.$eval("#room04-note", (el) =>
    el.innerText.replace(/\s+/g, " ").trim(),
  );
  const room04Lit = room04After.includes("the key is held by nobody");
  const room04Ledger = /lost \d+ time|without getting lost/.test(room04After);
  await page.screenshot({ path: `${OUT}/room04-lit.png` });
  shots.push(`${OUT}/room04-lit.png`);

  // --- sound is silent until asked, then remembered ---
  const soundDefault = await page.evaluate(() => {
    const b = [...document.querySelectorAll("button")].find((x) =>
      x.textContent?.trim().startsWith("Sound"),
    );
    return { label: b?.textContent?.trim() ?? null, pressed: b?.getAttribute("aria-pressed") ?? null };
  });
  await page.evaluate(() => {
    [...document.querySelectorAll("button")]
      .find((b) => b.textContent?.trim().startsWith("Sound"))
      ?.click();
  });
  await wait(300);
  const soundOn = await page.evaluate(() => {
    const b = [...document.querySelectorAll("button")].find((x) =>
      x.textContent?.trim().startsWith("Sound"),
    );
    return {
      stored: localStorage.getItem("bml.sound.v1"),
      pressed: b?.getAttribute("aria-pressed") ?? null,
    };
  });
  await page.evaluate(() => {
    [...document.querySelectorAll("button")]
      .find((b) => b.textContent?.trim().startsWith("Sound"))
      ?.click();
  });

  // --- three languages, kept across a reload ---
  await page.goto(`${BASE}/nope`, { waitUntil: "networkidle2" });
  const langEn = await page.$eval("h1", (el) => el.textContent.replace(/\s+/g, " ").trim());
  await page.evaluate(() => document.querySelector('button[lang="hi"]')?.click());
  await wait(250);
  const langHi = await page.evaluate(() => ({
    h1: document.querySelector("h1").textContent.replace(/\s+/g, " ").trim(),
    htmlLang: document.documentElement.lang,
    stored: localStorage.getItem("bml.lang.v1"),
  }));
  await page.evaluate(() => document.querySelector('button[lang="es"]')?.click());
  await wait(250);
  const langEs = await page.evaluate(() => ({
    h1: document.querySelector("h1").textContent.replace(/\s+/g, " ").trim(),
    rooms: document.querySelector("nav[aria-labelledby] h2")?.textContent?.trim() ?? null,
    stored: localStorage.getItem("bml.lang.v1"),
  }));
  await page.reload({ waitUntil: "networkidle2" });
  const langPersisted = await page.evaluate(() => ({
    h1: document.querySelector("h1").textContent.replace(/\s+/g, " ").trim(),
    htmlLang: document.documentElement.lang,
  }));
  await page.evaluate(() => document.querySelector('button[lang="en"]')?.click());
  await wait(200);

  // --- reduced motion: nothing animates, the letter still opens ---
  await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
  await page.goto(`${BASE}/room-04`, { waitUntil: "networkidle2" });
  await page.evaluate(() => {
    [...document.querySelectorAll("button")]
      .find((b) => b.textContent?.includes("Pull the cord"))
      ?.click();
  });
  await wait(300);
  const reducedMotion = await page.evaluate(() => {
    const el = document.querySelector(".room04-reveal");
    if (!el) return "missing";
    const s = getComputedStyle(el);
    return { name: s.animationName, duration: parseFloat(s.animationDuration) };
  });
  await page.goto(`${BASE}/nope`, { waitUntil: "networkidle2" });
  await page.evaluate(() => {
    [...document.querySelectorAll("button")]
      .find((b) => b.textContent?.includes("Open the letter"))
      ?.click();
  });
  const reducedDialog = await page
    .waitForFunction(() => document.querySelector("dialog")?.open === true, { timeout: 3000 })
    .then(() => true)
    .catch(() => false);
  await page.keyboard.press("Escape");
  await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "no-preference" }]);
  if (reducedMotion === "missing" || reducedMotion.duration > 0.002)
    problems.push(`reduced motion still animates: ${JSON.stringify(reducedMotion)}`);
  if (!reducedDialog) problems.push("letter did not open under reduced motion");

  // --- mobile 404 ---
  await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
  await page.goto(`${BASE}/nope`, { waitUntil: "networkidle2" });
  await page.screenshot({ path: `${OUT}/mob-404-full.png`, fullPage: true });
  shots.push(`${OUT}/mob-404-full.png`);
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  await page.setViewport({ width: 360, height: 780, isMobile: true, hasTouch: true });
  await page.goto(`${BASE}/nope`, { waitUntil: "networkidle2" });
  const overflow360 = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );

  // --- home ---
  await page.setViewport({ width: 1440, height: 980 });
  await page.goto(`${BASE}/`, { waitUntil: "networkidle2" });
  const iconResult = await page.evaluate(
    () =>
      new Promise((resolve) => {
        const img = new Image();
        img.onload = () => resolve(`loaded ${img.naturalWidth}x${img.naturalHeight}`);
        img.onerror = () => resolve("failed");
        img.src = "/icon.svg";
      }),
  );
  await page.screenshot({ path: `${OUT}/desk-home-full.png`, fullPage: true });
  shots.push(`${OUT}/desk-home-full.png`);

  // --- offline (true offline: dead proxy, caches primed in this profile) ---
  const swReady = await page.evaluate(async () => {
    if (!("serviceWorker" in navigator)) return false;
    await Promise.race([
      navigator.serviceWorker.ready,
      new Promise((resolve) => setTimeout(resolve, 5000)),
    ]);
    return true;
  });
  const swControlled = await page.evaluate(() => !!navigator.serviceWorker.controller);
  await browser.close();

  const offlineBrowser = await puppeteer.launch({
    executablePath: CHROME,
    headless: "new",
    userDataDir: PROFILE,
    args: ["--proxy-server=http://127.0.0.1:9", "--proxy-bypass-list=<-loopback>"],
  });
  const offlinePage = await offlineBrowser.newPage();
  await offlinePage.setViewport({ width: 1440, height: 980 });
  const offlineResponse = await offlinePage
    .goto(`${BASE}/quiet/offline/check`, { waitUntil: "domcontentloaded", timeout: 20000 })
    .catch(() => null);
  const offlineStatus = offlineResponse?.status() ?? "nav-error";
  await wait(4500);
  const offlineNotice = await offlinePage.evaluate(() =>
    document.body.innerText.includes("No network"),
  );
  const offlineStyled = await offlinePage.evaluate(() => {
    const h1 = document.querySelector("h1");
    return h1 ? getComputedStyle(h1).fontFamily.toLowerCase().includes("fraunces") : false;
  });
  await offlinePage.screenshot({ path: `${OUT}/offline-404.png` });
  shots.push(`${OUT}/offline-404.png`);
  await offlineBrowser.close();

  console.log(
    JSON.stringify(
      {
        title,
        h1,
        documentStatus,
        heatMid,
        lampOpened,
        closedByEscape,
        sealRestored,
        bellState,
        trayCount,
        stampText,
        filedHref,
        keyboardChecked,
        resetAfterClose,
        ledgerLine,
        buttonOpened,
        focusFlow,
        room04Idle: room04Idle.slice(0, 80),
        room04Lit,
        room04Ledger,
        soundDefault,
        soundOn,
        langEn,
        langHi,
        langEs,
        langPersisted,
        reducedMotion,
        reducedDialog,
        iconResult,
        swReady,
        swControlled,
        offlineStatus,
        offlineNotice,
        offlineStyled,
        mobileHorizontalOverflowPx: overflow,
        mobileHorizontalOverflowPx360: overflow360,
        consoleErrors,
        failedRequests,
        problems,
        shots,
      },
      null,
      2,
    ),
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});