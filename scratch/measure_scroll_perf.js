const puppeteer = require("puppeteer-core");

async function measureScrollPerformance() {
  const browser = await puppeteer.launch({
    executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    headless: "new",
    args: ["--no-sandbox", "--disable-setuid-sandbox"]
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  await page.goto("http://localhost:3000", { waitUntil: "networkidle2" });
  await new Promise(r => setTimeout(r, 2000));

  // Measure scrolling smoothness and fps over 3 seconds of continuous wheel scrolling
  const metrics = await page.evaluate(async () => {
    return new Promise((resolve) => {
      const frameTimes = [];
      let lastTime = performance.now();
      let isMeasuring = true;

      function onFrame(now) {
        const delta = now - lastTime;
        lastTime = now;
        frameTimes.push(delta);
        if (isMeasuring) {
          requestAnimationFrame(onFrame);
        }
      }
      requestAnimationFrame(onFrame);

      // Perform programmatic scroll simulation simulating mouse wheel
      let step = 0;
      const interval = setInterval(() => {
        window.scrollBy({ top: 40, behavior: "auto" });
        step++;
        if (step > 60) {
          clearInterval(interval);
          isMeasuring = false;
          
          // Calculate stats
          const avgDelta = frameTimes.reduce((a, b) => a + b, 0) / frameTimes.length;
          const maxDelta = Math.max(...frameTimes);
          const jankFrames = frameTimes.filter(t => t > 33.3).length; // Dropped below 30fps
          const totalFrames = frameTimes.length;

          resolve({
            avgFps: (1000 / avgDelta).toFixed(1),
            maxDeltaMs: maxDelta.toFixed(1),
            jankFrames,
            totalFrames,
            jankPercentage: ((jankFrames / totalFrames) * 100).toFixed(1) + "%",
            smootherActive: !!document.querySelector("#smooth-content")?.style.transform
          });
        }
      }, 30);
    });
  });

  console.log("Scroll Performance Metrics (Desktop GSAP ScrollSmoother):", metrics);

  // Now test navigating to /career (which has NO smooth-wrapper)
  await page.goto("http://localhost:3000/career", { waitUntil: "networkidle2" });
  await new Promise(r => setTimeout(r, 1500));

  const careerState = await page.evaluate(() => {
    const wrapper = document.querySelector("#smooth-wrapper");
    const content = document.querySelector("#smooth-content");
    const smoother = window.ScrollSmoother ? window.ScrollSmoother.get() : null;
    return {
      hasWrapper: !!wrapper,
      hasContent: !!content,
      smoother: !!smoother,
      scrollBehavior: window.getComputedStyle(document.documentElement).scrollBehavior,
    };
  });
  console.log("Career Page Scroll State:", careerState);

  await browser.close();
}

measureScrollPerformance().catch(console.error);
