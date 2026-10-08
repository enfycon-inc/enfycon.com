const puppeteer = require("puppeteer-core");

async function testWheelSmoothness() {
  const browser = await puppeteer.launch({
    executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    headless: "new",
    args: ["--no-sandbox", "--disable-setuid-sandbox"]
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  await page.goto("http://localhost:3000", { waitUntil: "networkidle2" });
  await new Promise((r) => setTimeout(r, 2000));

  // Listen to frame rendering during continuous mouse wheel scrolling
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

  // Emulate user flicking the mouse wheel 20 times with 100ms intervals
  for (let i = 0; i < 20; i++) {
    await page.mouse.wheel({ deltaY: 120 });
    await new Promise((r) => setTimeout(r, 80));
  }
  // Allow settling
  await new Promise((r) => setTimeout(r, 1200));

  const results = await page.evaluate(() => {
    window.__recording = false;
    const deltas = window.__frameDeltas;
    const avg = deltas.reduce((a, b) => a + b, 0) / deltas.length;
    const max = Math.max(...deltas);
    const janks = deltas.filter((d) => d > 25).length; // Frame took > 25ms (< 40fps)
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

  console.log("Wheel Scroll Results (Desktop):", results);

  await browser.close();
}

testWheelSmoothness().catch(console.error);
