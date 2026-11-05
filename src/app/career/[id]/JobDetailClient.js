"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import JobDetailView from "@/components/sections/careers/JobDetailView";
import CeipalApplyModal from "@/components/sections/careers/CeipalApplyModal";
import IndiaStaffingApplyModal from "@/components/sections/careers/IndiaStaffingApplyModal";

export default function JobDetailClient({ job }) {
  const searchParams = useSearchParams();
  const shouldAutoApply = searchParams.get("apply") === "true";
  const [showApplyModal, setShowApplyModal] = useState(shouldAutoApply);

  useEffect(() => {
    if (shouldAutoApply) {
      setShowApplyModal(true);
    }
  }, [shouldAutoApply]);

  if (!job) {
    return (
      <div style={{ padding: "100px 20px", textAlign: "center" }}>
        <div style={{ fontSize: "44px", marginBottom: "16px" }}>🔍</div>
        <h2 style={{ fontSize: "24px", fontWeight: 800, color: "#0f172a", marginBottom: "8px" }}>
          Requisition Not Found
        </h2>
        <p style={{ color: "#64748b", maxWidth: "480px", margin: "0 auto 24px" }}>
          This position may have been filled or closed. Please explore our live talent feed for available opportunities.
        </p>
        <Link
          href="/career"
          style={{
            display: "inline-block",
            padding: "12px 28px",
            borderRadius: "999px",
            backgroundColor: "#0284c7",
            color: "#ffffff",
            fontWeight: 700,
            textDecoration: "none",
          }}
        >
          ← View All Openings
        </Link>
      </div>
    );
  }

  const countryStr = typeof job?.country === "string" ? job.country : (job?.country?.name || "");
  const isIndiaJob =
    job?.division === "india" ||
    countryStr.toLowerCase().includes("india") ||
    (job?.jobCode && job.jobCode.includes("IND"));

  return (
    <div style={{ backgroundColor: "#f0f2f5", minHeight: "100vh", padding: "30px 20px 80px" }}>
      {/* Breadcrumb Navigation */}
      <div
        style={{
          maxWidth: "1240px",
          margin: "0 auto 16px",
          display: "flex",
          alignItems: "center",
          gap: "8px",
          fontSize: "13.5px",
          color: "#64748b",
        }}
      >
        <Link href="/" style={{ color: "#64748b", textDecoration: "none" }}>
          Home
        </Link>
        <span>/</span>
        <Link href="/career" style={{ color: "#2563eb", textDecoration: "none", fontWeight: 600 }}>
          Careers
        </Link>
        <span>/</span>
        <span style={{ color: "#0f172a", fontWeight: 600 }}>{job.title}</span>
      </div>

      {/* Standalone Job Detail Container */}
      <JobDetailView
        job={job}
        isStandalone={true}
        onApply={() => setShowApplyModal(true)}
      />

      {/* Render appropriate modal based on job track */}
      {isIndiaJob ? (
        <IndiaStaffingApplyModal
          job={job}
          isOpen={showApplyModal}
          onClose={() => setShowApplyModal(false)}
        />
      ) : (
        <CeipalApplyModal
          job={job}
          isOpen={showApplyModal}
          onClose={() => setShowApplyModal(false)}
        />
      )}
    </div>
  );
}
