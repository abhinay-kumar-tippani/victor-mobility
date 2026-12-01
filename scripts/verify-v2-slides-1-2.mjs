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

async function main() {
  const PORT = 3112;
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
      if (msg.type() === "error" && !msg.text().includes("favicon.ico") && !msg.text().includes("status of 404")) {
        consoleErrors.push(msg.text());
      }
    });

    await page.goto(`http://localhost:${PORT}/sociallinks`, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);

    // Slide 1 Desktop
    const carousel = page.locator('[role="region"][aria-roledescription="carousel"]');
    await carousel.screenshot({ path: "docs/screenshots/v2-slide1-desktop.png" });

    // Wait 2.1s for Slide 2 Desktop
    await page.waitForTimeout(2150);
    await carousel.screenshot({ path: "docs/screenshots/v2-slide2-desktop.png" });

    // Mobile 390x844
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`http://localhost:${PORT}/sociallinks`, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    await carousel.screenshot({ path: "docs/screenshots/v2-slide1-mobile.png" });
    await page.waitForTimeout(2150);
    await carousel.screenshot({ path: "docs/screenshots/v2-slide2-mobile.png" });

    if (consoleErrors.length > 0) {
      throw new Error(`Console errors: ${JSON.stringify(consoleErrors)}`);
    }
    await browser.close();
    console.log("Captured v2 Slide 1 & Slide 2 screenshots.");
  } finally {
    server.kill();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
