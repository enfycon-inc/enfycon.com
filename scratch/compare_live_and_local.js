const puppeteer = require("puppeteer-core");

async function compareLiveAndLocal() {
  const browser = await puppeteer.launch({
    executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    headless: "new",
    args: ["--no-sandbox", "--disable-setuid-sandbox"]
  });

  const pageLive = await browser.newPage();
  await pageLive.setViewport({ width: 1440, height: 900 });
  await pageLive.goto("https://www.enfycon.com", { waitUntil: "networkidle2", timeout: 30000 });

  const liveConfig = await pageLive.evaluate(() => {
    const s = window.ScrollSmoother ? window.ScrollSmoother.get() : null;
    return {
      smooth: s ? s.smooth() : null,
      wrapperCss: document.querySelector("#smooth-wrapper")?.style.cssText,
      contentCss: document.querySelector("#smooth-content")?.style.cssText,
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

  console.log("Live enfycon.com config:", liveConfig);

  const pageLocal = await browser.newPage();
  await pageLocal.setViewport({ width: 1440, height: 900 });
  await pageLocal.goto("http://localhost:3000", { waitUntil: "networkidle2" });

  const localConfig = await pageLocal.evaluate(() => {
    const s = window.ScrollSmoother ? window.ScrollSmoother.get() : null;
    return {
      smooth: s ? s.smooth() : null,
      wrapperCss: document.querySelector("#smooth-wrapper")?.style.cssText,
      contentCss: document.querySelector("#smooth-content")?.style.cssText,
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

  console.log("Local config:", localConfig);

  await browser.close();
}

compareLiveAndLocal().catch(console.error);
