const puppeteer = require("puppeteer-core");

async function checkScrolling() {
  const browser = await puppeteer.launch({
    executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    headless: "new",
    args: ["--no-sandbox", "--disable-setuid-sandbox"]
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  const errors = [];
  page.on("pageerror", (err) => errors.push(err.message));
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });

  await page.goto("http://localhost:3000", { waitUntil: "networkidle2" });

  const scrollInfo = await page.evaluate(() => {
    const wrapper = document.querySelector("#smooth-wrapper");
    const content = document.querySelector("#smooth-content");
    const smootherActive = !!window.ScrollSmoother && !!window.ScrollSmoother.get();
    
    // Check computed styles
    const htmlStyle = window.getComputedStyle(document.documentElement);
    const bodyStyle = window.getComputedStyle(document.body);
    const wrapperStyle = wrapper ? window.getComputedStyle(wrapper) : null;
    const contentStyle = content ? window.getComputedStyle(content) : null;

    return {
      hasWrapper: !!wrapper,
      hasContent: !!content,
      smootherActive,
      windowScrollY: window.scrollY,
      htmlOverflow: htmlStyle.overflow,
      htmlScrollBehavior: htmlStyle.scrollBehavior,
      bodyOverflow: bodyStyle.overflow,
      wrapperPosition: wrapperStyle ? wrapperStyle.position : null,
      wrapperOverflow: wrapperStyle ? wrapperStyle.overflow : null,
      wrapperHeight: wrapperStyle ? wrapperStyle.height : null,
      contentTransform: contentStyle ? contentStyle.transform : null,
      maxTouchPoints: navigator.maxTouchPoints,
      ontouchstart: "ontouchstart" in window,
    };
  });

  console.log("Scroll Info:", JSON.stringify(scrollInfo, null, 2));
  console.log("Errors:", errors);

  await browser.close();
}

checkScrolling().catch(console.error);
