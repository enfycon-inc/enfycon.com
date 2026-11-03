"use client";
import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";

const INDIAN_LOCATIONS = [
  "Bengaluru",
  "Hyderabad",
  "Pune",
  "Gurugram / Delhi-NCR",
  "Noida",
  "Mumbai",
  "Chennai",
  "Bhubaneswar",
  "Kolkata",
  "Remote Only",
];

const NOTICE_PERIOD_OPTIONS = [
  { value: "Immediate Joiner (0-7 Days)", label: "Immediate Joiner (0-7 Days)" },
  { value: "Serving Notice Period", label: "Serving Notice Period" },
  { value: "15 Days", label: "15 Days" },
  { value: "30 Days (1 Month)", label: "30 Days (1 Month)" },
  { value: "60 Days (2 Months)", label: "60 Days (2 Months)" },
  { value: "90 Days (3 Months)", label: "90 Days (3 Months)" },
];

export default function IndiaStaffingApplyModal({
  job,
  isOpen,
  onClose,
  onSwitchTrack,
}) {
  const [mounted, setMounted] = useState(false);
  const [isDedicatedTab, setIsDedicatedTab] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (typeof window !== "undefined") {
      setIsDedicatedTab(window.location.search.includes("apply=true"));
    }
  }, []);

  const isContractRole = Boolean(
    job?.jobType?.toLowerCase().includes("contract") ||
    job?.jobType?.toLowerCase().includes("c2h") ||
    job?.jobType?.toLowerCase().includes("c2c") ||
    job?.payTerm?.toLowerCase().includes("month") ||
    job?.payTerm?.toLowerCase().includes("hour")
  );

  const [isMaximized, setIsMaximized] = useState(false);
  const [compensationUnit, setCompensationUnit] = useState(isContractRole ? "MONTH" : "LPA");
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    fullName: "",
    email: "",
    phone: "",
    currentCompany: "",
    currentLocation: "",
    preferredLocations: [],
    totalExperience: "",
    relevantExperience: "",
    currentCtc: "",
    expectedCtc: "",
    contractDuration: "6-12 Months",
    contractType: "Direct Contract (Payroll)",
    noticePeriod: "Immediate Joiner (0-7 Days)",
    lastWorkingDay: "",
    linkedinUrl: "",
    message: "",
  });

  const [phone, setPhone] = useState("");
  const [phoneCountry, setPhoneCountry] = useState("IN");
  const [resumeFile, setResumeFile] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState("");

  useEffect(() => {
    if (isOpen) {
      const origOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = origOverflow;
      };
    }
  }, [isOpen]);

  if (!isOpen || !job || !mounted) return null;

  const isFormDirty = Boolean(
    formData.firstName.trim() ||
    formData.lastName.trim() ||
    formData.fullName.trim() ||
    formData.email.trim() ||
    phone.trim() ||
    formData.phone.trim() ||
    formData.currentCompany.trim() ||
    formData.totalExperience ||
    formData.currentCtc ||
    formData.expectedCtc ||
    resumeFile
  );

  const handleClose = () => {
    if (!submitSuccess && isFormDirty) {
      if (typeof window !== "undefined" && window.confirm("You have entered application details. Are you sure you want to close?")) {
        onClose();
      }
    } else {
      onClose();
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (submitError) setSubmitError("");
  };

  const togglePreferredLocation = (loc) => {
    setFormData((prev) => {
      const exists = prev.preferredLocations.includes(loc);
      const updated = exists
        ? prev.preferredLocations.filter((l) => l !== loc)
        : [...prev.preferredLocations, loc];
      return { ...prev, preferredLocations: updated };
    });
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 8 * 1024 * 1024) {
      setSubmitError("Resume file size exceeds 8MB limit. Please upload a smaller PDF or Word doc.");
      return;
    }
    const ext = file.name.split(".").pop().toLowerCase();
    if (!["pdf", "docx"].includes(ext)) {
      setSubmitError("Please upload a valid resume in PDF or DOCX format.");
      return;
    }
    setResumeFile(file);
    setSubmitError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const trimmedName = (formData.fullName || "").trim();

    if (!trimmedName) {
      setSubmitError("Please fill in your Full Name.");
      return;
    }
    if (!formData.email.trim()) {
      setSubmitError("Please fill in your Email Address.");
      return;
    }
    const activePhone = (phone || formData.phone || "").trim();
    if (!activePhone || activePhone.length < 8) {
      setSubmitError("Please fill in your Mobile / Phone Number.");
      return;
    }
    if (!formData.currentCompany.trim()) {
      setSubmitError("Please enter your Current Employer / Organization.");
      return;
    }
    if (!formData.totalExperience) {
      setSubmitError("Please enter your Total Experience in years.");
      return;
    }
    if (!formData.relevantExperience) {
      setSubmitError("Please enter your Relevant Experience in stack.");
      return;
    }
    if (!formData.currentCtc) {
      setSubmitError(`Please enter your ${compensationUnit === "MONTH" ? "Current Rate (₹ / Mo)" : "Current CTC (₹ LPA)"}.`);
      return;
    }
    if (!formData.expectedCtc) {
      setSubmitError(`Please enter your ${compensationUnit === "MONTH" ? "Expected Rate (₹ / Mo)" : "Expected CTC (₹ LPA)"}.`);
      return;
    }
    if (!formData.currentLocation.trim()) {
      setSubmitError("Please enter your Current City.");
      return;
    }
    if (!formData.linkedinUrl.trim()) {
      setSubmitError("Please provide your LinkedIn profile URL.");
      return;
    }
    if (!resumeFile) {
      setSubmitError("Please attach your updated Resume / CV (PDF or DOC).");
      return;
    }

    const nameParts = trimmedName.split(/\s+/);
    const fName = nameParts[0] || trimmedName;
    const lName = nameParts.length > 1 ? nameParts.slice(1).join(" ") : "";

    setIsSubmitting(true);
    setSubmitError("");

    try {
      const data = new FormData();
      data.append("firstName", fName);
      data.append("lastName", lName);
      data.append("name", trimmedName);
      data.append("email", formData.email.trim());
      data.append("phone", activePhone.startsWith("+") ? activePhone : `+91 ${activePhone}`);
      data.append("country", "India");
      data.append("city", formData.currentLocation.trim() || "India");
      data.append("location", `${formData.currentLocation.trim() || "India"} (Preferred: ${formData.preferredLocations.join(", ") || "Open"})`);
      data.append("experience", `${formData.totalExperience} Years (Relevant: ${formData.relevantExperience || "N/A"})`);
      data.append("workAuthorization", "Indian Citizen / Work Permit");
      data.append("position", job.title || "Technical Professional");
      data.append("jobCode", job.jobCode || job.cleanJobCode || "IND-OPEN");
      data.append("jobId", job.id || "");
      data.append("enfyJobId", job.enfyJobId || job.slug || job.id || "");
      data.append("jobSlug", job.slug || job.jobSlug || job.enfyJobId || job.id || "");
      data.append("totalExperienceYears", formData.totalExperience || "");
      data.append("relevantExperienceYears", formData.relevantExperience || formData.totalExperience || "");
      data.append("currentCompany", formData.currentCompany || "Not Specified");
      data.append("preferredLocations", formData.preferredLocations.join(",") || formData.currentLocation || "India");
      data.append("division", "india");
      data.append("compensationInputUnit", compensationUnit);
      if (isContractRole) {
        data.append("contractDuration", formData.contractDuration);
        data.append("contractType", formData.contractType);
      }
      data.append("noticePeriod", formData.noticePeriod + (formData.lastWorkingDay ? ` (LWD: ${formData.lastWorkingDay})` : ""));
      data.append("currentCtc", formData.currentCtc ? (compensationUnit === "MONTH" ? `₹${formData.currentCtc}/Mo` : `₹${formData.currentCtc} LPA`) : "Not Disclosed");
      let rawLinkedin = formData.linkedinUrl.trim();
      if (rawLinkedin) {
        if (!/^https?:\/\//i.test(rawLinkedin)) {
          rawLinkedin = `https://${rawLinkedin}`;
        }
        rawLinkedin = rawLinkedin.replace(/^http:\/\//i, "https://");
        rawLinkedin = rawLinkedin.replace(/^https:\/\/([a-z0-9_-]+\.)?linkedin\.com/i, "https://www.linkedin.com");
      }
      data.append("linkedin", rawLinkedin);
      data.append("message", formData.message.trim() || `Applied for ${job.title} (${job.jobCode}).${isContractRole ? ` | Preferred contract duration: ${formData.contractDuration} (${formData.contractType})` : ""}`);
      data.append("resume", resumeFile);

      const res = await fetch("/api/career/apply", {
        method: "POST",
        body: data,
      });

      const resData = await res.json();
      if (!res.ok || !resData.success) {
        throw new Error(resData.error || resData.message || "Failed to submit application");
      }

      setSubmitSuccess(true);
    } catch (err) {
      console.error("[IndiaStaffingApply] Submission error:", err);
      setSubmitError(err.message || "Submission failed. Please check your connection and retry.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const targetApplyUrl = `/career/${encodeURIComponent(job.cleanJobCode || (job.jobCode || "").replace(/\s+/g, "") || job.id)}?apply=true`;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      className={`india-modal-backdrop ${isMaximized ? "maximized-mode" : ""}`}
    >
      <div className={`india-modal-container ${isMaximized ? "is-maximized" : ""}`} onClick={(e) => e.stopPropagation()}>
        {/* Header Banner */}
        <div className="india-modal-header">
          <div className="india-header-content">
            <div className="india-header-badges">
              <span className="india-badge-pill">
                <i className="fa-regular fa-building-flag" style={{ fontSize: "11px" }}></i>
                <span>India Roles</span>
              </span>
              <span className="india-badge-pill" style={{ background: (isContractRole || compensationUnit === "MONTH") ? "rgba(245, 158, 11, 0.3)" : "rgba(34, 197, 94, 0.3)" }}>
                <i className={(isContractRole || compensationUnit === "MONTH") ? "fa-regular fa-handshake" : "fa-regular fa-briefcase"} style={{ fontSize: "11px" }}></i>
                <span>{(isContractRole || compensationUnit === "MONTH") ? "Contract / C2H" : (job.jobType || "Direct Hire")}</span>
              </span>
              <span className="india-badge-code">
                Job Code: {job.jobCode || job.cleanJobCode || "ENFY-IND-GEN"}
              </span>
            </div>

            <h2 className="india-modal-title">{job.title}</h2>

            <div className="india-modal-meta">
              <span className="meta-item">
                <i className="fa-regular fa-location-dot" style={{ fontSize: "12px" }}></i>
                <span>{job.location || "India / Pan-India"}</span>
              </span>
              {job.salaryRange && (
                <span className="meta-item">
                  <i className="fa-solid fa-indian-rupee-sign" style={{ fontSize: "11px" }}></i>
                  <span>{job.salaryRange}</span>
                </span>
              )}
              {job.noticePeriod && (
                <span className="meta-item">
                  <i className="fa-regular fa-clock" style={{ fontSize: "11px" }}></i>
                  <span>{job.noticePeriod}</span>
                </span>
              )}
            </div>
          </div>

          {/* Action buttons on top-right */}
          <div className="india-header-actions">
            {!isDedicatedTab ? (
              <a
                href={targetApplyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="india-header-action-btn"
                title="Open application in a dedicated new tab"
              >
                <i className="fa-solid fa-arrow-up-right-from-square" style={{ fontSize: "11px" }}></i>
                <span className="india-action-text">New Tab</span>
              </a>
            ) : (
              <a
                href={`/career/${encodeURIComponent(job.cleanJobCode || (job.jobCode || "").replace(/\s+/g, "") || job.id)}`}
                className="india-header-action-btn"
                title="View full job description"
              >
                <i className="fa-solid fa-arrow-left" style={{ fontSize: "11px" }}></i>
                <span className="india-action-text">Job Details</span>
              </a>
            )}

            <button
              type="button"
              onClick={() => setIsMaximized((prev) => !prev)}
              className="india-header-action-btn"
              title={isMaximized ? "Restore window size" : "Expand to Full Screen"}
            >
              <i className={isMaximized ? "fa-solid fa-compress" : "fa-solid fa-expand"} style={{ fontSize: "11px" }}></i>
              <span className="india-action-text">{isMaximized ? "Restore" : "Expand"}</span>
            </button>

            <button
              type="button"
              onClick={handleClose}
              aria-label="Close dialog"
              className="india-modal-close"
              title="Close dialog"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Switch Track Banner (if user wants US / Global) */}
        {onSwitchTrack && (
          <div className="india-switch-track-bar">
            <span>Looking for US or Global opportunities instead?</span>
            <button
              type="button"
              onClick={() => {
                onClose();
                onSwitchTrack("global");
              }}
              className="india-switch-btn"
            >
              Switch to US & Global Form ↗
            </button>
          </div>
        )}

        {/* Content Body */}
        <div className="india-modal-body">
          {submitSuccess ? (
            <div className="india-success-box">
              <div className="india-success-check">✓</div>
              <h3 className="india-success-title">Application Successfully Submitted!</h3>
              <p className="india-success-desc">
                Thank you, <strong style={{ color: "#0f172a" }}>{formData.fullName.trim() || [formData.firstName, formData.lastName].filter(Boolean).join(" ") || "Candidate"}</strong>. Your candidate profile for{" "}
                <strong style={{ color: "#0f172a" }}>{job.title}</strong> has been routed to our India Talent Acquisition team.
                We review applications within <strong>24–48 hours</strong>.
              </p>
              <button
                onClick={onClose}
                className="india-success-btn"
              >
                Done / Back to Jobs
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              {submitError && (
                <div className="india-error-box">
                  <span style={{ fontSize: "16px", flexShrink: 0 }}>⚠️</span>
                  <span>{submitError}</span>
                </div>
              )}

              {/* Step 1: Personal Information */}
              <div className="india-form-section">
                <div className="india-section-header-clean">
                  <span className="india-section-icon">
                    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                      <circle cx="12" cy="7" r="4"></circle>
                    </svg>
                  </span>
                  <h4 className="india-section-title">Personal Information</h4>
                </div>

                <div className="india-grid-3">
                  <div className="india-field">
                    <label>
                      Full Name <span className="req-star">*</span>
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      required
                      placeholder="e.g. Rahul Sharma"
                      value={formData.fullName}
                      onChange={handleInputChange}
                    />
                  </div>

                  <div className="india-field">
                    <label>
                      Email Address <span className="req-star">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="e.g. rahul.sharma@example.com"
                      value={formData.email}
                      onChange={handleInputChange}
                    />
                  </div>

                  <div className="india-field">
                    <label>
                      Mobile Number <span className="req-star">*</span>
                    </label>
                    <div className="india-phone-box">
                      <PhoneInput
                        international
                        defaultCountry="IN"
                        country={phoneCountry}
                        onCountryChange={(c) => {
                          if (c) setPhoneCountry(c);
                        }}
                        value={phone}
                        onChange={(val) => {
                          setPhone(val || "");
                          setFormData((prev) => ({ ...prev, phone: val || "" }));
                          if (submitError) setSubmitError("");
                        }}
                        placeholder="e.g. 98765 43210"
                        className="india-phone-input-field"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Step 2: Experience & Compensation */}
              <div className="india-form-section">
                <div className="india-section-header-clean">
                  <span className="india-section-icon">
                    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
                      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
                    </svg>
                  </span>
                  <h4 className="india-section-title">
                    {isContractRole || compensationUnit === "MONTH"
                      ? "Professional Background & Contract Compensation"
                      : "Professional Background & Compensation"}
                  </h4>
                  <div className="india-unit-toggle" style={{ marginLeft: "auto" }}>
                    <span className="unit-toggle-label">Pay Unit:</span>
                    <button
                      type="button"
                      onClick={() => setCompensationUnit("MONTH")}
                      className={`unit-pill ${compensationUnit === "MONTH" ? "active" : ""}`}
                    >
                      ₹ / Month
                    </button>
                    <button
                      type="button"
                      onClick={() => setCompensationUnit("LPA")}
                      className={`unit-pill ${compensationUnit === "LPA" ? "active" : ""}`}
                    >
                      ₹ LPA (Annual)
                    </button>
                  </div>
                </div>

                <div className="india-grid-notice" style={{ marginBottom: "14px" }}>
                  <div className="india-field" style={{ gridColumn: "span 2" }}>
                    <label>
                      Current Employer / Organization <span className="req-star">*</span>
                    </label>
                    <input
                      type="text"
                      name="currentCompany"
                      required
                      placeholder="e.g. Infosys / TCS / Wipro / Tech Mahindra / Product Co"
                      value={formData.currentCompany}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>

                <div className="india-grid-4">
                  <div className="india-field">
                    <label>
                      Total Experience (Yrs) <span className="req-star">*</span>
                    </label>
                    <input
                      type="number"
                      step="0.5"
                      min="0"
                      max="35"
                      name="totalExperience"
                      required
                      placeholder="e.g. 5.5"
                      value={formData.totalExperience}
                      onChange={handleInputChange}
                    />
                  </div>

                  <div className="india-field">
                    <label>
                      Relevant Exp in Stack <span className="req-star">*</span>
                    </label>
                    <input
                      type="number"
                      step="0.5"
                      min="0"
                      max="35"
                      name="relevantExperience"
                      required
                      placeholder="e.g. 4.0"
                      value={formData.relevantExperience}
                      onChange={handleInputChange}
                    />
                  </div>

                  <div className="india-field">
                    <label>
                      {compensationUnit === "MONTH" ? "Current Rate (₹ / Mo)" : "Current CTC (₹ LPA)"}{" "}
                      <span className="req-star">*</span>
                    </label>
                    <input
                      type="number"
                      step={compensationUnit === "MONTH" ? "1000" : "0.5"}
                      name="currentCtc"
                      required
                      placeholder={compensationUnit === "MONTH" ? "e.g. 85000" : "e.g. 18.0"}
                      value={formData.currentCtc}
                      onChange={handleInputChange}
                    />
                  </div>

                  <div className="india-field">
                    <label>
                      {compensationUnit === "MONTH" ? "Expected Rate (₹ / Mo)" : "Expected CTC (₹ LPA)"}{" "}
                      <span className="req-star">*</span>
                    </label>
                    <input
                      type="number"
                      step={compensationUnit === "MONTH" ? "1000" : "0.5"}
                      name="expectedCtc"
                      required
                      placeholder={compensationUnit === "MONTH" ? "e.g. 95000" : "e.g. 25.0"}
                      value={formData.expectedCtc}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>

                {/* Additional Contract-Specific Options */}
                {(isContractRole || compensationUnit === "MONTH") && (
                  <div className="india-grid-notice" style={{ marginTop: "14px", paddingTop: "14px", borderTop: "1px dashed #e2e8f0" }}>
                    <div className="india-field">
                      <label>Available for Contract Duration</label>
                      <select
                        name="contractDuration"
                        value={formData.contractDuration}
                        onChange={handleInputChange}
                      >
                        <option value="3-6 Months">3–6 Months</option>
                        <option value="6-12 Months">6–12 Months</option>
                        <option value="12+ Months / Long Term">12+ Months / Long-Term</option>
                        <option value="Open to Any Contract Duration">Open to Any Contract Duration</option>
                      </select>
                    </div>

                    <div className="india-field">
                      <label>Engagement / Payroll Model</label>
                      <select
                        name="contractType"
                        value={formData.contractType}
                        onChange={handleInputChange}
                      >
                        <option value="Direct Contract (Payroll)">Direct Contract (Payroll)</option>
                        <option value="C2C / Agency (Corp-to-Corp)">C2C / Agency (Corp-to-Corp)</option>
                        <option value="Independent Consultant / Freelancer">Independent Consultant / Freelancer</option>
                      </select>
                    </div>
                  </div>
                )}
              </div>

              {/* Step 3: Notice Period & Location */}
              <div className="india-form-section">
                <div className="india-section-header-clean">
                  <span className="india-section-icon">
                    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10"></circle>
                      <polyline points="12 6 12 12 16 14"></polyline>
                    </svg>
                  </span>
                  <h4 className="india-section-title">Notice Period & Mobility</h4>
                </div>
                <div className="india-grid-notice">
                  <div className="india-field">
                    <label>
                      Notice Period <span className="req-star">*</span>
                    </label>
                    <select
                      name="noticePeriod"
                      required
                      value={formData.noticePeriod}
                      onChange={handleInputChange}
                    >
                      {NOTICE_PERIOD_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {formData.noticePeriod.includes("Serving") && (
                    <div className="india-field">
                      <label>
                        Last Working Day (LWD) <span className="req-star">*</span>
                      </label>
                      <input
                        type="date"
                        name="lastWorkingDay"
                        required
                        value={formData.lastWorkingDay}
                        onChange={handleInputChange}
                      />
                    </div>
                  )}

                  <div className="india-field">
                    <label>
                      Current City <span className="req-star">*</span>
                    </label>
                    <input
                      type="text"
                      name="currentLocation"
                      required
                      placeholder="e.g. Bengaluru / Hyderabad / Pune / Delhi-NCR"
                      value={formData.currentLocation}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>

                {/* Preferred Locations Pills */}
                <div className="india-locations-wrapper">
                  <label className="india-sublabel">Preferred Work Location(s):</label>
                  <div className="india-pills-row">
                    {INDIAN_LOCATIONS.map((loc) => {
                      const isSelected = formData.preferredLocations.includes(loc);
                      return (
                        <button
                          type="button"
                          key={loc}
                          onClick={() => togglePreferredLocation(loc)}
                          className={`india-pill-btn ${isSelected ? "selected" : ""}`}
                        >
                          {isSelected ? `✓ ${loc}` : loc}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Step 4: Resume / CV Upload & Profile */}
              <div className="india-form-section">
                <div className="india-section-header-clean">
                  <span className="india-section-icon">
                    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                      <polyline points="14 2 14 8 20 8"></polyline>
                      <line x1="16" y1="13" x2="8" y2="13"></line>
                      <line x1="16" y1="17" x2="8" y2="17"></line>
                    </svg>
                  </span>
                  <h4 className="india-section-title">Resume & Profile Links</h4>
                </div>
                <div className="india-grid-resume">
                  <div className="india-field">
                    <label>
                      Upload Resume / CV (PDF or DOCX - max 8MB) <span className="req-star">*</span>
                    </label>
                    <div className="india-dropzone">
                      <input
                        type="file"
                        accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                        onChange={handleFileChange}
                        className="india-dropzone-input"
                      />
                      {resumeFile ? (
                        <div className="india-dropzone-file">
                          ✓ {resumeFile.name} ({(resumeFile.size / 1024 / 1024).toFixed(2)} MB)
                        </div>
                      ) : (
                        <div className="india-dropzone-prompt">
                          <div style={{ fontSize: "24px", marginBottom: "4px" }}>📄</div>
                          <div style={{ fontSize: "14px", fontWeight: 700, color: "#0284c7" }}>
                            Click or tap to upload resume
                          </div>
                          <div style={{ fontSize: "12px", color: "#94a3b8" }}>
                            Supported: PDF, DOCX (Max 8MB)
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="india-field-stack">
                    <div className="india-field">
                      <label>
                        LinkedIn / Portfolio URL <span className="req-star">*</span>
                      </label>
                      <input
                        type="url"
                        name="linkedinUrl"
                        required
                        placeholder="e.g. https://linkedin.com/in/rahul-sharma"
                        value={formData.linkedinUrl}
                        onChange={handleInputChange}
                      />
                    </div>
                    <div className="india-field">
                      <label>Brief Cover Note / Remarks (Optional)</label>
                      <input
                        type="text"
                        name="message"
                        placeholder="e.g. 5+ yrs in Java & Spring Boot, immediate joiner in Bengaluru"
                        value={formData.message}
                        onChange={handleInputChange}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Submit CTA */}
              <div className="india-modal-footer">
                <button
                  type="button"
                  onClick={onClose}
                  className="india-footer-btn-cancel"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="india-footer-btn-submit"
                >
                  {isSubmitting ? "Submitting Application..." : "Submit Application ➔"}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>

      <style jsx>{`
        .india-modal-backdrop {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          width: 100vw;
          height: 100vh;
          background-color: rgba(5, 8, 22, 0.94);
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          z-index: 999999;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          box-sizing: border-box;
          overflow-y: auto;
          -webkit-overflow-scrolling: touch;
          font-family: var(--tj-ff-body, "Mona Sans", sans-serif);
          animation: modalFade 0.2s ease-out;
        }

        .india-modal-backdrop.maximized-mode {
          padding: 0;
        }

        .india-modal-container {
          background-color: #ffffff;
          border-radius: 20px;
          width: 100%;
          max-width: 840px;
          max-height: calc(100vh - 40px);
          height: auto;
          display: flex;
          flex-direction: column;
          box-shadow: 0 25px 65px -15px rgba(0, 0, 0, 0.65);
          border: 1px solid rgba(255, 255, 255, 0.15);
          overflow: hidden;
          animation: modalPop 0.2s cubic-bezier(0.16, 1, 0.3, 1);
          transition: all 0.2s ease-in-out;
          margin: auto;
          position: relative;
        }

        .india-modal-container.is-maximized {
          max-width: 100vw;
          width: 100vw;
          height: 100vh;
          max-height: 100vh;
          border-radius: 0;
          border: none;
        }

        .india-modal-header {
          background: linear-gradient(135deg, rgb(14, 14, 41) 0%, #1e1e4a 60%, #0f172a 100%);
          color: #ffffff;
          padding: 22px 28px;
          position: relative;
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 16px;
          flex-shrink: 0;
        }

        .india-header-content {
          flex: 1;
          min-width: 0;
        }

        .india-header-badges {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 6px;
          flex-wrap: wrap;
        }

        .india-badge-pill {
          font-size: 11px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          background: rgba(255, 255, 255, 0.2);
          padding: 3px 10px;
          border-radius: 999px;
          display: inline-flex;
          align-items: center;
          gap: 5px;
        }

        .india-badge-code {
          font-size: 12px;
          opacity: 0.85;
          font-weight: 600;
        }

        .india-header-actions {
          display: flex;
          align-items: center;
          gap: 8px;
          flex-shrink: 0;
        }

        .india-header-action-btn {
          background: rgba(255, 255, 255, 0.15);
          border: 1px solid rgba(255, 255, 255, 0.25);
          color: #ffffff;
          padding: 7px 12px;
          border-radius: 8px;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 12px;
          font-weight: 700;
          text-decoration: none;
          transition: all 0.15s ease;
          line-height: 1;
        }

        .india-header-action-btn:hover {
          background: rgba(255, 255, 255, 0.3);
          border-color: rgba(255, 255, 255, 0.45);
          color: #ffffff;
        }

        .india-action-text {
          display: inline-block;
        }

        .india-modal-title {
          font-size: 21px;
          font-weight: 800;
          margin: 0 0 6px 0;
          letter-spacing: -0.01em;
          color: #ffffff;
          line-height: 1.3;
          word-break: break-word;
        }

        .india-modal-meta {
          font-size: 13px;
          opacity: 0.9;
          display: flex;
          align-items: center;
          gap: 12px;
          flex-wrap: wrap;
        }

        .meta-item {
          display: inline-flex;
          align-items: center;
          gap: 5px;
        }

        .india-modal-close {
          background: rgba(255, 255, 255, 0.15);
          border: 1px solid rgba(255, 255, 255, 0.25);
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

        .india-modal-close:hover {
          background: rgba(255, 255, 255, 0.3);
        }

        .india-section-header-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 10px;
          margin-bottom: 12px;
        }

        .india-unit-toggle {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          background: #f1f5f9;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          padding: 3px;
        }

        .unit-toggle-label {
          font-size: 11px;
          font-weight: 700;
          color: #64748b;
          text-transform: uppercase;
          margin-right: 4px;
          margin-left: 4px;
        }

        .unit-pill {
          background: transparent;
          border: none;
          padding: 4px 10px;
          border-radius: 6px;
          font-size: 12px;
          font-weight: 700;
          color: #475569;
          cursor: pointer;
          transition: all 0.15s ease;
        }

        .unit-pill.active {
          background: #ffffff;
          color: #0f172a;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        }

        .india-switch-track-bar {
          background: #eff6ff;
          border-bottom: 1px solid #bfdbfe;
          padding: 8px 24px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 12.5px;
          color: #1e40af;
          flex-wrap: wrap;
          gap: 8px;
        }

        .india-switch-btn {
          background: transparent;
          border: none;
          color: #2563eb;
          font-weight: 700;
          font-size: 12.5px;
          cursor: pointer;
          text-decoration: underline;
          padding: 0;
        }

        .india-modal-body {
          padding: 24px 28px;
          overflow-y: auto;
          flex: 1 1 auto;
          min-height: 0;
          background-color: #ffffff;
          -webkit-overflow-scrolling: touch;
        }

        .india-form-section {
          margin-bottom: 26px;
        }

        .india-section-header-clean {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 16px;
          padding-bottom: 8px;
          border-bottom: 1px solid #f1f5f9;
        }

        .india-section-icon {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          color: #2563eb;
        }

        .india-section-title {
          font-size: 16px;
          font-weight: 700;
          color: #0f172a;
          margin: 0;
          letter-spacing: -0.01em;
        }

        .india-grid-2 {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 18px;
        }

        .india-grid-3 {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
        }

        .india-grid-4 {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 14px;
        }

        .india-grid-notice {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 16px;
          margin-bottom: 14px;
        }

        .india-grid-resume {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 16px;
        }

        .india-field-stack {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .india-field label {
          display: block;
          font-size: 13.5px;
          font-weight: 600;
          color: #0f172a;
          margin-bottom: 7px;
          line-height: 1.2;
        }

        .req-star {
          color: #ef4444;
          font-weight: 700;
          margin-left: 3px;
        }

        .india-field input,
        .india-field select {
          width: 100%;
          min-height: 46px;
          height: 46px;
          padding: 11px 16px;
          border-radius: 10px;
          border: 1px solid #e2e8f0;
          font-size: 14.5px;
          font-weight: 500;
          outline: none;
          background: #f8fafc;
          color: #0f172a;
          box-sizing: border-box;
          transition: all 0.15s ease-in-out;
          box-shadow: 0 1px 2px rgba(0, 0, 0, 0.02);
        }

        .india-field input::placeholder {
          color: #94a3b8;
          font-weight: 400;
        }

        .india-field input:hover,
        .india-field select:hover {
          border-color: #cbd5e1;
          background: #ffffff;
        }

        .india-field input:focus,
        .india-field select:focus {
          border-color: #2563eb;
          background: #ffffff;
          box-shadow: 0 0 0 3.5px rgba(37, 99, 235, 0.12);
        }

        .india-phone-box {
          width: 100%;
        }

        :global(.india-phone-input-field.PhoneInput) {
          display: flex !important;
          align-items: center !important;
          width: 100% !important;
          min-height: 46px !important;
          height: 46px !important;
          padding: 0 16px !important;
          border-radius: 10px !important;
          border: 1px solid #e2e8f0 !important;
          background: #f8fafc !important;
          color: #0f172a !important;
          box-sizing: border-box !important;
          transition: all 0.15s ease-in-out !important;
          box-shadow: 0 1px 2px rgba(0, 0, 0, 0.02) !important;
        }

        :global(.india-phone-input-field.PhoneInput:hover) {
          border-color: #cbd5e1 !important;
          background: #ffffff !important;
        }

        :global(.india-phone-input-field.PhoneInput:focus-within) {
          border-color: #2563eb !important;
          background: #ffffff !important;
          box-shadow: 0 0 0 3.5px rgba(37, 99, 235, 0.12) !important;
        }

        :global(.india-phone-input-field .PhoneInputCountry) {
          position: relative !important;
          display: flex !important;
          align-items: center !important;
          margin-right: 12px !important;
          cursor: pointer !important;
        }

        :global(.india-phone-input-field .PhoneInputCountrySelect) {
          position: absolute !important;
          top: 0 !important;
          left: 0 !important;
          height: 100% !important;
          width: 100% !important;
          z-index: 2 !important;
          border: 0 !important;
          opacity: 0 !important;
          cursor: pointer !important;
          font-size: 14.5px !important;
        }

        :global(.india-phone-input-field .PhoneInputCountryIcon) {
          width: 26px !important;
          height: 18px !important;
          box-shadow: 0 1px 2px rgba(0, 0, 0, 0.12) !important;
          display: flex !important;
          align-items: center !important;
          border-radius: 3px !important;
          overflow: hidden !important;
        }

        :global(.india-phone-input-field .PhoneInputCountryIcon--border) {
          box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.12) !important;
        }

        :global(.india-phone-input-field .PhoneInputCountryIconImg) {
          display: block !important;
          width: 100% !important;
          height: 100% !important;
        }

        :global(.india-phone-input-field .PhoneInputCountrySelectArrow) {
          display: block !important;
          content: '' !important;
          width: 0.35em !important;
          height: 0.35em !important;
          margin-left: 0.4rem !important;
          border-style: solid !important;
          border-color: #64748b !important;
          border-top-width: 0 !important;
          border-bottom-width: 1.5px !important;
          border-left-width: 0 !important;
          border-right-width: 1.5px !important;
          transform: rotate(45deg) !important;
          opacity: 0.8 !important;
        }

        :global(.india-phone-input-field .PhoneInputInput) {
          flex: 1 !important;
          min-width: 0 !important;
          height: 100% !important;
          border: none !important;
          outline: none !important;
          padding: 0 !important;
          font-size: 14.5px !important;
          font-weight: 500 !important;
          color: #0f172a !important;
          background: transparent !important;
          font-family: inherit !important;
          box-shadow: none !important;
        }

        :global(.india-phone-input-field .PhoneInputInput::placeholder) {
          color: #94a3b8 !important;
          font-weight: 400 !important;
        }

        :global(.india-phone-input-field .PhoneInputInput:focus) {
          outline: none !important;
          box-shadow: none !important;
          border: none !important;
        }

        .india-locations-wrapper {
          margin-top: 10px;
        }

        .india-sublabel {
          display: block;
          font-size: 12.5px;
          font-weight: 600;
          color: #64748b;
          margin-bottom: 8px;
        }

        .india-pills-row {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .india-pill-btn {
          min-height: 34px;
          padding: 6px 14px;
          border-radius: 20px;
          font-size: 12.5px;
          font-weight: 600;
          border: 1px solid #cbd5e1;
          background: #ffffff;
          color: #475569;
          cursor: pointer;
          transition: all 0.15s ease;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          touch-action: manipulation;
        }

        .india-pill-btn.selected {
          border-color: rgb(14, 14, 41);
          background: rgb(14, 14, 41);
          color: #ffffff;
        }

        .india-dropzone {
          border: 2px dashed #cbd5e1;
          border-radius: 10px;
          padding: 16px;
          text-align: center;
          background-color: #f8fafc;
          cursor: pointer;
          position: relative;
          min-height: 120px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-sizing: border-box;
        }

        .india-dropzone:hover {
          border-color: #38bdf8;
          background-color: #f0f9ff;
        }

        .india-dropzone-input {
          position: absolute;
          inset: 0;
          opacity: 0;
          cursor: pointer;
          width: 100%;
          height: 100%;
          z-index: 2;
        }

        .india-dropzone-file {
          color: #059669;
          font-weight: 700;
          font-size: 14px;
          word-break: break-all;
        }

        .india-dropzone-prompt {
          pointer-events: none;
        }

        .india-modal-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 18px;
          border-top: 1px solid #e2e8f0;
          margin-top: 10px;
        }

        .india-footer-btn-cancel {
          min-height: 42px;
          padding: 10px 22px;
          background: #f1f5f9;
          color: #475569;
          border: none;
          border-radius: 8px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.15s;
        }

        .india-footer-btn-cancel:hover {
          background: #e2e8f0;
        }

        .india-footer-btn-submit {
          min-height: 44px;
          padding: 11px 30px;
          background: linear-gradient(135deg, rgb(14, 14, 41) 0%, #1e1e4a 100%);
          color: #ffffff;
          border: none;
          border-radius: 8px;
          font-size: 14.5px;
          font-weight: 700;
          cursor: pointer;
          box-shadow: 0 4px 14px rgba(14, 14, 41, 0.35);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          transition: all 0.2s ease;
        }

        .india-footer-btn-submit:disabled {
          background: #94a3b8;
          cursor: not-allowed;
          box-shadow: none;
        }

        .india-error-box {
          background-color: #fef2f2;
          border: 1px solid #fecaca;
          color: #b91c1c;
          padding: 12px 16px;
          border-radius: 10px;
          font-size: 13.5px;
          margin-bottom: 20px;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .india-success-box {
          text-align: center;
          padding: 40px 10px;
        }

        .india-success-check {
          width: 68px;
          height: 68px;
          border-radius: 50%;
          background: #ecfdf5;
          border: 2px solid #a7f3d0;
          color: #059669;
          font-size: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 18px;
        }

        .india-success-title {
          font-size: 22px;
          font-weight: 800;
          color: #065f46;
          margin: 0 0 10px 0;
        }

        .india-success-desc {
          color: #475569;
          font-size: 15px;
          max-width: 520px;
          margin: 0 auto 24px;
          line-height: 1.6;
        }

        .india-success-btn {
          min-height: 44px;
          padding: 12px 36px;
          background: linear-gradient(135deg, #059669 0%, #10b981 100%);
          color: #ffffff;
          border: none;
          border-radius: 10px;
          font-weight: 700;
          font-size: 15px;
          cursor: pointer;
          box-shadow: 0 4px 14px rgba(16, 185, 129, 0.3);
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
            transform: scale(0.97) translateY(8px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }

        /* ── MOBILE OPTIMIZATION (< 768px) ── */
        @media (max-width: 768px) {
          .india-modal-backdrop {
            padding: 8px 6px;
            align-items: center;
          }

          .india-modal-container {
            border-radius: 16px;
            max-height: 94vh;
          }

          .india-modal-header {
            padding: 16px 18px;
          }

          .india-modal-title {
            font-size: 17.5px;
          }

          .india-modal-meta {
            font-size: 12px;
            gap: 8px;
          }

          .india-switch-track-bar {
            padding: 8px 16px;
            font-size: 12px;
          }

          .india-modal-body {
            padding: 16px 14px;
          }

          .india-grid-2,
          .india-grid-3 {
            grid-template-columns: 1fr;
            gap: 12px;
          }

          .india-grid-4 {
            grid-template-columns: repeat(2, 1fr);
            gap: 12px;
          }

          .india-grid-notice {
            grid-template-columns: 1fr;
            gap: 12px;
          }

          .india-grid-resume {
            grid-template-columns: 1fr;
            gap: 14px;
          }

          .india-dropzone {
            min-height: 105px;
            padding: 14px;
          }

          .india-field input,
          .india-field select {
            min-height: 44px;
            font-size: 15px;
          }

          .india-modal-footer {
            flex-direction: column-reverse;
            gap: 10px;
            padding-top: 14px;
          }

          .india-footer-btn-cancel,
          .india-footer-btn-submit {
            width: 100%;
            min-height: 46px;
          }

          .india-success-btn {
            width: 100%;
          }
        }

        @media (max-width: 480px) {
          .india-grid-4 {
            grid-template-columns: 1fr;
          }

          .india-pill-btn {
            min-height: 36px;
            padding: 8px 12px;
            font-size: 12px;
          }
        }
      `}</style>
    </div>,
    document.body
  );
}
