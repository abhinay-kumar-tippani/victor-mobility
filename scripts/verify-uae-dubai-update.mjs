import { chromium } from "playwright";
import fs from "fs";
import path from "path";

const PORT = process.env.PORT || "3011";
const BASE = `http://localhost:${PORT}`;
const outDir = path.resolve("docs/screenshots");
fs.mkdirSync(outDir, { recursive: true });

async function run() {
  const browser = await chromium.launch({ channel: "chrome" });
  const errors = [];

  try {
    // 1. Root selector links to both live country pages
    console.log("\n=== 1. Checking / country selector ===");
    const rootPage = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await rootPage.goto(`${BASE}/`, { waitUntil: "networkidle" });
    const uaeLink = rootPage.getByRole("link", { name: "Explore UAE" });
    if (await uaeLink.getAttribute("href") !== "/uae") throw new Error("Expected UAE to link to /uae");
    if (await rootPage.getByRole("link", { name: "Explore India" }).getAttribute("href") !== "/india") {
      throw new Error("India country selector link regressed!");
    }
    if (await rootPage.locator('a[href="/coming-soon/uae"]').count()) throw new Error("Coming-soon UAE link remains");
    await uaeLink.click();
    await rootPage.waitForURL(`${BASE}/uae`);
    await rootPage.close();

    // 2. UAE Home Desktop (1440x900)
    console.log("\n=== 2. Checking /uae desktop (1440x900) ===");
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    page.on("pageerror", (err) => errors.push(`PAGEERROR /uae: ${err.message}`));
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(`CONSOLE /uae: ${msg.text()}`);
    });
    await page.goto(`${BASE}/uae`, { waitUntil: "networkidle" });

    // Clients section check
    const clientsSec = page.locator("#clients");
    await clientsSec.scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    const clientText = await clientsSec.innerText();
    for (const brand of ["YAY", "Careem", "Yango", "Uber", "Bolt", "Courtyard by Marriott", "KOI", "UW Luxury · Travel · Tourism"]) {
      if (!clientText.includes(brand)) throw new Error(`Missing Dubai client "${brand}" in #clients`);
    }
    if (clientText.includes("Amazon") || clientText.includes("Infosys")) {
      throw new Error("India clients leaked into /uae #clients section!");
    }
    // Verify all client logo images loaded (off-screen lazy marquee clones may still have complete=false)
    const clientImgStatus = await clientsSec.locator("img").evaluateAll((imgs) =>
      imgs.map((img) => ({ src: img.getAttribute("src"), complete: img.complete, naturalWidth: img.naturalWidth }))
    );
    const brokenClientImgs = clientImgStatus.filter((i) => i.naturalWidth === 0);
    const uniqueSrcs = [...new Set(clientImgStatus.map((i) => i.src))];
    console.log(`Client imgs total=${clientImgStatus.length}, unique=${uniqueSrcs.length}, zeroWidth=${brokenClientImgs.length}`);
    if (uniqueSrcs.length !== 8 || brokenClientImgs.length > 0) {
      throw new Error(`Broken/missing client logo images: ${JSON.stringify(brokenClientImgs)}`);
    }
    await clientsSec.screenshot({ path: path.join(outDir, "uae-dubai-clients-desktop.png") });
    console.log("Saved uae-dubai-clients-desktop.png");

    // Team section check (#about)
    const teamSec = page.locator("#about");
    await teamSec.scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);
    const teamText = await teamSec.innerText();
    for (const member of ["Ali Bin Abdul Rahim Bosi", "Yakub Jani Mohammed", "Seema Begum", "Abdul Basit"]) {
      if (!teamText.includes(member)) throw new Error(`Missing Dubai employee "${member}" in #about`);
    }
    for (const indiaName of ["Mujeeb", "Syed Kamran", "Nareinder", "Muhammad Asif"]) {
      if (teamText.includes(indiaName)) throw new Error(`India employee "${indiaName}" leaked into /uae #about!`);
    }
    const teamCards = await teamSec.locator("article").count();
    console.log("UAE #about employee cards:", teamCards);
    if (teamCards !== 4) throw new Error(`Expected 4 Dubai employee cards, got ${teamCards}`);
    if (teamText.toLowerCase().includes("photo soon")) throw new Error("Placeholder still visible in #about team!");
    const teamImgs = await teamSec.locator("img").evaluateAll((imgs) =>
      imgs.map((img) => ({ src: img.getAttribute("src"), complete: img.complete, naturalWidth: img.naturalWidth }))
    );
    const uniqueTeamSrcs = [...new Set(teamImgs.map((i) => i.src))];
    const brokenTeamImgs = teamImgs.filter((i) => i.naturalWidth === 0);
    console.log(`Team imgs total=${teamImgs.length}, unique=${uniqueTeamSrcs.length}, zeroWidth=${brokenTeamImgs.length}`);
    if (uniqueTeamSrcs.length !== 4 || brokenTeamImgs.length > 0) {
      throw new Error(`Broken/missing team portraits: ${JSON.stringify(brokenTeamImgs)}`);
    }
    await teamSec.screenshot({ path: path.join(outDir, "uae-dubai-team-desktop.png") });
    console.log("Saved uae-dubai-team-desktop.png");

    // Network / Address check (#network)
    const netSec = page.locator("#network");
    await netSec.scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);
    const netText = await netSec.innerText();
    if (!netText.includes("RKM Building") || !netText.includes("Hor Al Anz East")) {
      throw new Error("Updated Deira RKM Building address missing in #network");
    }
    if (netText.includes("Al Garhoud")) throw new Error("Stale Al Garhoud address found in #network!");
    if (!netText.includes("+971 52 741 9913")) throw new Error("Missing +971 52 741 9913 in #network");
    await netSec.screenshot({ path: path.join(outDir, "uae-dubai-network-desktop.png") });
    console.log("Saved uae-dubai-network-desktop.png");

    // 24/7 section check (#contact)
    const contactSec = page.locator("#contact");
    await contactSec.scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);
    const contactText = await contactSec.innerText();
    if (!contactText.includes("Yakub Jani Mohammed") || !contactText.includes("+971 52 741 9913")) {
      throw new Error("Missing Yakub Jani Mohammed / +971 52 741 9913 in #contact 24/7 desk");
    }
    if (contactText.includes("Ahmed Al Rashid") || contactText.includes("Khalid Mansoor")) {
      throw new Error("Fake placeholder contacts still present in #contact!");
    }
    await contactSec.screenshot({ path: path.join(outDir, "uae-dubai-247-desktop.png") });
    console.log("Saved uae-dubai-247-desktop.png");

    // Footer check
    const footerText = await page.locator("footer").innerText();
    if (!footerText.includes("+971 52 741 9913") || !footerText.includes("info@victorluxurylimousine.com")) {
      throw new Error("Footer missing updated Dubai contact/email");
    }
    await page.close();

    // 3. UAE Home Mobile (390x844)
    console.log("\n=== 3. Checking /uae mobile (390x844) ===");
    const mPage = await browser.newPage({ viewport: { width: 390, height: 844 } });
    await mPage.goto(`${BASE}/uae`, { waitUntil: "networkidle" });
    const overflow = await mPage.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
    console.log("Mobile horizontal overflow:", overflow);
    if (overflow) throw new Error("/uae mobile has horizontal overflow!");
    await mPage.locator("#clients").scrollIntoViewIfNeeded();
    await mPage.waitForTimeout(300);
    await mPage.screenshot({ path: path.join(outDir, "uae-dubai-clients-mobile-390.png") });
    await mPage.locator("#about").scrollIntoViewIfNeeded();
    await mPage.waitForTimeout(300);
    await mPage.screenshot({ path: path.join(outDir, "uae-dubai-team-mobile-390.png") });
    await mPage.locator("#contact").scrollIntoViewIfNeeded();
    await mPage.waitForTimeout(300);
    await mPage.screenshot({ path: path.join(outDir, "uae-dubai-247-mobile-390.png") });
    console.log("Saved mobile screenshots");
    await mPage.close();

    // 4. UAE Fleet check (/uae/fleet)
    console.log("\n=== 4. Checking /uae/fleet ===");
    const fleetPage = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await fleetPage.goto(`${BASE}/uae/fleet`, { waitUntil: "networkidle" });
    const exeedCard = fleetPage.locator("#fleet article", { hasText: "EXEED VX" });
    const exeedText = await exeedCard.innerText();
    console.log("EXEED VX card text snippet:", exeedText.replace(/\s+/g, " ").slice(0, 140));
    if (!exeedText.includes("Hybrid")) throw new Error("EXEED VX should show Hybrid fuel badge!");
    if (exeedText.includes("Petrol")) throw new Error("EXEED VX should NOT show Petrol anymore!");
    await fleetPage.locator("#fleet").screenshot({ path: path.join(outDir, "uae-dubai-fleet-desktop.png") });
    await fleetPage.close();

    // 5. UAE About check (/uae/about)
    console.log("\n=== 5. Checking /uae/about ===");
    const aboutPage = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await aboutPage.goto(`${BASE}/uae/about`, { waitUntil: "networkidle" });
    const assistText = await aboutPage.locator('[data-testid="immediate-assistance-card"]').innerText();
    if (!assistText.includes("Yakub Jani Mohammed") || !assistText.includes("+971 52 741 9913")) {
      throw new Error("Immediate Assistance card on /uae/about does not show Yakub / +971 52 741 9913");
    }
    if (assistText.includes("Muhammad Asif")) throw new Error("India contact Muhammad Asif leaked onto /uae/about!");
    const aboutAllText = await aboutPage.locator("main").innerText();
    if (aboutAllText.includes("Al Garhoud")) throw new Error("Stale Al Garhoud found on /uae/about!");
    await aboutPage.locator("#immediate-assistance").screenshot({ path: path.join(outDir, "uae-dubai-about-assist-desktop.png") });
    await aboutPage.locator("#commercial-leadership").scrollIntoViewIfNeeded();
    await aboutPage.waitForTimeout(300);
    await aboutPage.locator("#commercial-leadership").screenshot({ path: path.join(outDir, "uae-dubai-about-carousel-desktop.png") });
    await aboutPage.close();

    // 6. UAE Contact check (/uae/contact)
    console.log("\n=== 6. Checking /uae/contact ===");
    const cPage = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await cPage.goto(`${BASE}/uae/contact`, { waitUntil: "networkidle" });
    const cText = await cPage.locator("main").innerText();
    if (!cText.includes("RKM Building") || !cText.includes("+971 52 741 9913") || !cText.includes("Yakub Jani Mohammed")) {
      throw new Error("/uae/contact missing updated address or contact details");
    }
    const mapsLinks = await cPage.locator('a[href*="google.com/maps"]').count();
    console.log("Google Maps links on /uae/contact:", mapsLinks);
    if (mapsLinks < 1) throw new Error("Missing Google Maps links on /uae/contact");
    await cPage.screenshot({ path: path.join(outDir, "uae-dubai-contact-desktop.png"), fullPage: true });
    await cPage.close();

    // 7. India regression sanity check
    console.log("\n=== 7. Sanity-checking /india ===");
    const inPage = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await inPage.goto(`${BASE}/india`, { waitUntil: "networkidle" });
    const inClients = await inPage.locator("#clients").innerText();
    const inTeam = await inPage.locator("#about").innerText();
    if (!inClients.includes("Amazon") || !inClients.includes("Infosys")) {
      throw new Error("India #clients regressed!");
    }
    if (!inTeam.includes("Syed Kamran Abbas Razvi") || !inTeam.includes("Muhammad Asif")) {
      throw new Error("India #about team regressed!");
    }
    if (inTeam.includes("Yakub Jani Mohammed") || inClients.includes("Careem")) {
      throw new Error("UAE data leaked into /india!");
    }
    await inPage.close();

    console.log("\nConsole/Page errors:", errors.length);
    if (errors.length > 0) console.log(errors);
    console.log("\nALL UAE DUBAI UPDATE CHECKS PASSED!");
  } finally {
    await browser.close();
  }
}

run().catch((err) => {
  console.error("VERIFICATION FAILED:", err);
  process.exit(1);
});
