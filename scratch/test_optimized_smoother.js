const puppeteer = require("puppeteer-core");

async function testOptimizedSmoother() {
  const browser = await puppeteer.launch({
    executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    headless: "new",
    args: ["--no-sandbox", "--disable-setuid-sandbox"]
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  await page.goto("http://localhost:3000", { waitUntil: "networkidle2" });
  await new Promise((r) => setTimeout(r, 2000));

  // Reconfigure ScrollSmoother with optimal parameters
  const reconfigured = await page.evaluate(() => {
    const existing = window.ScrollSmoother && window.ScrollSmoother.get();
    if (existing) {
      existing.kill();
    }
    const wrapper = document.querySelector("#smooth-wrapper");
    const content = document.querySelector("#smooth-content");
    if (!wrapper || !content) return false;

    // Reset styles
    wrapper.style.cssText = "";
    content.style.cssText = "";

    const smoother = window.ScrollSmoother.create({
      wrapper,
      content,
      smooth: 0.7, // snappy 0.7s deceleration instead of sluggish 1.0s/1.5s
      effects: false, // disable expensive secondary parallax lerp
      smoothTouch: false,
      normalizeScroll: false,
      ignoreMobileResize: true,
    });

    return !!smoother;
  });
  console.log("Reconfigured smoother:", reconfigured);

  await page.evaluate(() => {
    window.__frameDeltas = [];
    window.__lastFrame = performance.now();
    window.__recording = true;

    function loop(now) {
      if (window.__recording) {
        window.__frameDeltas.push(now - window.__lastFrame);
        window.__lastFrame = now;
        requestAnimationFrame(loop);
      }
    }
    requestAnimationFrame(loop);
  });

  for (let i = 0; i < 20; i++) {
    await page.mouse.wheel({ deltaY: 120 });
    await new Promise((r) => setTimeout(r, 80));
  }
  await new Promise((r) => setTimeout(r, 1200));

  const results = await page.evaluate(() => {
    window.__recording = false;
    const deltas = window.__frameDeltas;
    const avg = deltas.reduce((a, b) => a + b, 0) / deltas.length;
    const max = Math.max(...deltas);
    const janks = deltas.filter((d) => d > 25).length;
    return {
      totalFrames: deltas.length,
      avgFrameMs: avg.toFixed(2),
      fps: (1000 / avg).toFixed(1),
      maxFrameMs: max.toFixed(2),
      janks,
      jankPct: ((janks / deltas.length) * 100).toFixed(1) + "%",
      finalScrollY: window.scrollY
    };
  });

  console.log("Optimized ScrollSmoother Results:", results);

  await browser.close();
}

testOptimizedSmoother().catch(console.error);
