"use client";
import React, { useEffect, useState } from "react";

/**
 * Print View Client Component
 * Recreates the exact print specification sheet from the user's screenshot:
 * - Edge title: "Candidate Portal"
 * - Underlined title: "Position Title - [Job Code] - [Job Title]"
 * - Clean 2-column bordered table with 8 rows:
 *    1. Job Code
 *    2. Job Start Date
 *    3. City
 *    4. Experience
 *    5. Primary Skills
 *    6. Job End Date
 *    7. Tax Terms
 *    8. Number of Positions
 * - Centered link below table: https://enfycon.com
 * - Fits cleanly on "Total: 1 sheet of paper"
 * - Optional toggle to include full Job Description if desired
 */
export default function PrintClient({ job }) {
  const [includeDescription, setIncludeDescription] = useState(false);

  useEffect(() => {
    // Automatically trigger print dialog shortly after initial mount
    const timer = setTimeout(() => {
      if (typeof window !== "undefined") {
        window.print();
      }
    }, 450);

    return () => clearTimeout(timer);
  }, []);

  if (!job) {
    return (
      <div style={{ padding: "60px 20px", fontFamily: "Arial, sans-serif", textAlign: "center" }}>
        <h3 style={{ fontSize: "20px", color: "#0f172a" }}>Requisition Not Found</h3>
        <p style={{ color: "#64748b" }}>This position specification is currently unavailable.</p>
        <button
          onClick={() => window.close()}
          style={{
            marginTop: "14px",
            padding: "8px 20px",
            borderRadius: "6px",
            background: "#0284c7",
            color: "#ffffff",
            border: "none",
            cursor: "pointer",
          }}
        >
          Close Window
        </button>
      </div>
    );
  }

  const cleanDescription = (job.rawDescription || job.summary || "")
    .replace(/[\uF000-\uF2FF]/g, "• ")
    .replace(/&#61623;/g, "• ")
    .replace(/&#xf0b7;/gi, "• ")
    .replace(/&bull;/gi, "• ")
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "")
    .replace(/ceipal/gi, "Enfycon");

  return (
    <div className="print-root">
      {/* ── Screen-Only Control Toolbar (Hidden When Printing) ── */}
      <div className="no-print screen-toolbar">
        <div className="toolbar-info">
          <span className="brand-dot"></span>
          <span className="toolbar-title">Candidate Portal • Print Specification</span>
          <span className="toolbar-badge">{job.jobCode}</span>
        </div>

        <div className="toolbar-actions">
          <label className="toolbar-toggle">
            <input
              type="checkbox"
              checked={includeDescription}
              onChange={(e) => setIncludeDescription(e.target.checked)}
            />
            <span>Include Full Job Description</span>
          </label>

          <button className="btn-print" onClick={() => window.print()}>
            🖨️ Print
          </button>

          <button className="btn-close" onClick={() => window.close()}>
            ✕ Close
          </button>
        </div>
      </div>

      {/* ── Printable Document (Exact Ceipal Format, 100% Enfycon) ── */}
      <div className="printable-page">
        {/* Underlined Heading: Position Title - [Job Code] - [Job Title] */}
        <h1 className="doc-title">
          Position Title - {job.jobCode} - {job.title}
        </h1>

        {/* 2-Column Bordered Table */}
        <table className="doc-table">
          <tbody>
            {/* 1. Job Code */}
            <tr>
              <td className="col-label">Job Code</td>
              <td className="col-val">{job.jobCode}</td>
            </tr>

            {/* 2. Job Start Date */}
            <tr>
              <td className="col-label">Job Start Date</td>
              <td className="col-val">{job.startDate || "N/A"}</td>
            </tr>

            {/* 3. City */}
            <tr>
              <td className="col-label">City</td>
              <td className="col-val">
                {job.isRemote ? "Remote Job - Yes" : (job.city || job.location || "Remote")}
              </td>
            </tr>

            {/* 4. Experience */}
            <tr>
              <td className="col-label">Experience</td>
              <td className="col-val">{job.experience || "10 - 11 Years"}</td>
            </tr>

            {/* 5. Primary Skills */}
            <tr>
              <td className="col-label">Primary Skills</td>
              <td className="col-val skills-cell">
                {job.skills && job.skills.length > 0
                  ? job.skills.join(", ")
                  : "Not Specified"}
              </td>
            </tr>

            {/* 6. Job End Date */}
            <tr>
              <td className="col-label">Job End Date</td>
              <td className="col-val">{job.endDate || "N/A"}</td>
            </tr>

            {/* 7. Tax Terms */}
            <tr>
              <td className="col-label">Tax Terms</td>
              <td className="col-val">{job.taxTerms || "C2C"}</td>
            </tr>

            {/* 8. Number of Positions */}
            <tr>
              <td className="col-label">Number of Positions</td>
              <td className="col-val">{job.positionsCount || "1"}</td>
            </tr>
          </tbody>
        </table>

        {/* Centered Domain Link Below Table */}
        <div className="doc-footer-link">
          <a
            href="https://enfycon.com"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "#374151", textDecoration: "none" }}
          >
            https://enfycon.com
          </a>
        </div>

        {/* Optional Appended Job Description (if toggled on) */}
        {includeDescription && cleanDescription && (
          <div className="doc-description-section">
            <h2 className="doc-desc-heading">Job Description</h2>
            <div
              className="doc-desc-body"
              dangerouslySetInnerHTML={{ __html: cleanDescription }}
            />
          </div>
        )}
      </div>

      {/* ── Document CSS Styles ── */}
      <style jsx global>{`
        /* Reset */
        * {
          box-sizing: border-box;
        }

        /* Screen Presentation */
        @media screen {
          body {
            background-color: #e5e7eb;
            margin: 0;
            padding: 0;
            font-family: Arial, Helvetica, sans-serif;
          }
          .screen-toolbar {
            background-color: #0f172a;
            color: #ffffff;
            padding: 12px 28px;
            display: flex;
            justifyContent: space-between;
            alignItems: center;
            position: sticky;
            top: 0;
            z-index: 100;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
          }
          .toolbar-info {
            display: flex;
            align-items: center;
            gap: 10px;
          }
          .brand-dot {
            width: 8px;
            height: 8px;
            border-radius: 50%;
            background-color: #38bdf8;
          }
          .toolbar-title {
            font-size: 14px;
            font-weight: 700;
            letter-spacing: 0.02em;
          }
          .toolbar-badge {
            font-size: 11px;
            padding: 2px 8px;
            border-radius: 4px;
            background-color: rgba(255, 255, 255, 0.12);
            color: #bae6fd;
            font-family: monospace;
          }
          .toolbar-actions {
            display: flex;
            align-items: center;
            gap: 14px;
          }
          .toolbar-toggle {
            font-size: 12.5px;
            color: #cbd5e1;
            display: flex;
            align-items: center;
            gap: 6px;
            cursor: pointer;
            user-select: none;
          }
          .btn-print {
            padding: 6px 18px;
            border-radius: 6px;
            border: none;
            background-color: #0284c7;
            color: #ffffff;
            font-weight: 700;
            font-size: 13px;
            cursor: pointer;
            transition: background-color 0.15s;
          }
          .btn-print:hover {
            background-color: #0369a1;
          }
          .btn-close {
            padding: 6px 14px;
            border-radius: 6px;
            border: 1px solid #475569;
            background-color: transparent;
            color: #ffffff;
            font-size: 13px;
            cursor: pointer;
          }
          .btn-close:hover {
            background-color: rgba(255, 255, 255, 0.08);
          }
          .printable-page {
            max-width: 860px;
            margin: 32px auto 60px;
            background-color: #ffffff;
            padding: 48px 54px;
            box-shadow: 0 4px 24px rgba(0, 0, 0, 0.08);
            border-radius: 4px;
            min-height: 1000px;
          }
        }

        /* Print Presentation (Exact Paper Sheet) */
        @media print {
          @page {
            size: portrait;
            margin: 12mm 15mm 12mm 15mm;
          }
          body {
            background-color: #ffffff !important;
            margin: 0 !important;
            padding: 0 !important;
            font-family: Arial, Helvetica, sans-serif !important;
            color: #000000 !important;
          }
          .no-print {
            display: none !important;
          }
          .printable-page {
            max-width: 100% !important;
            margin: 0 !important;
            padding: 0 !important;
            box-shadow: none !important;
            border-radius: 0 !important;
            background: transparent !important;
          }
        }

        /* Document Elements */
        .doc-title {
          font-size: 15.5px;
          font-weight: 800;
          color: #000000;
          margin: 0 0 16px 0;
          padding-bottom: 7px;
          border-bottom: 2px solid #000000;
          line-height: 1.35;
          letter-spacing: -0.01em;
        }

        .doc-table {
          width: 100%;
          border-collapse: collapse;
          font-size: 11.5px;
          color: #111827;
          border: 1px solid #c5cbd4;
          margin-bottom: 36px;
        }

        .doc-table tr {
          border-bottom: 1px solid #dcdfe4;
        }

        .doc-table tr:last-child {
          border-bottom: none;
        }

        .col-label {
          width: 25%;
          padding: 7px 12px;
          font-weight: 700;
          color: #1f2937;
          background-color: #f8fafc;
          border-right: 1px solid #dcdfe4;
          vertical-align: top;
          font-size: 11.5px;
        }

        .col-val {
          padding: 7px 12px;
          color: #111827;
          vertical-align: middle;
          font-size: 11.5px;
        }

        .skills-cell {
          line-height: 1.55;
          word-break: break-word;
        }

        .doc-footer-link {
          text-align: center;
          font-size: 10.5px;
          color: #374151;
          margin-top: 24px;
        }

        .doc-description-section {
          margin-top: 36px;
          padding-top: 20px;
          border-top: 1px dashed #c5cbd4;
          page-break-before: auto;
        }

        .doc-desc-heading {
          font-size: 13.5px;
          font-weight: 800;
          color: #0f172a;
          margin: 0 0 12px 0;
          text-transform: uppercase;
          letter-spacing: 0.04em;
        }

        .doc-desc-body {
          font-size: 11.5px;
          line-height: 1.65;
          color: #1f2937;
        }
      `}</style>
    </div>
  );
}
