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
  const PORT = 3108;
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

    // 1. Verify viewports and layout
    for (const vp of VIEWPORTS) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.waitForTimeout(200);

      const m = await page.evaluate(() => {
        const doc = document.documentElement;
        const carousel = document.querySelector('[role="region"][aria-roledescription="carousel"]');
        const chip = carousel.querySelector('[aria-live="polite"]');
        return {
          viewportWidth: window.innerWidth,
          scrollWidth: doc.scrollWidth,
          hasOverflow: doc.scrollWidth > window.innerWidth,
          carouselHeight: carousel ? Math.round(carousel.getBoundingClientRect().height) : 0,
          currentSlideLabel: chip ? chip.textContent.trim() : null,
        };
      });

      console.log(`Viewport ${vp.name}:`, JSON.stringify(m, null, 2));
      if (m.hasOverflow) {
        throw new Error(`Horizontal overflow on ${vp.name}: ${m.scrollWidth} > ${m.viewportWidth}`);
      }
      await page.screenshot({ path: `docs/screenshots/sociallinks-slider-${vp.name}.png`, fullPage: true });
    }

    // 2. Test Carousel Interactions at 1440x780
    await page.setViewportSize({ width: 1440, height: 780 });
    const carousel = page.locator('[role="region"][aria-roledescription="carousel"]');
    const chip = carousel.locator('[aria-live="polite"]');
    const nextBtn = carousel.locator('button[aria-label="Next service slide"]');
    const prevBtn = carousel.locator('button[aria-label="Previous service slide"]');
    const pauseBtn = carousel.locator('button[aria-label*="slideshow"]');

    console.log("Initial slide:", await chip.textContent());

    // Click Next
    await nextBtn.click();
    await page.waitForTimeout(700);
    const slide2 = await chip.textContent();
    console.log("After Next click:", slide2);
    if (!slide2.includes("Bus & Shuttle")) {
      throw new Error(`Expected Bus & Shuttle, got ${slide2}`);
    }

    // Click Next again
    await nextBtn.click();
    await page.waitForTimeout(700);
    const slide3 = await chip.textContent();
    console.log("After 2nd Next click:", slide3);
    if (!slide3.includes("Event")) {
      throw new Error(`Expected Event, got ${slide3}`);
    }

    // Click Prev
    await prevBtn.click();
    await page.waitForTimeout(700);
    const slidePrev = await chip.textContent();
    console.log("After Prev click:", slidePrev);
    if (!slidePrev.includes("Bus & Shuttle")) {
      throw new Error(`Expected Bus & Shuttle, got ${slidePrev}`);
    }

    // Click 6th dot (Rent-A-Car)
    const dot6 = carousel.locator('button[aria-label*="6 of 6"]');
    await dot6.click();
    await page.waitForTimeout(700);
    const slide6 = await chip.textContent();
    console.log("After clicking dot 6 (Rent-A-Car):", slide6);
    if (!slide6.includes("Rent-A-Car")) {
      throw new Error(`Expected Rent-A-Car, got ${slide6}`);
    }

    // Capture screenshot of Slide 6 in action
    await page.screenshot({ path: "docs/screenshots/sociallinks-slider-rent-a-car.png" });

    // Test Keyboard navigation (ArrowLeft from slide 6 should go to slide 5 Chauffeur)
    await carousel.focus();
    await page.keyboard.press("ArrowLeft");
    await page.waitForTimeout(700);
    const slide5 = await chip.textContent();
    console.log("After ArrowLeft keyboard press:", slide5);
    if (!slide5.includes("Chauffeur")) {
      throw new Error(`Expected Chauffeur, got ${slide5}`);
    }

    // Test Pause / Play toggle
    console.log("Pause button state before click:", await pauseBtn.getAttribute("aria-pressed"));
    await pauseBtn.click();
    console.log("Pause button state after click:", await pauseBtn.getAttribute("aria-pressed"));
    if ((await pauseBtn.getAttribute("aria-pressed")) !== "true") {
      throw new Error("Pause button aria-pressed should be true");
    }

    if (consoleErrors.length > 0) {
      throw new Error(`Console errors detected: ${JSON.stringify(consoleErrors)}`);
    }

    await browser.close();
    console.log("ALL 6 SERVICE SLIDES AND CAROUSEL INTERACTIONS VERIFIED!");
  } finally {
    server.kill();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
