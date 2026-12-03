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
  const PORT = 3115;
  const server = spawn("npx.cmd", ["next", "start", "-p", String(PORT)], {
    stdio: "inherit",
    shell: true,
  });

  try {
    await waitForServer(`http://localhost:${PORT}/sociallinks`);
    const browser = await chromium.launch({ channel: "msedge" });
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

    const consoleErrors = [];
    page.on("console", (msg) => {
      if (msg.type() === "error" && !msg.text().includes("favicon.ico") && !msg.text().includes("status of 404")) {
        consoleErrors.push(msg.text());
      }
    });

    // 1. Verify /sociallinks
    await page.goto(`http://localhost:${PORT}/sociallinks`, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);

    const teamCard = page.locator('a[href="/team"]');
    await teamCard.waitFor({ state: "visible" });
    const teamCardImgs = await teamCard.locator("img").count();
    console.log("/sociallinks Meet Our Team avatar photos count:", teamCardImgs);
    if (teamCardImgs !== 4) {
      throw new Error(`Expected 4 overlapping employee photos, got ${teamCardImgs}`);
    }

    await page.screenshot({ path: "docs/screenshots/team-task1-sociallinks-desktop.png", fullPage: true });
    await teamCard.screenshot({ path: "docs/screenshots/team-task1-card-closeup.png" });

    // Mobile /sociallinks
    await page.setViewportSize({ width: 390, height: 844 });
    await page.waitForTimeout(150);
    const mobileOverflowSocial = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    if (mobileOverflowSocial) throw new Error("Horizontal overflow on /sociallinks mobile");
    await page.screenshot({ path: "docs/screenshots/team-task1-sociallinks-mobile.png", fullPage: true });

    // 2. Click Meet Our Team card -> navigates to /team
    await page.setViewportSize({ width: 1440, height: 900 });
    await teamCard.click();
    await page.waitForURL(`**/team`);
    await page.waitForLoadState("networkidle");
    await page.evaluate(() => document.fonts.ready);

    // Check Featured Founder Card
    const founderLink = page.locator('section[aria-labelledby="featured-leadership-heading"] a[href="/team/jahangir"]');
    await founderLink.waitFor({ state: "visible" });

    // Verify Jahangir is NOT repeated in regular grid
    const regularGrid = page.locator('section[aria-labelledby="team-members-heading"]');
    const regularCount = await regularGrid.locator('a[href^="/team/"]').count();
    const regularHasJahangir = await regularGrid.locator('a[href="/team/jahangir"]').count();
    console.log("/team regular members count:", regularCount, "jahangir in grid:", regularHasJahangir);
    if (regularCount !== 5 || regularHasJahangir !== 0) {
      throw new Error(`Expected 5 regular members without jahangir, got ${regularCount} (jahangir=${regularHasJahangir})`);
    }

    await page.screenshot({ path: "docs/screenshots/team-task2-directory-desktop.png", fullPage: true });

    // Verify search filter
    const searchInput = page.locator("#team-member-search");
    await searchInput.fill("Asif");
    await page.waitForTimeout(100);
    const asifResults = await regularGrid.locator('a[href^="/team/"]').count();
    console.log("Search 'Asif' matches:", asifResults);
    if (asifResults !== 1) throw new Error(`Expected 1 match for 'Asif', got ${asifResults}`);
    await searchInput.fill("");
    await page.waitForTimeout(100);

    // Tablet 768x1024
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.waitForTimeout(150);
    const tabletOverflowTeam = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    if (tabletOverflowTeam) throw new Error("Horizontal overflow on /team tablet");
    await page.screenshot({ path: "docs/screenshots/team-task2-directory-tablet.png", fullPage: true });

    // Mobile 390x844
    await page.setViewportSize({ width: 390, height: 844 });
    await page.waitForTimeout(150);
    const mobileOverflowTeam = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    if (mobileOverflowTeam) throw new Error("Horizontal overflow on /team mobile");
    await page.screenshot({ path: "docs/screenshots/team-task2-directory-mobile.png", fullPage: true });

    // 3. Click an employee card -> navigates to /team/muhammad-asif -> verify "View All Team Profiles" link
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.locator('a[href="/team/muhammad-asif"]').first().click();
    await page.waitForURL(`**/team/muhammad-asif`);
    await page.waitForLoadState("networkidle");
    await page.evaluate(() => document.fonts.ready);

    const viewAllDesktop = page.locator('a[href="/team"]:visible');
    await viewAllDesktop.waitFor({ state: "visible" });
    await page.screenshot({ path: "docs/screenshots/team-task3-profile-desktop.png", fullPage: true });

    // Mobile profile check
    await page.setViewportSize({ width: 390, height: 844 });
    await page.waitForTimeout(150);
    const viewAllMobile = page.locator('a[href="/team"]:visible');
    await viewAllMobile.waitFor({ state: "visible" });
    const mobileOverflowProfile = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    if (mobileOverflowProfile) throw new Error("Horizontal overflow on /team/muhammad-asif mobile");
    await page.screenshot({ path: "docs/screenshots/team-task3-profile-mobile.png", fullPage: true });

    // Click View All Team Profiles -> navigates back to /team
    await viewAllMobile.click();
    await page.waitForURL(`**/team`);

    // Check /team/jahangir and /team/admin remain functional
    const adminRes = await page.goto(`http://localhost:${PORT}/team/admin`);
    if (adminRes.status() !== 200) throw new Error(`/team/admin returned ${adminRes.status()}`);

    const jahangirRes = await page.goto(`http://localhost:${PORT}/team/jahangir`);
    if (jahangirRes.status() !== 200) throw new Error(`/team/jahangir returned ${jahangirRes.status()}`);

    if (consoleErrors.length > 0) {
      throw new Error(`Console errors: ${JSON.stringify(consoleErrors)}`);
    }

    await browser.close();
    console.log("ALL TASKS 1, 2, AND 3 VERIFIED CLEANLY!");
  } finally {
    server.kill();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
