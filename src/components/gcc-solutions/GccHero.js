"use client";
import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";

const GccHero = () => {
  const containerRef = useRef(null);

  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);

    gsap.from(".gcc-hero-badge", { y: -20, opacity: 0, duration: 0.8, ease: "power3.out" });
    gsap.from(".gcc-hero-title", { y: 40, opacity: 0, duration: 1, delay: 0.2, ease: "power3.out" });
    gsap.from(".gcc-hero-desc", { y: 30, opacity: 0, duration: 1, delay: 0.4, ease: "power3.out" });
    gsap.from(".gcc-hero-pills", { y: 20, opacity: 0, duration: 0.8, delay: 0.6, ease: "power3.out" });
    gsap.from(".gcc-hero-stats", { y: 20, opacity: 0, duration: 0.8, delay: 0.8, stagger: 0.1, ease: "power3.out" });
    gsap.from(".gcc-hero-img", { x: 80, opacity: 0, duration: 1.2, delay: 0.3, ease: "power3.out" });
  }, { scope: containerRef });

  const pills = ["Enterprise AI & Digital Transformation", "Cybersecurity Excellence", "IT Staffing & Talent Solutions"];
  const stats = [
    { val: "40,000", unit: "sq. ft.", label: "Premium GCC Space" },
    { val: "1000+", unit: "Seats", label: "Total Capacity" },
    { val: "10+", unit: "GCCs", label: "Targeted by 2027" },
  ];

  return (
    <section ref={containerRef} className="gcc-hero-wrap">
      <div className="gcc-hero-inner">
        {/* Content Column */}
        <div className="gcc-hero-content">
          <div className="gcc-hero-badge">
            <span className="badge-dot" />
            Odisha's Premier GCC Launchpad
          </div>

          <h1 className="gcc-hero-title">
            Your Strategic<br />
            <span className="title-gradient">Enablement Partner</span><br />
            for GCCs in India.
          </h1>

          <p className="gcc-hero-desc">
            enfycon is a globally recognized provider of Enterprise AI, Cybersecurity, and IT Staffing solutions.
            Headquartered in Flower Mound, Texas, USA — we help multinational companies establish and scale their
            Global Capability Centers with speed, control, and cost efficiency.
          </p>

          <div className="gcc-hero-pills">
            {pills.map((pill, i) => (
              <div key={i} className="hero-pill">{pill}</div>
            ))}
          </div>

          <div className="gcc-hero-ctas">
            <Link href="/contact-us" className="gcc-btn-primary">Get Started</Link>
            <Link href="#gcc-overview" className="gcc-btn-ghost">Explore The Platform →</Link>
          </div>

          <div className="gcc-hero-stats-row">
            {stats.map((s, i) => (
              <div key={i} className="gcc-hero-stats">
                <div className="stat-val">{s.val} <span className="stat-unit">{s.unit}</span></div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Image Column */}
        <div className="gcc-hero-right">
          <div className="gcc-hero-img-wrap">
            <img
              src="/images/gcc/gcc-office-hero.png"
              alt="enfycon GCC Premium Office Space"
              className="gcc-hero-img"
            />
            <div className="hero-img-card">
              <div className="img-card-icon">🏙️</div>
              <div>
                <div className="img-card-title">Bhubaneswar, Odisha</div>
                <div className="img-card-sub">India's Next GCC Epicenter</div>
              </div>
            </div>
            <div className="hero-decor-ring ring-1" />
            <div className="hero-decor-ring ring-2" />
          </div>
        </div>
      </div>

      <style jsx>{`
        .gcc-hero-wrap {
          background: linear-gradient(135deg, #020828 0%, #0a1628 40%, #0d1f3c 100%);
          min-height: 100vh;
          position: relative;
          overflow: hidden;
          display: flex;
          align-items: center;
        }
        .gcc-hero-wrap::before {
          content: '';
          position: absolute;
          top: -30%;
          right: -10%;
          width: 700px;
          height: 700px;
          background: radial-gradient(circle, rgba(67, 97, 238, 0.18) 0%, transparent 65%);
          pointer-events: none;
        }
        .gcc-hero-wrap::after {
          content: '';
          position: absolute;
          bottom: -20%;
          left: -5%;
          width: 500px;
          height: 500px;
          background: radial-gradient(circle, rgba(76, 201, 240, 0.1) 0%, transparent 70%);
          pointer-events: none;
        }
        .gcc-hero-inner {
          max-width: 1400px;
          margin: 0 auto;
          padding: 8rem 2rem 5rem;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 6rem;
          align-items: center;
          position: relative;
          z-index: 1;
          width: 100%;
        }
        .gcc-hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.6rem;
          background: rgba(67, 97, 238, 0.15);
          border: 1px solid rgba(67, 97, 238, 0.3);
          color: #4cc9f0;
          font-size: 0.8rem;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          padding: 0.5rem 1.2rem;
          border-radius: 50px;
          margin-bottom: 2rem;
        }
        .badge-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #4cc9f0;
          animation: pulse-dot 2s infinite;
          flex-shrink: 0;
        }
        @keyframes pulse-dot {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(1.5); }
        }
        .gcc-hero-title {
          font-size: clamp(2.8rem, 5vw, 4.2rem);
          font-weight: 900;
          line-height: 1.08;
          color: #ffffff;
          margin-bottom: 2rem;
          font-family: var(--tj-ff-heading, 'Outfit', sans-serif);
          letter-spacing: -0.02em;
        }
        .title-gradient {
          background: linear-gradient(90deg, #4361ee 0%, #4cc9f0 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .gcc-hero-desc {
          font-size: 1.1rem;
          line-height: 1.75;
          color: rgba(255,255,255,0.72);
          margin-bottom: 2.5rem;
          max-width: 560px;
        }
        .gcc-hero-pills {
          display: flex;
          flex-wrap: wrap;
          gap: 0.6rem;
          margin-bottom: 2.5rem;
        }
        .hero-pill {
          padding: 0.4rem 1rem;
          background: rgba(255,255,255,0.06);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 50px;
          color: rgba(255,255,255,0.8);
          font-size: 0.8rem;
          font-weight: 600;
          transition: all 0.3s ease;
          cursor: default;
        }
        .hero-pill:hover {
          background: rgba(67, 97, 238, 0.2);
          border-color: rgba(67, 97, 238, 0.5);
          color: #fff;
        }
        .gcc-hero-ctas {
          display: flex;
          gap: 1rem;
          align-items: center;
          margin-bottom: 3.5rem;
          flex-wrap: wrap;
        }
        .gcc-btn-primary {
          padding: 0.9rem 2.2rem;
          background: linear-gradient(135deg, #4361ee 0%, #3a56de 100%);
          color: white;
          border-radius: 12px;
          font-weight: 800;
          font-size: 0.95rem;
          text-decoration: none;
          transition: all 0.3s ease;
          box-shadow: 0 8px 25px rgba(67, 97, 238, 0.4);
          letter-spacing: 0.03em;
        }
        .gcc-btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 15px 35px rgba(67, 97, 238, 0.5);
          color: white;
        }
        .gcc-btn-ghost {
          padding: 0.9rem 1.5rem;
          color: rgba(255,255,255,0.8);
          font-weight: 700;
          font-size: 0.95rem;
          text-decoration: none;
          transition: all 0.3s ease;
          letter-spacing: 0.03em;
        }
        .gcc-btn-ghost:hover {
          color: #4cc9f0;
        }
        .gcc-hero-stats-row {
          display: flex;
          gap: 2.5rem;
          border-top: 1px solid rgba(255,255,255,0.08);
          padding-top: 2rem;
        }
        .gcc-hero-stats {}
        .stat-val {
          font-size: 2rem;
          font-weight: 900;
          color: #ffffff;
          line-height: 1;
          font-family: var(--tj-ff-heading, 'Outfit', sans-serif);
        }
        .stat-unit {
          font-size: 1rem;
          font-weight: 700;
          color: #4cc9f0;
        }
        .stat-label {
          font-size: 0.78rem;
          color: rgba(255,255,255,0.5);
          font-weight: 600;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          margin-top: 0.3rem;
        }
        /* Right Column */
        .gcc-hero-right {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .gcc-hero-img-wrap {
          position: relative;
          width: 100%;
          max-width: 560px;
        }
        .gcc-hero-img {
          width: 100%;
          border-radius: 30px;
          object-fit: cover;
          aspect-ratio: 4/3;
          display: block;
          box-shadow: 0 50px 100px rgba(0,0,0,0.5);
        }
        .hero-img-card {
          position: absolute;
          bottom: 1.5rem;
          left: 1.5rem;
          background: rgba(255,255,255,0.12);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(255,255,255,0.2);
          padding: 1rem 1.4rem;
          border-radius: 16px;
          display: flex;
          align-items: center;
          gap: 0.9rem;
        }
        .img-card-icon {
          font-size: 1.8rem;
        }
        .img-card-title {
          font-size: 0.9rem;
          font-weight: 800;
          color: white;
        }
        .img-card-sub {
          font-size: 0.75rem;
          color: rgba(255,255,255,0.7);
          font-weight: 600;
        }
        .hero-decor-ring {
          position: absolute;
          border: 1px solid rgba(67, 97, 238, 0.2);
          border-radius: 50%;
          pointer-events: none;
        }
        .ring-1 {
          width: 350px;
          height: 350px;
          top: -80px;
          right: -80px;
          animation: rotate-ring 20s linear infinite;
        }
        .ring-2 {
          width: 180px;
          height: 180px;
          bottom: -40px;
          right: -20px;
          border-color: rgba(76, 201, 240, 0.2);
          animation: rotate-ring 15s linear infinite reverse;
        }
        @keyframes rotate-ring {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @media (max-width: 991px) {
          .gcc-hero-inner { grid-template-columns: 1fr; gap: 4rem; padding: 6rem 1.5rem 4rem; }
          .gcc-hero-right { order: -1; }
          .gcc-hero-stats-row { gap: 1.5rem; }
          .gcc-hero-title { font-size: 2.5rem; }
          .ring-1, .ring-2 { display: none; }
        }
      `}</style>
    </section>
  );
};

export default GccHero;
