import puppeteer from "puppeteer-core";
import { mkdir } from "node:fs/promises";

const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const BASE = "http://localhost:3001";
const OUT = ".qa";
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

const shots = [];
const problems = [];

async function main() {
  await mkdir(OUT, { recursive: true });

  const browser = await puppeteer.launch({
    executablePath: CHROME,
    headless: "new",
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
  await page.keyboard.press("Escape");
  await wait(250);

  // --- keyboard focus reaches the letter and returns ---
  const focusFlow = await page.evaluate(() => {
    const btn = [...document.querySelectorAll("button")].find((b) =>
      b.textContent?.includes("Open the letter"),
    );
    btn?.focus();
    return document.activeElement?.textContent?.includes("Open the letter") ?? false;
  });

  // --- mobile 404 ---
  await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
  await page.goto(`${BASE}/nope`, { waitUntil: "networkidle2" });
  await page.screenshot({ path: `${OUT}/mob-404-full.png`, fullPage: true });
  shots.push(`${OUT}/mob-404-full.png`);
  const overflow = await page.evaluate(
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

  await browser.close();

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
        buttonOpened,
        focusFlow,
        iconResult,
        mobileHorizontalOverflowPx: overflow,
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