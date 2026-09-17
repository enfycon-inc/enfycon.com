"use client";
import React, { useState } from "react";
import Link from "next/link";

/**
 * Reusable Job Detail View
 * Matches the EXACT layout from the Ceipal Candidate Portal screenshots:
 * - Full-width blue top banner with avatar icon
 * - Two-column responsive grid on soft light-gray background (#f0f2f5)
 * - Left Column:
 *    1. Top Card: "Job Details" with Easy Apply, Apply, Print, Building icon, Job Code & Title, posted relative date, Remote/Experience/Type, and Primary Skills oval pills.
 *    2. Bottom Card: Separate "Job Description" card with clean circle bullets (•) and "Show more / Show less" toggle.
 * - Right Sidebar Card: "Job Posting Details" (Job Code, Start Date, City, Experience, Primary Skills list, End Date, Tax Terms, Number of Positions).
 * - 100% Enfycon branding, zero Ceipal mentions.
 */
export default function JobDetailView({
  job,
  onApply,
  onClose,
  isStandalone = false,
}) {
  const [isExpanded, setIsExpanded] = useState(true);

  if (!job) return null;

  const cleanJobCode = job.cleanJobCode || (job.jobCode || "").replace(/\s+/g, "") || job.id;
  const newTabUrl = `/career/${cleanJobCode}`;
  const printUrl = `/career/${cleanJobCode}/print`;

  const handleApplyClick = () => {
    if (onApply) {
      onApply(job);
    }
  };

  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.open(
        printUrl,
        `PrintJob_${cleanJobCode}`,
        "width=880,height=920,top=50,left=100,scrollbars=yes,status=no,toolbar=no"
      );
    }
  };

  // Clean and format description HTML, replacing any PUA bullet characters with standard circle bullets
  const rawDesc = job.rawDescription || job.summary || "No description provided.";
  const cleanDescription = rawDesc
    .replace(/[\uF000-\uF2FF]/g, "• ")
    .replace(/&#61623;/g, "• ")
    .replace(/&#xf0b7;/gi, "• ")
    .replace(/&bull;/gi, "• ")
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "")
    .replace(/ceipal/gi, "Enfycon");

  return (
    <div
      style={{
        backgroundColor: "#f0f2f5",
        borderRadius: isStandalone ? "0" : "16px",
        overflow: "hidden",
        width: "100%",
        display: isStandalone ? "block" : "flex",
        flexDirection: "column",
        height: isStandalone ? "auto" : "100%",
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
      }}
    >
      {/* ── Optional Modal Navigation Bar (Only if not standalone) ── */}
      {!isStandalone && (
        <div
          style={{
            padding: "16px 24px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            backgroundColor: "#ffffff",
            borderBottom: "1px solid #e2e8f0",
            flexShrink: 0,
            zIndex: 10,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <span
              style={{
                fontSize: "12px",
                fontWeight: 700,
                fontFamily: "monospace",
                color: "#2563eb",
                backgroundColor: "#eff6ff",
                border: "1px solid #bfdbfe",
                padding: "2px 8px",
                borderRadius: "4px",
              }}
            >
              {job.jobCode}
            </span>
            <span style={{ fontSize: "15px", fontWeight: 700, color: "#0f172a" }}>
              Apply for {job.title}
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <a
              href={newTabUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                padding: "6px 14px",
                borderRadius: "6px",
                border: "1px solid #cbd5e1",
                backgroundColor: "#ffffff",
                color: "#2563eb",
                fontSize: "12.5px",
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              <span>Open in New Tab</span>
              <i className="fa-regular fa-arrow-up-right" style={{ fontSize: "11px" }}></i>
            </a>

            {onClose && (
              <button
                onClick={onClose}
                aria-label="Close dialog"
                style={{
                  width: "32px",
                  height: "32px",
                  borderRadius: "50%",
                  border: "1px solid #e2e8f0",
                  backgroundColor: "#ffffff",
                  color: "#64748b",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  fontSize: "14px",
                }}
              >
                ✕
              </button>
            )}
          </div>
        </div>
      )}

      {/* ── Scrollable Body for Modal / Normal Flow for Standalone ── */}
      <div
        style={{
          flex: 1,
          overflowY: isStandalone ? "visible" : "auto",
          overflowX: "hidden",
          maxHeight: isStandalone ? "none" : "calc(90vh - 65px)",
          WebkitOverflowScrolling: "touch",
        }}
        className="modal-scroll-body"
      >
        {/* ── 1. Ceipal Top Blue Accent Banner ── */}
      <div
        style={{
          backgroundColor: "#2563eb",
          height: "58px",
          padding: "0 28px",
          display: "flex",
          alignItems: "center",
        }}
      >
        <div
          style={{
            width: "36px",
            height: "36px",
            borderRadius: "50%",
            border: "1.5px solid rgba(255,255,255,0.6)",
            backgroundColor: "rgba(255,255,255,0.18)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#ffffff",
            fontSize: "15px",
          }}
        >
          <i className="fa-solid fa-user-group"></i>
        </div>
      </div>

      {/* ── 2. Two-Column Card Layout Container ── */}
      <div
        style={{
          maxWidth: isStandalone ? "1240px" : "100%",
          margin: "0 auto",
          padding: isStandalone ? "18px 20px 60px" : "20px",
        }}
      >
        {/* Ceipal-Style Back to Job Listing / Job List Button */}
        <div style={{ marginBottom: "14px" }}>
          {isStandalone ? (
            <Link
              href={`/career#job-${cleanJobCode.toLowerCase().replace(/[^a-z0-9]/g, "")}`}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                color: "#1e293b",
                backgroundColor: "#ffffff",
                padding: "8px 16px",
                borderRadius: "8px",
                border: "1px solid #cbd5e1",
                fontSize: "13px",
                fontWeight: 600,
                textDecoration: "none",
                cursor: "pointer",
                boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
                transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "#2563eb";
                e.currentTarget.style.borderColor = "#93c5fd";
                e.currentTarget.style.backgroundColor = "#eff6ff";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "#1e293b";
                e.currentTarget.style.borderColor = "#cbd5e1";
                e.currentTarget.style.backgroundColor = "#ffffff";
              }}
            >
              <i className="fa-solid fa-arrow-left" style={{ fontSize: "13px" }}></i>
              <span>Back to Job List</span>
            </Link>
          ) : (
            <button
              onClick={onClose}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "7px",
                background: "none",
                border: "none",
                color: "#475569",
                fontSize: "13.5px",
                fontWeight: 600,
                cursor: "pointer",
                padding: "4px 0",
                transition: "color 0.15s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#2563eb")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#475569")}
            >
              <i className="fa-solid fa-angle-left" style={{ fontSize: "13px" }}></i>
              <span>Back to Job Listing</span>
            </button>
          )}
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 320px",
            gap: "20px",
            alignItems: "start",
          }}
          className="portal-grid-responsive"
        >
          {/* ════════ LEFT COLUMN ════════ */}
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            
            {/* ── CARD 1: JOB DETAILS CARD ── */}
            <div
              style={{
                backgroundColor: "#ffffff",
                borderRadius: "8px",
                border: "1px solid #e5e7eb",
                padding: "24px",
                boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
              }}
            >
              {/* Header Row: Job Details + Buttons */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "20px",
                  flexWrap: "wrap",
                  gap: "12px",
                }}
              >
                <h3
                  style={{
                    fontSize: "18px",
                    fontWeight: 700,
                    color: "#1e293b",
                    margin: 0,
                  }}
                >
                  Job Details
                </h3>

                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <button
                    onClick={handleApplyClick}
                    style={{
                      padding: "7px 24px",
                      borderRadius: "6px",
                      border: "1.5px solid #2563eb",
                      backgroundColor: "#2563eb",
                      color: "#ffffff",
                      fontWeight: 600,
                      fontSize: "13.5px",
                      cursor: "pointer",
                      transition: "background-color 0.15s",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#1d4ed8")}
                    onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#2563eb")}
                  >
                    Apply
                  </button>

                  <button
                    onClick={handlePrint}
                    title="Print Job Specification"
                    style={{
                      width: "36px",
                      height: "36px",
                      borderRadius: "6px",
                      border: "1px solid #cbd5e1",
                      backgroundColor: "#ffffff",
                      color: "#475569",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      cursor: "pointer",
                      fontSize: "15px",
                    }}
                  >
                    <i className="fa-regular fa-print"></i>
                  </button>
                </div>
              </div>

              {/* Role Summary Box with Building Icon */}
              <div
                style={{
                  display: "flex",
                  gap: "16px",
                  alignItems: "flex-start",
                  marginBottom: "20px",
                }}
              >
                {/* Gray Square Building Icon */}
                <div
                  style={{
                    width: "44px",
                    height: "44px",
                    borderRadius: "8px",
                    backgroundColor: "#f1f5f9",
                    border: "1px solid #e2e8f0",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#94a3b8",
                    fontSize: "20px",
                    flexShrink: 0,
                  }}
                >
                  <i className="fa-regular fa-building"></i>
                </div>

                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "baseline",
                      flexWrap: "wrap",
                      gap: "8px",
                    }}
                  >
                    <h4
                      style={{
                        fontSize: "17px",
                        fontWeight: 700,
                        color: "#0f172a",
                        margin: "0 0 6px",
                      }}
                    >
                      {job.jobCode} – {job.title}
                    </h4>

                    <span style={{ fontSize: "12.5px", color: "#94a3b8" }}>
                      Posted {job.relativeTime}
                    </span>
                  </div>

                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                      fontSize: "13px",
                      color: "#64748b",
                      marginBottom: "6px",
                    }}
                  >
                    <i className="fa-regular fa-location-dot" style={{ color: "#64748b" }}></i>
                    <span>{job.isRemote ? "Remote Job - Yes" : (job.city || job.location)}</span>
                  </div>

                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "18px",
                      fontSize: "13px",
                      color: "#64748b",
                    }}
                  >
                    <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                      <i className="fa-regular fa-briefcase"></i>
                      <span>{job.experience || "10 - 11 Years"}</span>
                    </span>

                    <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                      <i className="fa-regular fa-clock"></i>
                      <span>{job.jobType || "Contract"}</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Primary Skills Section with Oval Pills */}
              {job.skills && job.skills.length > 0 && (
                <div style={{ marginTop: "24px" }}>
                  <h4
                    style={{
                      fontSize: "14px",
                      fontWeight: 700,
                      color: "#1e293b",
                      margin: "0 0 12px",
                    }}
                  >
                    Primary Skills
                  </h4>

                  <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                    {job.skills.map((skill, sIdx) => (
                      <span
                        key={sIdx}
                        style={{
                          backgroundColor: "#f1f5f9",
                          border: "1px solid #e2e8f0",
                          color: "#334155",
                          padding: "5px 14px",
                          borderRadius: "999px",
                          fontSize: "12px",
                          fontWeight: 500,
                        }}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* ── CARD 2: SEPARATE JOB DESCRIPTION CARD ── */}
            <div
              style={{
                backgroundColor: "#ffffff",
                borderRadius: "8px",
                border: "1px solid #e5e7eb",
                padding: "24px",
                boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
              }}
            >
              <h3
                style={{
                  fontSize: "18px",
                  fontWeight: 700,
                  color: "#1e293b",
                  margin: "0 0 16px",
                }}
              >
                Job Description
              </h3>

              {/* Collapsible / Expandable Job Description Content */}
              <div
                style={{
                  fontSize: "13.5px",
                  color: "#334155",
                  lineHeight: 1.75,
                  wordBreak: "break-word",
                  fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
                  maxHeight: isExpanded ? "none" : "320px",
                  overflow: "hidden",
                  position: "relative",
                }}
                dangerouslySetInnerHTML={{ __html: cleanDescription }}
              />

              {/* Show More / Show Less Toggle (Ceipal Style) */}
              <div style={{ marginTop: "16px", paddingTop: "12px" }}>
                <button
                  type="button"
                  onClick={() => setIsExpanded(!isExpanded)}
                  style={{
                    background: "none",
                    border: "none",
                    padding: 0,
                    color: "#2563eb",
                    fontSize: "13px",
                    fontWeight: 600,
                    cursor: "pointer",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                  }}
                >
                  <span>{isExpanded ? "Show less" : "Show more"}</span>
                  <span style={{ fontSize: "11px" }}>{isExpanded ? "▲" : "▼"}</span>
                </button>
              </div>
            </div>

          </div>

          {/* ════════ RIGHT COLUMN: JOB POSTING DETAILS SIDEBAR CARD ════════ */}
          <div>
            <div
              style={{
                backgroundColor: "#ffffff",
                borderRadius: "8px",
                border: "1px solid #e5e7eb",
                padding: "22px 24px",
                boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
                position: "sticky",
                top: "24px",
              }}
            >
              <h3
                style={{
                  fontSize: "16px",
                  fontWeight: 700,
                  color: "#1e293b",
                  margin: "0 0 18px",
                }}
              >
                Job Posting Details
              </h3>

              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                {/* Job Code */}
                <div>
                  <div style={{ fontSize: "12px", color: "#64748b", marginBottom: "3px" }}>
                    Job Code
                  </div>
                  <div style={{ fontSize: "13.5px", fontWeight: 700, color: "#0f172a" }}>
                    {job.jobCode}
                  </div>
                </div>

                {/* Job Start Date */}
                <div>
                  <div style={{ fontSize: "12px", color: "#64748b", marginBottom: "3px" }}>
                    Job Start Date
                  </div>
                  <div style={{ fontSize: "13.5px", color: "#0f172a", fontWeight: 500 }}>
                    {job.startDate || "N/A"}
                  </div>
                </div>

                {/* City */}
                <div>
                  <div style={{ fontSize: "12px", color: "#64748b", marginBottom: "3px" }}>
                    City
                  </div>
                  <div style={{ fontSize: "13.5px", color: "#0f172a", fontWeight: 500 }}>
                    {job.isRemote ? "Remote Job - Yes" : (job.city || job.location)}
                  </div>
                </div>

                {/* Experience */}
                <div>
                  <div style={{ fontSize: "12px", color: "#64748b", marginBottom: "3px" }}>
                    Experience
                  </div>
                  <div style={{ fontSize: "13.5px", color: "#0f172a", fontWeight: 500 }}>
                    {job.experience || "10 - 11 Years"}
                  </div>
                </div>

                {/* Primary Skills */}
                {job.skills && job.skills.length > 0 && (
                  <div>
                    <div style={{ fontSize: "12px", color: "#64748b", marginBottom: "4px" }}>
                      Primary Skills
                    </div>
                    <div
                      style={{
                        fontSize: "12.5px",
                        color: "#334155",
                        lineHeight: 1.6,
                        wordBreak: "break-word",
                      }}
                    >
                      {job.skills.join(", ")}
                    </div>
                  </div>
                )}

                {/* Job End Date */}
                <div>
                  <div style={{ fontSize: "12px", color: "#64748b", marginBottom: "3px" }}>
                    Job End Date
                  </div>
                  <div style={{ fontSize: "13.5px", color: "#0f172a", fontWeight: 500 }}>
                    {job.endDate || "N/A"}
                  </div>
                </div>

                {/* Tax Terms */}
                <div>
                  <div style={{ fontSize: "12px", color: "#64748b", marginBottom: "3px" }}>
                    Tax Terms
                  </div>
                  <div style={{ fontSize: "13.5px", color: "#0f172a", fontWeight: 500 }}>
                    {job.taxTerms || "C2C"}
                  </div>
                </div>

                {/* Number of Positions */}
                <div>
                  <div style={{ fontSize: "12px", color: "#64748b", marginBottom: "3px" }}>
                    Number of Positions
                  </div>
                  <div style={{ fontSize: "13.5px", color: "#0f172a", fontWeight: 500 }}>
                    {job.positionsCount || "1"}
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
      </div>

      <style jsx global>{`
        .modal-scroll-body::-webkit-scrollbar {
          width: 8px;
        }
        .modal-scroll-body::-webkit-scrollbar-track {
          background: #f1f5f9;
        }
        .modal-scroll-body::-webkit-scrollbar-thumb {
          background: #94a3b8;
          border-radius: 4px;
        }
        .modal-scroll-body::-webkit-scrollbar-thumb:hover {
          background: #64748b;
        }
        @media (max-width: 900px) {
          .portal-grid-responsive {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
