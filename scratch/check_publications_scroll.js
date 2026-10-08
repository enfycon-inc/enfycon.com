const puppeteer = require("puppeteer-core");

async function checkPublicationsScroll() {
  const browser = await puppeteer.launch({
    executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    headless: "new",
    args: ["--no-sandbox", "--disable-setuid-sandbox"]
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  await page.goto("http://localhost:3000/publications", { waitUntil: "domcontentloaded" });
  await new Promise((r) => setTimeout(r, 2000));

  const state = await page.evaluate(() => {
    const wrapper = document.querySelector("#smooth-wrapper");
    const content = document.querySelector("#smooth-content");
    return {
      hasWrapper: !!wrapper,
      hasContent: !!content,
      wrapperPosition: wrapper ? window.getComputedStyle(wrapper).position : null,
    };
  });

  await page.mouse.wheel({ deltaY: 500 });
  await new Promise((r) => setTimeout(r, 500));

  const afterScroll = await page.evaluate(() => {
    const content = document.querySelector("#smooth-content");
    return {
      scrollY: window.scrollY,
      contentTransform: content ? content.style.transform : null
    };
  });

  console.log("Publications Scroll State:", { state, afterScroll });

  await browser.close();
}

checkPublicationsScroll().catch(console.error);
