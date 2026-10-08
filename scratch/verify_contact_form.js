const puppeteer = require("puppeteer-core");

async function checkContactForm() {
  const browser = await puppeteer.launch({
    executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    headless: "new",
    args: ["--no-sandbox", "--disable-setuid-sandbox"]
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  await page.goto("http://localhost:3000/contact-us", { waitUntil: "domcontentloaded" });
  await new Promise((r) => setTimeout(r, 1500));

  const formInputs = await page.evaluate(() => {
    const form = document.querySelector("#contact-form-2");
    if (!form) return { hasForm: false };

    const inputs = Array.from(form.querySelectorAll("input, select, textarea")).map((el) => ({
      tagName: el.tagName.toLowerCase(),
      name: el.name,
      type: el.type || null,
      placeholder: el.placeholder || null,
    }));

    const selectElements = form.querySelectorAll("select");

    return {
      hasForm: true,
      selectCount: selectElements.length,
      inputs,
    };
  });

  console.log("Contact Form State:", JSON.stringify(formInputs, null, 2));

  await browser.close();
}

checkContactForm().catch(console.error);
