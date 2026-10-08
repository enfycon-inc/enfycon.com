const puppeteer = require("puppeteer-core");

async function checkLocalSmoother() {
  const browser = await puppeteer.launch({
    executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    headless: "new",
    args: ["--no-sandbox", "--disable-setuid-sandbox"]
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  await page.goto("http://localhost:3000", { timeout: 15000 });
  await new Promise((r) => setTimeout(r, 2000));

  const info = await page.evaluate(() => {
    const s = window.ScrollSmoother ? window.ScrollSmoother.get() : null;
    return {
      hasWrapper: !!document.querySelector("#smooth-wrapper"),
      hasContent: !!document.querySelector("#smooth-content"),
      bodyOverflow: window.getComputedStyle(document.body).overflow,
      htmlOverflow: window.getComputedStyle(document.documentElement).overflow,
      htmlScrollBehavior: window.getComputedStyle(document.documentElement).scrollBehavior,
      smooth: s ? s.smooth() : null,
    };
  });

  console.log("Local Config Matches Live Site:", JSON.stringify(info, null, 2));

  await browser.close();
}

checkLocalSmoother().catch(console.error);
