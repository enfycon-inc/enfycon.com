const puppeteer = require("puppeteer-core");

async function checkLiveEnfycon() {
  const browser = await puppeteer.launch({
    executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    headless: "new",
    args: ["--no-sandbox", "--disable-setuid-sandbox"]
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  console.log("Navigating to https://www.enfycon.com ...");
  await page.goto("https://www.enfycon.com", { waitUntil: "networkidle2", timeout: 30000 }).catch(err => console.log("Navigation warning:", err.message));

  const liveState = await page.evaluate(() => {
    const smoother = window.ScrollSmoother ? window.ScrollSmoother.get() : null;
    const wrapper = document.querySelector("#smooth-wrapper");
    const content = document.querySelector("#smooth-content");
    const htmlStyle = window.getComputedStyle(document.documentElement);
    const bodyStyle = window.getComputedStyle(document.body);

    return {
      hasWrapper: !!wrapper,
      hasContent: !!content,
      wrapperStyle: wrapper ? wrapper.getAttribute("style") : null,
      contentStyle: content ? content.getAttribute("style") : null,
      htmlOverflow: htmlStyle.overflow,
      htmlScrollBehavior: htmlStyle.scrollBehavior,
      bodyOverflow: bodyStyle.overflow,
      // Check if gsap / smoother vars exist
      smootherVars: smoother ? smoother.vars : null,
    };
  });

  console.log("Live Enfycon State:", JSON.stringify(liveState, null, 2));

  // Let's also check what JS files or smooth scroller code is in live site
  const scripts = await page.evaluate(() => {
    const scriptTags = Array.from(document.querySelectorAll("script")).map(s => s.src).filter(Boolean);
    return scriptTags;
  });

  console.log("Live scripts count:", scripts.length);

  await browser.close();
}

checkLiveEnfycon().catch(console.error);
