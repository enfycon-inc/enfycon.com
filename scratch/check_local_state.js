const puppeteer = require("puppeteer-core");

async function checkLocalState() {
  const browser = await puppeteer.launch({
    executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    headless: "new",
    args: ["--no-sandbox", "--disable-setuid-sandbox"]
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto("http://localhost:3000", { waitUntil: "domcontentloaded" });
  await new Promise((r) => setTimeout(r, 2000));

  const localConfig = await page.evaluate(() => {
    const s = window.ScrollSmoother ? window.ScrollSmoother.get() : null;
    return {
      hasWrapper: !!document.querySelector("#smooth-wrapper"),
      hasContent: !!document.querySelector("#smooth-content"),
      wrapperCss: document.querySelector("#smooth-wrapper")?.style.cssText,
      contentCss: document.querySelector("#smooth-content")?.style.cssText,
      smoothVal: s ? s.smooth() : null,
      bodyStyle: {
        overflow: window.getComputedStyle(document.body).overflow,
        overflowX: window.getComputedStyle(document.body).overflowX,
        overflowY: window.getComputedStyle(document.body).overflowY,
      },
      htmlStyle: {
        overflow: window.getComputedStyle(document.documentElement).overflow,
        overflowX: window.getComputedStyle(document.documentElement).overflowX,
        overflowY: window.getComputedStyle(document.documentElement).overflowY,
        scrollBehavior: window.getComputedStyle(document.documentElement).scrollBehavior,
      }
    };
  });

  console.log("Local Config Matches Live:", JSON.stringify(localConfig, null, 2));

  await browser.close();
}

checkLocalState().catch(console.error);
