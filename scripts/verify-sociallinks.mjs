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
  { name: "1366x650", width: 1366, height: 650 },
  { name: "390x750", width: 390, height: 750 },
];

async function main() {
  const PORT = 3102;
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
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });

    await page.goto(`http://localhost:${PORT}/sociallinks`, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);

    for (const vp of VIEWPORTS) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.waitForTimeout(120);

      const m = await page.evaluate(() => {
        const doc = document.documentElement;
        const hero = document.querySelector("main#main-content > div");
        const wa = document.querySelector('a[href^="https://wa.me/"]');
        const cards = Array.from(document.querySelectorAll('section[aria-label="Official Channels"] a'));
        return {
          width: window.innerWidth,
          scrollWidth: doc.scrollWidth,
          scrollHeight: doc.scrollHeight,
          heroHeight: Math.round(hero.getBoundingClientRect().height),
          heroRadius: getComputedStyle(hero).borderRadius,
          waHeight: Math.round(wa.getBoundingClientRect().height),
          waPadding: getComputedStyle(wa).paddingTop,
          card0Height: Math.round(cards[0].getBoundingClientRect().height),
          card0Width: Math.round(cards[0].getBoundingClientRect().width),
          h1Size: getComputedStyle(document.querySelector("h1")).fontSize,
        };
      });
      console.log(`Viewport ${vp.name}:`, JSON.stringify(m));
      if (m.scrollWidth > m.width) {
        throw new Error(`Horizontal overflow on ${vp.name}: ${m.scrollWidth} > ${m.width}`);
      }
      await page.screenshot({ path: `docs/screenshots/sociallinks-step1-${vp.name}.png`, fullPage: true });
    }

    if (consoleErrors.length > 0) {
      throw new Error(`Console errors: ${JSON.stringify(consoleErrors)}`);
    }
    await browser.close();
    console.log("STEP 1 ROLLBACK VERIFICATION PASSED!");
  } finally {
    server.kill();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
