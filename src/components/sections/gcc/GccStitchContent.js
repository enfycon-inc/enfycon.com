 "use client";

import React, { useEffect } from "react";

// Image URLs from Stitch design (hosted by Google)
const HERO_IMG =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDM4MwSAq3PXNWEV3GxUZcBfmWXCBMoFedJt2dcXb49Y8DgxnDuYZYxrtz3v4uxNMcunxn9dxeumN2P03e_ouJG87b8LisToTYniSWIPdqoJgOSOOHLgy9skyejQUA0zbY14OelQ7J3ZnNOuHD1CMWa6cY05xoQ7JeZiafsvqo2a3zEGwghk7_WR--xYW46JxDzuI9W0YVEhb084W1CYqBEr-qIDIBN_BBCwXwRiZSLT0fI9V_Cun3rhw9nBrVvw-Nz7IuwFbRG4Q";

const ABOUT_IMG =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCEcnPd2B5poLtZN2Hq6eaIspTsbgtvohizh-IPf8x0WnpxnLMGAq4Xq11ZqeNikh9EunXnqTZCBekgDpbPmf3CwvyD1FptLmQyr7hs-yT9OWNIvHpjVzdwrJkOBAVBTH6fjt8T8cvOte6oeJZ1UKRgoGxz8aw65i5xy9fT9_jpx9-XbXhphCoaHYKH3qs4oDs-a74YD2PdlpPr-ovqLCAW-fg14uB_dH_ud6p-1bGX_WZDgPr-6xiB9b-3s-4Fu7QXTFrdXVWV6A";

const FACILITY_IMG =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBNAm8xoR-WQUnZYmidriKeOeT5rfP_wq-Ho_J0MFxrbMvc6Pa4WlSeYujtIV7WCPSM1u1Skm6r1xYMmy1b5MObslxpnuS19jGnzW0m_OmQgozKwOi06Hp6ZmIax49QHwt_cAEUZxyYk59UjlQCElelWI-mBM1cGJfp7w1mJQgqCk5rlWQYJRdHy8fVzrNlEaX7ppceEeiBR7cLtEwzfthMHJPzLOxTRX8QHcj5uHAL7yE5nlMZBFbN_3qs5wJRiYfc4sr624DOsA";

const CAPABILITIES_IMG =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCOW5Nw5gPLht-X7zOr4duvGYnEH34H17aJDgqBSUu7NO0ZW54PVTF7wZex5eWiHAhm5J9hNPUDywUTNeuj3vJJu-81dbK8ggHtZmIytgz1sjmXtP2fhWqVzQSY7DrNeHQrL79JVHCwheJvOaX08m378x3RkxHSjLDk6Zok4aKczNrDD0x9Es6a09taKCLPqpwvLS7LBvP63i2jSiwTGIvgvMe0782CO55D0a1pKtzYsawJ1EfcCGjIDyzwI_F91loEscY4AgNNAg";

const pillars = [
  {
    icon: "🏢",
    title: "Fully Managed GCC Infrastructure",
    items: [
      "Ready-to-use office spaces (40,000 sq. ft. flagship)",
      "Enterprise-grade IT infrastructure and secure environments",
      "Scalable seating capacity and business continuity setup",
    ],
  },
  {
    icon: "👥",
    title: "Talent Enablement Support",
    items: [
      "Assistance with hiring and onboarding",
      "Workforce management support",
      "Seamless integration with your global teams",
    ],
  },
  {
    icon: "⚙️",
    title: "Build-Operate-Support Model",
    items: [
      "Rapid GCC setup within weeks",
      "Operational support and governance",
      "Transition flexibility: independent or managed",
    ],
  },
  {
    icon: "⚖️",
    title: "Compliance & Administration",
    items: [
      "Local compliance and regulatory support",
      "Payroll and HR operations (as required)",
      "Corporate governance support",
    ],
  },
];

const advantages = [
  {
    feature: "Speed to Market",
    advantage: "Launch faster without long construction or setup cycles.",
  },
  {
    feature: "Cost Efficiency",
    advantage: "Avoid large upfront CAPEX in infrastructure.",
  },
  {
    feature: "Scalability",
    advantage: "Dynamically expand or optimize based on business demand.",
  },
  {
    feature: "Operational Control",
    advantage: "Maintain full control over your teams and deliverables.",
  },
  {
    feature: "India Advantage",
    advantage: "Leverage a massive talent pool across IT and non-IT domains.",
  },
];

const capabilities = [
  "IT & Engineering Support",
  "Non-IT Back Office",
  "Recruitment & Staffing",
  "Finance & HR Services",
  "Customer Support",
];

const steps = [
  {
    num: 1,
    color: "#020828", // deep-blue
    title: "Consult",
    desc: "Understand your specific business needs.",
  },
  {
    num: 2,
    color: "#4361ee", // theme-primary
    title: "Design",
    desc: "Architect the GCC structure and workflow.",
  },
  {
    num: 3,
    color: "#0c1e21", // theme-dark
    title: "Deploy",
    desc: "Setup infrastructure utilizing our 40,000 sq. ft. space.",
  },
  {
    num: 4,
    color: "#18292c", // theme-dark-2
    title: "Enable",
    desc: "Support hiring and team buildout.",
  },
  {
    num: 5,
    color: "#4361ee", // theme-primary
    title: "Scale",
    desc: "Provide ongoing support and expansion capacity.",
  },
];

const models = [
  {
    title: "Dedicated GCC Setup",
    sub: "Fully customized for your organization",
    variant: "model-circle--primary",
  },
  {
    title: "Shared Facility Model",
    sub: "Cost-effective plug-and-play setup",
    variant: "model-circle--secondary",
  },
  {
    title: "Hybrid Model",
    sub: "A blend of managed services and client control",
    variant: "model-circle--tertiary",
  },
];

const GccStitchContent = () => {
  useEffect(() => {
    import("wow.js").then(({ default: WOW }) => {
      new WOW().init();
    });
  }, []);

  return (
    <div className="gcc-v2-page">
      {/* ── Hero ────────────────────────────────── */}
      <section className="gcc-v2-hero geometric-bg" id="gcc-v2-home">
        <div className="gcc-v2-container" style={{ width: "100%" }}>
          <div className="gcc-v2-hero__grid">
            {/* Text */}
            <div className="gcc-v2-hero__text">
              <span className="gcc-v2-hero__badge wow fadeInDown" data-wow-delay="0.1s">
                <span className="badge-icon">🚀</span>
                Odisha's Premier GCC Launchpad
              </span>
              <h1 className="wow fadeInUp" data-wow-delay="0.2s">
                Your Strategic{" "}
                <span className="gcc-v2-hero__accent">
                  Global Capability Center
                </span>{" "}
                Enablement Partner
              </h1>
              <p className="gcc-v2-hero__desc wow fadeInUp" data-wow-delay="0.3s">
                We enable global organizations to establish and scale their GCCs
                in India with speed, control, and cost efficiency. Innovation
                powered by technology.
              </p>
              <div className="gcc-v2-hero__actions wow fadeInUp" data-wow-delay="0.4s">
                <a href="#gcc-v2-contact" className="gcc-v2-btn-primary">
                  Start Your GCC Journey →
                </a>
                <button className="gcc-v2-btn-secondary">
                  View Success Stories
                </button>
              </div>
            </div>

            {/* Visual */}
            <div className="gcc-v2-hero__visual">
              <div className="gcc-v2-hero__img-wrap wow fadeInRight" data-wow-delay="0.2s">
                <img src={HERO_IMG} alt="Modern corporate hub" />
              </div>
              <div className="gcc-v2-hero__float-stat wow zoomIn" data-wow-delay="0.5s">
                <div className="stat-icon">⚡</div>
                <div>
                  <div className="stat-value">90 Days</div>
                  <div className="stat-label">Fast-Track Setup</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── About ──────────────────────────────── */}
      <section className="gcc-v2-about" id="gcc-v2-about">
        <div className="gcc-v2-container">
          {/* Two-col intro */}
          <div className="gcc-v2-about__grid">
            <div className="wow fadeInLeft" data-wow-delay="0.1s">
              <span className="gcc-v2-label">About Us</span>
              <h2 className="gcc-v2-about__headline">
                We handle the complexity, you focus on business outcomes.
              </h2>
              <p className="gcc-v2-about__text">
                Enfycon enables global organizations to establish and scale their
                Global Capability Centers (GCCs) in India with speed, control,
                and cost efficiency.
              </p>
              <p className="gcc-v2-about__text">
                We act as a strategic facility and operations partner, helping
                multinational companies build offshore capabilities without the
                complexity of setting up and managing infrastructure
                independently.
              </p>
            </div>
            <div className="wow fadeInRight" data-wow-delay="0.3s">
              <img
                src={ABOUT_IMG}
                alt="Global team collaboration"
                className="gcc-v2-about__img"
              />
            </div>
          </div>

          {/* Ready-to-Move GCC Space */}
          <div className="gcc-v2-ready-space" id="gcc-v2-ready-space">
            <div className="gcc-v2-ready-space__header wow fadeInUp" data-wow-delay="0.1s">
              <h2>Ready-to-Move GCC Space</h2>
              <p>
                We currently offer a 40,000 sq. ft. premium office environment 
                designed specifically for GCC standards.
              </p>
            </div>

            {/* Row 1 */}
            <div className="gcc-v2-ready-row wow fadeInUp" data-wow-delay="0.2s">
              <div className="ready-image-wrap ready-image-wrap--right-rounded">
                <img src={FACILITY_IMG} alt="Office space ready for your team" />
              </div>
              <div className="ready-feature-wrap">
                <div className="feature-crescent crescent--orange"></div>
                <div className="feature-circle">
                  <h4 className="text-orange">SCALABLE</h4>
                  <p>Designed to accommodate<br/>growing teams</p>
                </div>
              </div>
            </div>

            {/* Row 2 */}
            <div className="gcc-v2-ready-row gcc-v2-ready-row--reverse wow fadeInUp" data-wow-delay="0.3s">
              <div className="ready-feature-wrap">
                <div className="feature-crescent crescent--pink"></div>
                <div className="feature-circle">
                  <h4 className="text-blue">IMMEDIATE<br/>DEPLOYMENT</h4>
                  <p>Reduce your<br/>"Time-to-Market"<br/>to zero.</p>
                </div>
              </div>
              <div className="ready-image-wrap ready-image-wrap--left-rounded">
                <img src={CAPABILITIES_IMG} alt="Collaborative workspace deployment" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Core Pillars ────────────────────────── */}
      <section className="gcc-v2-pillars" id="gcc-v2-services">
        <div className="gcc-v2-container">
          <div className="gcc-v2-pillars__header wow fadeInUp" data-wow-delay="0.1s">
            <span className="gcc-v2-label">What We Do</span>
            <h2>Our Four Core Pillars</h2>
            <p>
              End-to-end support for organizations looking to build or expand
              their GCC operations in India.
            </p>
          </div>
          <div className="gcc-v2-pillars__grid">
            {pillars.map((p, idx) => (
              <div 
                className="gcc-v2-pillar-card wow fadeInUp" 
                data-wow-delay={`${0.2 + idx * 0.1}s`} 
                key={idx}
              >
                <div className="pillar-icon">{p.icon}</div>
                <h3>{p.title}</h3>
                <ul>
                  {p.items.map((item, i) => (
                    <li key={i}>
                      <span className="check-icon">✔</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Advantage ───────────────────────────── */}
      <section className="gcc-v2-advantage">
        <div className="gcc-v2-container">
          <div className="gcc-v2-advantage__header wow fadeInUp" data-wow-delay="0.1s">
            <span className="gcc-v2-label">Why Enfycon</span>
            <h2 className="gcc-v2-advantage__headline">The Enfycon Advantage</h2>
          </div>

          <div className="gcc-v2-advantage__table-wrap wow fadeInUp" data-wow-delay="0.2s">
            <table>
              <thead>
                <tr>
                  <th>Feature</th>
                  <th>The Enfycon Advantage</th>
                </tr>
              </thead>
              <tbody>
                {advantages.map((row, idx) => (
                  <tr key={idx}>
                    <td>{row.feature}</td>
                    <td>{row.advantage}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Capabilities */}
          <div className="gcc-v2-capabilities">
            <div className="wow fadeInLeft" data-wow-delay="0.2s">
              <h3 className="gcc-v2-capabilities__title">Our Capabilities</h3>
              <p className="gcc-v2-capabilities__desc">
                We cater to a diverse range of business functions, ensuring your
                offshore team feels like a natural extension of your
                headquarters:
              </p>
              <ul className="gcc-v2-capabilities__list">
                {capabilities.map((cap, idx) => (
                  <li 
                    key={idx} 
                    className="wow fadeInUp" 
                    data-wow-delay={`${0.3 + idx * 0.1}s`}
                  >
                    <span className="cap-dot" />
                    {cap}
                  </li>
                ))}
              </ul>
            </div>
            <div className="gcc-v2-capabilities__img-wrap wow fadeInRight" data-wow-delay="0.3s">
              <img
                src={CAPABILITIES_IMG}
                alt="Technology and human integration"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── Engagement Models ───────────────────── */}
      <section className="gcc-v2-models-split" id="gcc-v2-models">
        <div className="gcc-v2-container">
          <h2 className="gcc-v2-models-split__title wow fadeInUp" data-wow-delay="0.1s">
            ENGAGEMENT MODELS
          </h2>
          
          <div className="gcc-v2-models-split__flow wow fadeInUp" data-wow-delay="0.2s">
            <div className="flow-line"></div>
            {models.map((m, idx) => (
              <div className="flow-node" key={idx}>
                <div className={`flow-circle ${m.variant}`}>
                  <h4 className="flow-title">{m.title}</h4>
                  <p className="flow-sub">{m.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Strategic Process ───────────────────── */}
      <section className="gcc-v2-process" id="gcc-v2-process">
        <div className="gcc-v2-container">
          <div className="gcc-v2-process__header wow fadeInUp" data-wow-delay="0.1s">
            <span className="gcc-v2-label">The Process</span>
            <h2>Our Strategic Approach</h2>
            <p>A proven 5-step roadmap to building your global dream team in Odisha.</p>
          </div>
          <div className="gcc-v2-process__track">
            {steps.map((s, idx) => (
              <div 
                className="gcc-v2-step wow fadeInUp" 
                data-wow-delay={`${0.2 + idx * 0.15}s`} 
                key={s.num}
              >
                <div
                  className="gcc-v2-step__circle"
                  style={{ background: s.color }}
                >
                  <span className="step-num">{s.num}</span>
                </div>
                <div className="gcc-v2-step__title">{s.title}</div>
                <p className="gcc-v2-step__desc">{s.desc}</p>
              </div>
            ))}
          </div>

          {/* New Image Showcase */}
          <div className="gcc-v2-process__img-showcase wow fadeInUp" data-wow-delay="0.4s">
            <img 
              src="/images/gcc/hero/WhatsApp Image 2026-03-31 at 00.06.45.jpeg" 
              alt="Strategic Infrastructure" 
            />
          </div>
        </div>
      </section>


      {/* ── CTA ─────────────────────────────────── */}
      <div className="gcc-v2-cta" id="gcc-v2-contact">
        <div className="gcc-v2-cta__inner wow fadeInUp" data-wow-delay="0.1s">
          <div className="gcc-v2-cta__content">
            <h2>Ready to Build Your Global Future?</h2>
            <p>
              Join the ranks of global leaders leveraging Odisha's potential
              with Enfycon as your trusted partner.
            </p>
            <div className="gcc-v2-cta__actions">
              <button className="gcc-v2-btn-cta-primary">
                Schedule a Consultation
              </button>
              <button className="gcc-v2-btn-cta-secondary">
                Download Brochure
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GccStitchContent;
