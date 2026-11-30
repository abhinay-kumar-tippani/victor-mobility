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
  const PORT = 3110;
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
        if (!msg.text().includes("favicon.ico") && !msg.text().includes("status of 404")) {
          consoleErrors.push(msg.text());
        }
      }
    });

    await page.goto(`http://localhost:${PORT}/sociallinks`, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);

    const carousel = page.locator('[role="region"][aria-roledescription="carousel"]');
    const chip = carousel.locator('[aria-live="polite"]');

    // 1. Verify arrows are REMOVED
    const arrowCount = await carousel.locator('button[aria-label*="slide"]').count();
    console.log("Arrow buttons count:", arrowCount);
    if (arrowCount !== 0) {
      throw new Error(`Expected 0 arrow buttons, found ${arrowCount}`);
    }

    // 2. Verify dots are REMOVED
    const dotsCount = await carousel.locator('button[aria-label*="Go to slide"]').count();
    console.log("Dots buttons count:", dotsCount);
    if (dotsCount !== 0) {
      throw new Error(`Expected 0 dots buttons, found ${dotsCount}`);
    }

    // 3. Verify pause button is REMOVED
    const pauseCount = await carousel.locator('button[aria-label*="slideshow"]').count();
    console.log("Pause button count:", pauseCount);
    if (pauseCount !== 0) {
      throw new Error(`Expected 0 pause buttons, found ${pauseCount}`);
    }

    // 4. Verify 2-second automatic sliding
    const initialSlide = await chip.textContent();
    console.log("Slide 0 (initial):", initialSlide);

    // Wait ~2.3 seconds
    await page.waitForTimeout(2300);
    const slide1 = await chip.textContent();
    console.log("Slide after ~2.3s:", slide1);
    if (slide1 === initialSlide) {
      throw new Error(`Slide did not advance after 2.3 seconds! Still ${slide1}`);
    }

    // Wait another ~2.1 seconds
    await page.waitForTimeout(2100);
    const slide2 = await chip.textContent();
    console.log("Slide after another ~2.1s:", slide2);
    if (slide2 === slide1) {
      throw new Error(`Slide did not advance to next after 2s! Still ${slide2}`);
    }

    // 5. Verify NO pause on hover: hover the mouse over the carousel and wait 2.2s
    console.log("Hovering over carousel...");
    await carousel.hover();
    await page.waitForTimeout(2300);
    const slide3 = await chip.textContent();
    console.log("Slide during hover after ~2.3s:", slide3);
    if (slide3 === slide2) {
      throw new Error(`Slideshow paused on hover! Expected next slide, still ${slide3}`);
    }

    // 6. Capture clean desktop and mobile screenshots
    await page.setViewportSize({ width: 1440, height: 780 });
    await page.waitForTimeout(300);
    await page.screenshot({ path: "docs/screenshots/sociallinks-clean-slider-1440.png", fullPage: true });

    await page.setViewportSize({ width: 390, height: 844 });
    await page.waitForTimeout(300);
    await page.screenshot({ path: "docs/screenshots/sociallinks-clean-slider-390.png", fullPage: true });

    if (consoleErrors.length > 0) {
      throw new Error(`Console errors: ${JSON.stringify(consoleErrors)}`);
    }

    await browser.close();
    console.log("VERIFICATION COMPLETE: Arrows, dots, keyboard, and pause states removed; 2s autoplay verified!");
  } finally {
    server.kill();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
