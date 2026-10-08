const puppeteer = require("puppeteer-core");

async function testWithoutSmoother() {
  const browser = await puppeteer.launch({
    executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    headless: "new",
    args: ["--no-sandbox", "--disable-setuid-sandbox"]
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  await page.goto("http://localhost:3000", { waitUntil: "networkidle2" });
  await new Promise((r) => setTimeout(r, 2000));

  // Kill smoother and measure native scroll
  await page.evaluate(() => {
    if (window.ScrollSmoother && window.ScrollSmoother.get()) {
      window.ScrollSmoother.get().kill();
    }
    const wrapper = document.querySelector("#smooth-wrapper");
    const content = document.querySelector("#smooth-content");
    if (wrapper) {
      wrapper.style.position = "static";
      wrapper.style.overflow = "visible";
      wrapper.style.height = "auto";
    }
    if (content) {
      content.style.transform = "none";
      content.style.willChange = "auto";
    }
    document.documentElement.style.scrollBehavior = "smooth";
    document.body.style.scrollBehavior = "smooth";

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

  console.log("Without ScrollSmoother Results:", results);

  await browser.close();
}

testWithoutSmoother().catch(console.error);
