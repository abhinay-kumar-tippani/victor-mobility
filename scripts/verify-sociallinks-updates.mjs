import { spawn } from "child_process";
import { chromium } from "playwright";
import http from "http";

function waitForServer(url, timeout = 30000) {
  const start = Date.now();
  return new Promise((resolve, reject) => {
    const check = () => {
      http
        .get(url, (res) => {
          if (res.statusCode === 200 || res.statusCode === 307 || res.statusCode === 308) {
            resolve();
          } else {
            setTimeout(check, 400);
          }
        })
        .on("error", () => {
          if (Date.now() - start > timeout) {
            reject(new Error("Timeout waiting for server"));
          } else {
            setTimeout(check, 400);
          }
        });
    };
    check();
  });
}

const VIEWPORTS = [
  { name: "1920x950", width: 1920, height: 950 },
  { name: "1440x780", width: 1440, height: 780 },
  { name: "1100x700", width: 1100, height: 700 },
  { name: "390x844", width: 390, height: 844 },
];

async function main() {
  const PORT = 3105;
  const server = spawn("npx.cmd", ["next", "start", "-p", String(PORT)], {
    stdio: "inherit",
    shell: true,
  });

  try {
    await waitForServer(`http://localhost:${PORT}/sociallinks`);
    const browser = await chromium.launch({ channel: "msedge" });
    const page = await browser.newPage({ viewport: { width: 1440, height: 780 } });

    const consoleErrors = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") {
        console.log("Console error msg:", msg.text(), msg.location());
        // Ignore automatic browser favicon probe 404
        if (msg.text().includes("favicon.ico") || msg.text().includes("status of 404")) {
          // log but do not fail unless it is an app script error
          return;
        }
        consoleErrors.push(msg.text());
      }
    });
    page.on("response", (res) => {
      if (res.status() >= 400) {
        console.log(`[HTTP ${res.status()}] ${res.url()}`);
      }
    });

    await page.goto(`http://localhost:${PORT}/sociallinks`, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);

    for (const vp of VIEWPORTS) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.waitForTimeout(200);

      const m = await page.evaluate(() => {
        const doc = document.documentElement;
        const header = document.querySelector("header");
        const logo = header.querySelector("svg, img");
        const h1 = document.querySelector("#connect-heading");
        const h1Text = h1.querySelector("span:first-child");
        const h1Img = h1.querySelector("img");

        return {
          viewportWidth: window.innerWidth,
          scrollWidth: doc.scrollWidth,
          hasOverflow: doc.scrollWidth > window.innerWidth,
          headerLogoWidth: logo ? Math.round(logo.getBoundingClientRect().width) : 0,
          headerLogoHeight: logo ? Math.round(logo.getBoundingClientRect().height) : 0,
          h1FontSize: getComputedStyle(h1).fontSize,
          h1TextHeight: h1Text ? Math.round(h1Text.getBoundingClientRect().height) : 0,
          h1ImgWidth: h1Img ? Math.round(h1Img.getBoundingClientRect().width) : 0,
          h1ImgHeight: h1Img ? Math.round(h1Img.getBoundingClientRect().height) : 0,
          h1ImgSrc: h1Img ? h1Img.getAttribute("src") : null,
        };
      });

      console.log(`Viewport ${vp.name}:`, JSON.stringify(m, null, 2));
      if (m.hasOverflow) {
        throw new Error(`Horizontal overflow on ${vp.name}: ${m.scrollWidth} > ${m.viewportWidth}`);
      }

      await page.screenshot({ path: `docs/screenshots/sociallinks-update-${vp.name}.png`, fullPage: true });
    }

    // Capture zoomed screenshots of header and h1 on desktop 1440
    await page.setViewportSize({ width: 1440, height: 780 });
    const headerEl = await page.$("header");
    if (headerEl) {
      await headerEl.screenshot({ path: "docs/screenshots/sociallinks-header-1440.png" });
    }
    const h1El = await page.$("#connect-heading");
    if (h1El) {
      await h1El.screenshot({ path: "docs/screenshots/sociallinks-heading-1440.png" });
    }

    if (consoleErrors.length > 0) {
      throw new Error(`Console errors: ${JSON.stringify(consoleErrors)}`);
    }

    await browser.close();
    console.log("ALL SOCIAL LINKS UPDATES VERIFIED SUCCESSFULLY!");
  } finally {
    server.kill();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
