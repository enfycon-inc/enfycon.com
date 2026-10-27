"use client";
import React from "react";

/**
 * ResumeTrackModal
 * Enables candidates to choose their target submission track:
 * 1. India Roles (Domestic Staffing & Engineering across India Tech Hubs)
 * 2. US & Global Roles (Ceipal ATS Integration for US W2, C2C, Canada & Global)
 * 100% Mobile-Optimized & Touch-Friendly.
 */
export default function ResumeTrackModal({
  isOpen,
  onClose,
  onSelectTrack,
  activeDivision = "all",
}) {
  if (!isOpen) return null;

  const handleSelectIndia = () => {
    onSelectTrack({
      title: "General Talent Pool / Open Consideration (India)",
      jobCode: "ENFY-IND-GEN",
      division: "india",
      country: "India",
      location: "Bengaluru, Hyderabad, Pune & Pan-India",
      summary:
        "General candidate profile submission for upcoming India domestic roles in software engineering, cloud, data, enterprise systems, and IT consulting.",
    });
    onClose();
  };

  const handleSelectGlobal = () => {
    onSelectTrack({
      title: "General Talent Pool / Open Consideration (US & Global)",
      jobCode: "GEN-POOL",
      division: "global",
      country: "United States",
      location: "United States & Global",
      summary:
        "General candidate profile submission for upcoming US and Global positions (W2, C2C, 1099, and full-time technical roles).",
    });
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="resume-track-backdrop"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="resume-track-container" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="resume-track-header">
          <div>
            <span className="resume-track-badge">
              <i className="fa-regular fa-paper-plane" style={{ fontSize: "11px" }}></i>
              <span>Talent Pool Submission</span>
            </span>
            <h2 className="resume-track-title">Choose Your Career Track</h2>
            <p className="resume-track-subtitle">
              Select your preferred geographic region to open the dedicated application form.
            </p>
          </div>
          <button
            type="button"
            className="resume-track-close"
            onClick={onClose}
            aria-label="Close dialog"
          >
            ✕
          </button>
        </div>

        {/* Track Options Grid */}
        <div className="resume-track-grid">
          {/* Option 1: India Domestic Roles */}
          <div
            className={`resume-track-card ${activeDivision === "india" ? "highlighted" : ""}`}
            onClick={handleSelectIndia}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") handleSelectIndia();
            }}
          >
            <div className="track-card-top">
              <div className="track-flag-icon">🇮🇳</div>
              <div className="track-status-pill india-pill">India Roles</div>
            </div>

            <h3 className="track-heading">India Domestic Roles</h3>
            <p className="track-subtext">
              Full-time, contract, and hybrid engineering opportunities across major Indian technology centers.
            </p>

            <ul className="track-features-list">
              <li>
                <i className="fa-solid fa-check check-india"></i>
                <span><strong>Locations:</strong> Bengaluru, Hyderabad, Pune, Mohali, Noida, Delhi-NCR, Bhubaneswar & Remote</span>
              </li>
              <li>
                <i className="fa-solid fa-check check-india"></i>
                <span><strong>Form Features:</strong> CTC (₹ LPA), Notice Period, Current City & Preferred Hubs</span>
              </li>
              <li>
                <i className="fa-solid fa-check check-india"></i>
                <span><strong>Review:</strong> Direct review by India Talent Acquisition within 24–48 hrs</span>
              </li>
            </ul>

            <button type="button" className="track-action-btn track-btn-india">
              <span>Apply for India Roles</span>
              <i className="fa-solid fa-arrow-right" style={{ fontSize: "12px" }}></i>
            </button>
          </div>

          {/* Option 2: US & Global Roles */}
          <div
            className={`resume-track-card ${activeDivision === "global" ? "highlighted" : ""}`}
            onClick={handleSelectGlobal}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") handleSelectGlobal();
            }}
          >
            <div className="track-card-top">
              <div className="track-flag-icon">🇺🇸</div>
              <div className="track-status-pill global-pill">US & Global Roles</div>
            </div>

            <h3 className="track-heading">US & Global Roles</h3>
            <p className="track-subtext">
              Direct technical opportunities across North America and global technology infrastructure.
            </p>

            <ul className="track-features-list">
              <li>
                <i className="fa-solid fa-check check-global"></i>
                <span><strong>Locations:</strong> United States, Canada, and Global Client Engagements</span>
              </li>
              <li>
                <i className="fa-solid fa-check check-global"></i>
                <span><strong>Work Auth:</strong> US Citizen, Green Card, H-1B, C2C, W2, EAD, OPT/CPT</span>
              </li>
              <li>
                <i className="fa-solid fa-check check-global"></i>
                <span><strong>ATS Pipeline:</strong> Direct entry into Ceipal Global Applicant Tracking</span>
              </li>
            </ul>

            <button type="button" className="track-action-btn track-btn-global">
              <span>Apply for US & Global Roles</span>
              <i className="fa-solid fa-arrow-right" style={{ fontSize: "12px" }}></i>
            </button>
          </div>
        </div>

        {/* Footer Note */}
        <div className="resume-track-footer">
          <i className="fa-regular fa-shield-check" style={{ color: "#3b82f6", fontSize: "14px" }}></i>
          <span>Your resume is encrypted and sent directly to Enfycon Talent Acquisition directors.</span>
        </div>
      </div>

      <style jsx>{`
        .resume-track-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(10, 15, 30, 0.78);
          backdrop-filter: blur(6px);
          z-index: 10001;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 16px;
          overflow-y: auto;
          -webkit-overflow-scrolling: touch;
          font-family: var(--tj-ff-body, "Mona Sans", sans-serif);
          animation: modalFade 0.2s ease-out;
        }

        .resume-track-container {
          background: #ffffff;
          border-radius: 20px;
          width: 100%;
          maxWidth: 780px;
          max-height: 92vh;
          overflow-y: auto;
          box-shadow: 0 25px 65px -15px rgba(0, 0, 0, 0.45);
          border: 1px solid #e2e8f0;
          display: flex;
          flex-direction: column;
          animation: modalPop 0.2s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .resume-track-header {
          background: linear-gradient(135deg, rgb(14, 14, 41) 0%, #1e1e4a 60%, #0f172a 100%);
          color: #ffffff;
          padding: 24px 28px;
          position: relative;
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 16px;
        }

        .resume-track-badge {
          font-size: 11px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          background: rgba(255, 255, 255, 0.18);
          padding: 4px 10px;
          border-radius: 999px;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          margin-bottom: 8px;
        }

        .resume-track-title {
          font-size: 22px;
          font-weight: 800;
          color: #ffffff;
          margin: 0 0 4px 0;
          letter-spacing: -0.01em;
        }

        .resume-track-subtitle {
          font-size: 13.5px;
          color: #cbd5e1;
          margin: 0;
          line-height: 1.45;
        }

        .resume-track-close {
          background: rgba(255, 255, 255, 0.15);
          border: none;
          color: #ffffff;
          width: 34px;
          height: 34px;
          border-radius: 50%;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 16px;
          flex-shrink: 0;
          transition: background 0.15s;
        }

        .resume-track-close:hover {
          background: rgba(255, 255, 255, 0.3);
        }

        .resume-track-grid {
          padding: 24px 26px;
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
          background: #f8fafc;
        }

        .resume-track-card {
          background: #ffffff;
          border: 2px solid #e2e8f0;
          border-radius: 16px;
          padding: 22px 20px;
          display: flex;
          flex-direction: column;
          cursor: pointer;
          transition: all 0.2s ease;
          position: relative;
        }

        .resume-track-card:hover {
          border-color: rgb(14, 14, 41);
          transform: translateY(-2px);
          box-shadow: 0 12px 28px -8px rgba(14, 14, 41, 0.15);
        }

        .resume-track-card.highlighted {
          border-color: #2563eb;
          box-shadow: 0 8px 24px -6px rgba(37, 99, 235, 0.2);
        }

        .track-card-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 12px;
        }

        .track-flag-icon {
          font-size: 32px;
          line-height: 1;
        }

        .track-status-pill {
          font-size: 11px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          padding: 3px 10px;
          border-radius: 999px;
        }

        .india-pill {
          background: #f1f5f9;
          color: rgb(14, 14, 41);
          border: 1px solid #cbd5e1;
        }

        .global-pill {
          background: #eff6ff;
          color: #1d4ed8;
          border: 1px solid #bfdbfe;
        }

        .track-heading {
          font-size: 18px;
          font-weight: 800;
          color: #0f172a;
          margin: 0 0 6px 0;
        }

        .track-subtext {
          font-size: 13px;
          color: #64748b;
          line-height: 1.5;
          margin: 0 0 16px 0;
        }

        .track-features-list {
          list-style: none;
          padding: 0;
          margin: 0 0 20px 0;
          display: flex;
          flex-direction: column;
          gap: 10px;
          flex: 1;
        }

        .track-features-list li {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          font-size: 12.5px;
          color: #334155;
          line-height: 1.45;
        }

        .track-features-list li strong {
          color: #0f172a;
        }

        .check-india {
          color: rgb(14, 14, 41);
          font-size: 12px;
          margin-top: 3px;
          flex-shrink: 0;
        }

        .check-global {
          color: #2563eb;
          font-size: 12px;
          margin-top: 3px;
          flex-shrink: 0;
        }

        .track-action-btn {
          width: 100%;
          min-height: 44px;
          padding: 12px 18px;
          border: none;
          border-radius: 10px;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          transition: all 0.2s ease;
          box-sizing: border-box;
        }

        .track-btn-india {
          background: linear-gradient(135deg, rgb(14, 14, 41) 0%, #1e1e4a 100%);
          color: #ffffff;
          box-shadow: 0 4px 14px rgba(14, 14, 41, 0.25);
        }

        .track-btn-india:hover {
          opacity: 0.95;
          transform: translateY(-1px);
        }

        .track-btn-global {
          background: linear-gradient(135deg, #0284c7 0%, #2563eb 100%);
          color: #ffffff;
          box-shadow: 0 4px 14px rgba(37, 99, 235, 0.25);
        }

        .track-btn-global:hover {
          opacity: 0.95;
          transform: translateY(-1px);
        }

        .resume-track-footer {
          padding: 14px 24px;
          background: #ffffff;
          border-top: 1px solid #e2e8f0;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          font-size: 12px;
          color: #64748b;
          text-align: center;
        }

        @keyframes modalFade {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes modalPop {
          from {
            opacity: 0;
            transform: scale(0.96) translateY(8px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }

        /* ── Mobile Optimization (<680px) ── */
        @media (max-width: 680px) {
          .resume-track-backdrop {
            padding: 8px 6px;
            align-items: center;
          }

          .resume-track-container {
            border-radius: 16px;
            max-height: 94vh;
          }

          .resume-track-header {
            padding: 18px 18px;
          }

          .resume-track-title {
            font-size: 18px;
          }

          .resume-track-subtitle {
            font-size: 12.5px;
          }

          .resume-track-grid {
            grid-template-columns: 1fr;
            gap: 14px;
            padding: 16px 14px;
          }

          .resume-track-card {
            padding: 16px 14px;
          }

          .track-heading {
            font-size: 16.5px;
          }

          .track-features-list {
            gap: 8px;
            margin-bottom: 14px;
          }

          .track-action-btn {
            min-height: 44px;
            font-size: 14px;
          }

          .resume-track-footer {
            padding: 12px 14px;
            font-size: 11px;
          }
        }
      `}</style>
    </div>
  );
}
