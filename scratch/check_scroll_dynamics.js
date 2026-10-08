const puppeteer = require("puppeteer-core");

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function checkScrollDynamics() {
  const browser = await puppeteer.launch({
    executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    headless: "new",
    args: ["--no-sandbox", "--disable-setuid-sandbox"]
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  await page.goto("http://localhost:3000", { waitUntil: "networkidle2" });
  await delay(2000);

  const initial = await page.evaluate(() => {
    const wrapper = document.querySelector("#smooth-wrapper");
    const content = document.querySelector("#smooth-content");
    return {
      windowScrollY: window.scrollY,
      bodyHeight: document.body.scrollHeight,
      wrapperHeight: wrapper ? wrapper.getBoundingClientRect().height : 0,
      contentHeight: content ? content.getBoundingClientRect().height : 0,
      contentTransform: content ? content.style.transform : "none",
      wrapperStyle: wrapper ? wrapper.getAttribute("style") : null
    };
  });
  console.log("Initial state:", initial);

  // Simulate mouse wheel scroll
  await page.mouse.wheel({ deltaY: 500 });
  await delay(300);

  const afterWheel = await page.evaluate(() => {
    const content = document.querySelector("#smooth-content");
    return {
      windowScrollY: window.scrollY,
      contentTransform: content ? content.style.transform : "none"
    };
  });
  console.log("After wheel 500:", afterWheel);

  await delay(1000);
  const afterSettle = await page.evaluate(() => {
    const content = document.querySelector("#smooth-content");
    return {
      windowScrollY: window.scrollY,
      contentTransform: content ? content.style.transform : "none"
    };
  });
  console.log("After settle:", afterSettle);

  // Now test multiple pages!
  const pagesToTest = [
    "/about",
    "/services",
    "/products",
    "/career",
    "/global-capability-center",
    "/contact-us",
    "/our-culture",
    "/philosophy",
    "/blogs",
    "/tools/resume-analyzer"
  ];

  for (const path of pagesToTest) {
    await page.goto("http://localhost:3000" + path, { waitUntil: "networkidle2" });
    await delay(1200);
    const pageState = await page.evaluate(() => {
      const wrapper = document.querySelector("#smooth-wrapper");
      const content = document.querySelector("#smooth-content");
      return {
        hasWrapper: !!wrapper,
        hasContent: !!content,
        bodyHeight: document.body.scrollHeight,
        contentHeight: content ? content.offsetHeight : 0,
        wrapperPosition: wrapper ? window.getComputedStyle(wrapper).position : null,
      };
    });

    await page.mouse.wheel({ deltaY: 600 });
    await delay(500);
    const scrollResult = await page.evaluate(() => {
      const content = document.querySelector("#smooth-content");
      return {
        scrollY: window.scrollY,
        transform: content ? content.style.transform : "none"
      };
    });

    console.log(`Page [${path}]:`, { pageState, scrollResult });
  }

  await browser.close();
}

checkScrollDynamics().catch(console.error);
