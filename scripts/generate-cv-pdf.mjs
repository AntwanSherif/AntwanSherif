// Build-time export of /cv → public/cv.pdf, rendered by real Chrome so the file
// matches the page's print design exactly. The public page links to this file
// for a true (trackable) download, distinct from a browser Cmd-P.
//
// Usage: start the app (`pnpm dev`, or `pnpm build && pnpm start`), then:
//   pnpm cv:pdf                       # reads the live port from .dev/port
//   CV_URL=http://localhost:3000/cv pnpm cv:pdf
//   CHROME_PATH="/path/to/chrome" pnpm cv:pdf
import { readFileSync } from "node:fs";
import { join } from "node:path";
import puppeteer from "puppeteer-core";

const CHROME =
  process.env.CHROME_PATH ||
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

const A4_AT_96DPI = { width: 794, height: 1123 };
const MAX_DRIFT_PX = 2; // covers sub-pixel rounding and the sidebar's border

function devPort() {
  if (process.env.CV_PORT) return process.env.CV_PORT;
  try {
    return readFileSync(join(process.cwd(), ".dev", "port"), "utf8").trim();
  } catch {
    return "3130";
  }
}

const base = process.env.CV_URL || `http://localhost:${devPort()}/cv`;
// surface=pdf stamps utm_medium=pdf on the EncoreShot link inside the file, so a click
// from the downloaded résumé is attributable apart from the live /cv page (utm_medium=web).
const url = `${base}${base.includes("?") ? "&" : "?"}surface=pdf`;
const out = join(process.cwd(), "public", "cv.pdf");

const browser = await puppeteer.launch({ executablePath: CHROME, headless: true });
try {
  const page = await browser.newPage();
  await page.goto(url, { waitUntil: "networkidle0", timeout: 60000 });
  await page.waitForSelector(".cv-sheet");
  // Guard: the print canvas paints the sidebar tint from --cv-split on <html>;
  // the sidebar's real left edge must sit on that line, or the PDF shows a step.
  await page.emulateMediaType("print");
  await page.setViewport(A4_AT_96DPI);
  const edge = await page.evaluate(() => {
    const split = parseFloat(
      getComputedStyle(document.documentElement).getPropertyValue("--cv-split"),
    );
    const aside = document.querySelector(".cv-aside").getBoundingClientRect().left;
    return { aside, painted: split * document.documentElement.clientWidth };
  });
  if (!(Math.abs(edge.aside - edge.painted) <= MAX_DRIFT_PX)) {
    throw new Error(
      `print column fill drifted: sidebar starts at ${edge.aside}px, tint at ${edge.painted}px`,
    );
  }
  // Print CSS forces full opacity, so the entry animation can't affect the file.
  await page.pdf({
    path: out,
    format: "A4",
    printBackground: true,
    preferCSSPageSize: true,
  });
  console.log(`✓ wrote ${out}\n  from ${url}`);
} finally {
  await browser.close();
}
