const fs = require('fs');
const cp = require('child_process');
const path = require('path');

const staffing = require('./staffing_extracted.js');

const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>enfycon - IT Professional Staffing & Talent Solutions</title>
<style>
  @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Space+Grotesk:wght@500;700&display=swap');

  @page {
    size: A4;
    margin: 16mm 16mm 18mm 16mm;
    @bottom-right {
      content: counter(page);
    }
  }

  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  body {
    font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    color: #1e293b;
    background: #ffffff;
    line-height: 1.6;
    font-size: 13px;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }

  .cover-header {
    background: linear-gradient(135deg, #090d16 0%, #111827 50%, #1e1b4b 100%);
    color: #ffffff;
    padding: 32px 36px;
    border-radius: 12px;
    margin-bottom: 28px;
    position: relative;
    overflow: hidden;
    border: 1px solid rgba(255, 255, 255, 0.1);
  }

  .cover-header::after {
    content: '';
    position: absolute;
    top: -50%;
    right: -20%;
    width: 320px;
    height: 320px;
    background: radial-gradient(circle, rgba(99, 102, 241, 0.25) 0%, rgba(0,0,0,0) 70%);
    pointer-events: none;
  }

  .brand-badge {
    display: inline-block;
    background: rgba(99, 102, 241, 0.25);
    border: 1px solid rgba(129, 140, 248, 0.4);
    color: #a5b4fc;
    font-size: 11px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 1.5px;
    padding: 5px 14px;
    border-radius: 9999px;
    margin-bottom: 12px;
  }

  .doc-title {
    font-family: 'Space Grotesk', sans-serif;
    font-size: 28px;
    font-weight: 700;
    line-height: 1.25;
    color: #ffffff;
    margin-bottom: 8px;
  }

  .doc-subtitle {
    font-size: 14px;
    color: #cbd5e1;
    max-width: 680px;
    line-height: 1.5;
  }

  .meta-strip {
    display: flex;
    gap: 24px;
    margin-top: 18px;
    padding-top: 14px;
    border-top: 1px solid rgba(255, 255, 255, 0.12);
    font-size: 11.5px;
    color: #94a3b8;
  }

  .meta-strip strong {
    color: #f1f5f9;
  }

  .category-overview {
    background: #f8fafc;
    border: 1px solid #e2e8f0;
    border-left: 4px solid #4f46e5;
    padding: 16px 20px;
    border-radius: 8px;
    margin-bottom: 28px;
  }

  .category-overview h3 {
    font-size: 15px;
    font-weight: 700;
    color: #0f172a;
    margin-bottom: 6px;
  }

  .category-overview p {
    color: #475569;
    font-size: 13px;
  }

  .page-break {
    page-break-before: always;
    break-before: page;
    padding-top: 12px;
  }

  .service-section {
    margin-bottom: 36px;
  }

  .service-header {
    border-bottom: 2px solid #e2e8f0;
    padding-bottom: 14px;
    margin-bottom: 18px;
  }

  .service-tag {
    display: inline-block;
    background: #eef2ff;
    color: #4338ca;
    font-size: 10.5px;
    font-weight: 700;
    padding: 3px 10px;
    border-radius: 6px;
    margin-bottom: 6px;
    text-transform: uppercase;
    letter-spacing: 0.8px;
  }

  .service-title {
    font-family: 'Space Grotesk', sans-serif;
    font-size: 22px;
    font-weight: 700;
    color: #0f172a;
    margin-bottom: 4px;
  }

  .catchy-title {
    font-size: 13.5px;
    font-weight: 600;
    color: #4f46e5;
    margin-bottom: 6px;
  }

  .service-desc {
    font-size: 13px;
    color: #475569;
  }

  .keywords-cloud {
    margin-top: 8px;
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }

  .keyword-pill {
    background: #f1f5f9;
    color: #475569;
    font-size: 10.5px;
    padding: 2px 8px;
    border-radius: 4px;
    border: 1px solid #e2e8f0;
  }

  .section-subheading {
    font-family: 'Space Grotesk', sans-serif;
    font-size: 14px;
    font-weight: 700;
    color: #0f172a;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    margin: 18px 0 10px 0;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .section-subheading::before {
    content: '';
    display: inline-block;
    width: 3px;
    height: 14px;
    background: #4f46e5;
    border-radius: 2px;
  }

  .overview-text {
    font-size: 12.8px;
    color: #334155;
    white-space: pre-line;
    line-height: 1.65;
    background: #ffffff;
    padding: 12px 16px;
    border: 1px solid #f1f5f9;
    border-radius: 8px;
    margin-bottom: 16px;
  }

  .cards-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
    margin-bottom: 18px;
  }

  .card {
    background: #ffffff;
    border: 1px solid #e2e8f0;
    border-radius: 8px;
    padding: 12px 14px;
    break-inside: avoid;
  }

  .card.danger {
    background: #fffafa;
    border-color: #fee2e2;
  }

  .card.danger .card-title {
    color: #b91c1c;
  }

  .card.success {
    background: #f8fafc;
    border-color: #e2e8f0;
  }

  .card-title {
    font-weight: 700;
    font-size: 12.5px;
    color: #0f172a;
    margin-bottom: 6px;
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .card-body {
    font-size: 12px;
    color: #475569;
    line-height: 1.5;
  }

  .card-list {
    list-style: none;
    margin-top: 4px;
  }

  .card-list li {
    position: relative;
    padding-left: 14px;
    font-size: 11.8px;
    color: #334155;
    margin-bottom: 3px;
  }

  .card-list li::before {
    content: '✓';
    position: absolute;
    left: 0;
    color: #10b981;
    font-weight: bold;
  }

  .faq-container {
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin-top: 10px;
  }

  .faq-item {
    background: #f8fafc;
    border: 1px solid #e2e8f0;
    border-radius: 8px;
    padding: 10px 14px;
    break-inside: avoid;
  }

  .faq-q {
    font-weight: 700;
    font-size: 12.5px;
    color: #1e293b;
    margin-bottom: 4px;
  }

  .faq-a {
    font-size: 12px;
    color: #475569;
    line-height: 1.5;
  }

  .footer-note {
    text-align: center;
    font-size: 11px;
    color: #94a3b8;
    margin-top: 32px;
    padding-top: 12px;
    border-top: 1px solid #e2e8f0;
  }
</style>
</head>
<body>

  <div class="cover-header">
    <div class="brand-badge">enfycon inc • Enterprise Talent & Staffing Solutions</div>
    <h1 class="doc-title">${staffing.name || staffing.title}</h1>
    <p class="doc-subtitle">${staffing.desc}</p>
    <div class="meta-strip">
      <div><strong>Document:</strong> Full Services Specification</div>
      <div><strong>Category ID:</strong> <code>${staffing.id}</code></div>
      <div><strong>Status:</strong> Git Archived Snapshot (Ready for Deployment/Review)</div>
    </div>
  </div>

  <div class="category-overview">
    <h3>Portfolio Scope & Strategic Focus</h3>
    <p>This document details the complete service specifications, technical challenges, enterprise benefits, strategic differentiators ("Why enfycon"), and comprehensive FAQs for enfycon's IT Professional Staffing suite. Sourced directly from enfycon's repository version history.</p>
  </div>

  ${staffing.services.map((svc, idx) => `
    <div class="service-section ${idx > 0 ? 'page-break' : ''}">
      <div class="service-header">
        <span class="service-tag">Service 0${idx + 1} • ${svc.id}</span>
        <h2 class="service-title">${svc.title}</h2>
        <div class="catchy-title">${svc.catchyTitle || ''}</div>
        <p class="service-desc">${svc.desc}</p>
        ${svc.keywords && svc.keywords.length ? `
          <div class="keywords-cloud">
            ${svc.keywords.map(kw => `<span class="keyword-pill">${kw}</span>`).join('')}
          </div>
        ` : ''}
      </div>

      <div class="section-subheading">Comprehensive Overview</div>
      <div class="overview-text">${svc.overview}</div>

      ${svc.challenges && svc.challenges.length ? `
        <div class="section-subheading">Key Industry Challenges Solved</div>
        <div class="cards-grid">
          ${svc.challenges.map(ch => `
            <div class="card danger">
              <div class="card-title">⚠️ ${ch.title}</div>
              <div class="card-body">${ch.desc}</div>
            </div>
          `).join('')}
        </div>
      ` : ''}

      ${svc.keyBenefits && svc.keyBenefits.length ? `
        <div class="section-subheading">Core Business & Technical Benefits</div>
        <div class="cards-grid">
          ${svc.keyBenefits.map(b => `
            <div class="card success">
              <div class="card-title">🚀 ${b.title}</div>
              ${b.items ? `
                <ul class="card-list">
                  ${b.items.map(it => `<li>${it}</li>`).join('')}
                </ul>
              ` : `<div class="card-body">${b.desc || ''}</div>`}
            </div>
          `).join('')}
        </div>
      ` : ''}

      ${svc.whyUsItems && svc.whyUsItems.length ? `
        <div class="section-subheading">Why Partner with enfycon</div>
        <div class="cards-grid">
          ${svc.whyUsItems.map(w => `
            <div class="card">
              <div class="card-title">⭐ ${w.title}</div>
              <div class="card-body">${w.desc}</div>
            </div>
          `).join('')}
        </div>
      ` : ''}

      ${svc.faqs && svc.faqs.length ? `
        <div class="section-subheading">Frequently Asked Questions</div>
        <div class="faq-container">
          ${svc.faqs.map(faq => `
            <div class="faq-item">
              <div class="faq-q">Q: ${faq.question}</div>
              <div class="faq-a">${faq.answer}</div>
            </div>
          `).join('')}
        </div>
      ` : ''}
    </div>
  `).join('')}

  <div class="footer-note">
    © ${new Date().getFullYear()} enfycon Inc. All rights reserved. Confidential document prepared for internal review and client staffing specifications.
  </div>

</body>
</html>
`;

const htmlPath = path.resolve(__dirname, 'staffing_document.html');
const pdfPath = path.resolve(__dirname, 'enfycon_IT_Staffing_Services.pdf');

fs.writeFileSync(htmlPath, htmlContent);
console.log('Wrote HTML to:', htmlPath);

const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

let browserBinary = fs.existsSync(edgePath) ? edgePath : chromePath;
console.log('Using browser binary:', browserBinary);

const cmd = `"${browserBinary}" --headless --disable-gpu --run-all-compositor-stages-before-draw --print-to-pdf="${pdfPath}" "${htmlPath}"`;
console.log('Running:', cmd);

try {
  cp.execSync(cmd);
  const stats = fs.statSync(pdfPath);
  console.log('SUCCESS! Generated PDF at:', pdfPath);
  console.log('PDF File Size:', stats.size, 'bytes');
} catch (e) {
  console.error('Error generating PDF:', e.message);
}
