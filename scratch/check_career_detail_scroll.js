const puppeteer = require("puppeteer-core");

async function checkCareerDetailScroll() {
  const browser = await puppeteer.launch({
    executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    headless: "new",
    args: ["--no-sandbox", "--disable-setuid-sandbox"]
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  await page.goto("http://localhost:3000/career/JPC-1699", { waitUntil: "networkidle2" });
  await new Promise((r) => setTimeout(r, 1500));

  const state = await page.evaluate(() => {
    const wrapper = document.querySelector("#smooth-wrapper");
    const content = document.querySelector("#smooth-content");
    return {
      hasWrapper: !!wrapper,
      hasContent: !!content,
      wrapperPosition: wrapper ? window.getComputedStyle(wrapper).position : null,
      initialScrollY: window.scrollY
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

  console.log("Career Detail Scroll State:", { state, afterScroll });

  await browser.close();
}

checkCareerDetailScroll().catch(console.error);
