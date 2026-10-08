const puppeteer = require("puppeteer-core");

async function checkRealEnvironment() {
  const browser = await puppeteer.launch({
    executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    headless: false, // Run visible for a moment or test real default args
    args: []
  });

  const page = await browser.newPage();
  await page.goto("http://localhost:3000", { waitUntil: "domcontentloaded" });

  const env = await page.evaluate(() => {
    return {
      maxTouchPoints: navigator.maxTouchPoints,
      hasTouch: "ontouchstart" in window,
      userAgent: navigator.userAgent,
      screenWidth: window.innerWidth,
      smootherCreated: !!window.ScrollSmoother && !!window.ScrollSmoother.get(),
    };
  });

  console.log("Real Environment Check:", env);
  await browser.close();
}

checkRealEnvironment().catch(console.error);
