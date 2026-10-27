"use client";
import React, { useState } from "react";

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
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    currentLocation: "",
    preferredLocations: [],
    totalExperience: "",
    relevantExperience: "",
    currentCtc: "",
    expectedCtc: "",
    noticePeriod: "Immediate Joiner (0-7 Days)",
    lastWorkingDay: "",
    skills: (Array.isArray(job?.skills) ? job.skills.slice(0, 4).join(", ") : ""),
    linkedinUrl: "",
    message: "",
  });

  const [resumeFile, setResumeFile] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState("");

  if (!isOpen || !job) return null;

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

    if (file.size > 5 * 1024 * 1024) {
      setSubmitError("Resume file size exceeds 5MB limit. Please upload a smaller PDF or Word doc.");
      return;
    }
    const ext = file.name.split(".").pop().toLowerCase();
    if (!["pdf", "doc", "docx"].includes(ext)) {
      setSubmitError("Please upload a valid resume in PDF or DOC/DOCX format.");
      return;
    }
    setResumeFile(file);
    setSubmitError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.fullName.trim() || !formData.email.trim() || !formData.phone.trim()) {
      setSubmitError("Please fill in your Full Name, Email, and Contact Number.");
      return;
    }

    if (!resumeFile) {
      setSubmitError("Please attach your updated Resume / CV (PDF or DOC).");
      return;
    }

    setIsSubmitting(true);
    setSubmitError("");

    try {
      const data = new FormData();
      data.append("name", formData.fullName.trim());
      data.append("email", formData.email.trim());
      data.append("phone", formData.phone.trim().startsWith("+") ? formData.phone.trim() : `+91 ${formData.phone.trim()}`);
      data.append("country", "India");
      data.append("city", formData.currentLocation.trim() || "India");
      data.append("location", `${formData.currentLocation.trim() || "India"} (Preferred: ${formData.preferredLocations.join(", ") || "Open"})`);
      data.append("experience", `${formData.totalExperience} Years (Relevant: ${formData.relevantExperience || "N/A"})`);
      data.append("workAuthorization", "Indian Citizen / Work Permit");
      data.append("position", job.title || "Technical Professional");
      data.append("jobCode", job.jobCode || job.cleanJobCode || "IND-OPEN");
      data.append("division", "india");
      data.append("noticePeriod", formData.noticePeriod + (formData.lastWorkingDay ? ` (LWD: ${formData.lastWorkingDay})` : ""));
      data.append("currentCtc", formData.currentCtc ? `₹${formData.currentCtc} LPA` : "Not Disclosed");
      data.append("expectedCtc", formData.expectedCtc ? `₹${formData.expectedCtc} LPA` : "As per market standard");
      data.append("linkedin", formData.linkedinUrl.trim());
      data.append("message", formData.message.trim() || `Applied for ${job.title} (${job.jobCode}). Primary stack: ${formData.skills}`);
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

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="india-modal-backdrop"
      onClick={onClose}
    >
      <div className="india-modal-container" onClick={(e) => e.stopPropagation()}>
        {/* Header Banner */}
        <div className="india-modal-header">
          <div className="india-header-content">
            <div className="india-header-badges">
              <span className="india-badge-pill">
                <i className="fa-regular fa-building-flag" style={{ fontSize: "11px" }}></i>
                <span>India Roles</span>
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

          <button
            onClick={onClose}
            aria-label="Close dialog"
            className="india-modal-close"
          >
            ✕
          </button>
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
                Thank you, <strong style={{ color: "#0f172a" }}>{formData.fullName}</strong>. Your candidate profile for{" "}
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

              {/* Step 1: Candidate Basic Details */}
              <div className="india-form-section">
                <h4 className="india-section-heading">1. Contact Information</h4>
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
                      placeholder="rahul.sharma@example.com"
                      value={formData.email}
                      onChange={handleInputChange}
                    />
                  </div>

                  <div className="india-field">
                    <label>
                      Mobile Number (+91) <span className="req-star">*</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      placeholder="9876543210"
                      value={formData.phone}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>
              </div>

              {/* Step 2: Experience & CTC */}
              <div className="india-form-section">
                <h4 className="india-section-heading">
                  2. Professional Background & Compensation (₹ LPA)
                </h4>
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
                    <label>Relevant Exp in Stack</label>
                    <input
                      type="number"
                      step="0.5"
                      min="0"
                      max="35"
                      name="relevantExperience"
                      placeholder="e.g. 4.0"
                      value={formData.relevantExperience}
                      onChange={handleInputChange}
                    />
                  </div>

                  <div className="india-field">
                    <label>
                      Current CTC (₹ LPA) <span className="req-star">*</span>
                    </label>
                    <input
                      type="number"
                      step="0.5"
                      name="currentCtc"
                      required
                      placeholder="e.g. 18.0"
                      value={formData.currentCtc}
                      onChange={handleInputChange}
                    />
                  </div>

                  <div className="india-field">
                    <label>
                      Expected CTC (₹ LPA) <span className="req-star">*</span>
                    </label>
                    <input
                      type="number"
                      step="0.5"
                      name="expectedCtc"
                      required
                      placeholder="e.g. 25.0"
                      value={formData.expectedCtc}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>
              </div>

              {/* Step 3: Notice Period & Location */}
              <div className="india-form-section">
                <h4 className="india-section-heading">3. Notice Period & Mobility</h4>
                <div className="india-grid-notice">
                  <div className="india-field">
                    <label>
                      Notice Period <span className="req-star">*</span>
                    </label>
                    <select
                      name="noticePeriod"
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
                      placeholder="e.g. Bengaluru / Hyderabad / Pune"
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
                <h4 className="india-section-heading">4. Resume & Profile Links</h4>
                <div className="india-grid-resume">
                  <div className="india-field">
                    <label>
                      Upload Resume / CV (PDF, DOC, DOCX - max 5MB) <span className="req-star">*</span>
                    </label>
                    <div className="india-dropzone">
                      <input
                        type="file"
                        accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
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
                            Supported: PDF, DOCX (Max 5MB)
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="india-field-stack">
                    <div className="india-field">
                      <label>LinkedIn / Portfolio URL (Optional)</label>
                      <input
                        type="url"
                        name="linkedinUrl"
                        placeholder="https://linkedin.com/in/username"
                        value={formData.linkedinUrl}
                        onChange={handleInputChange}
                      />
                    </div>
                    <div className="india-field">
                      <label>Key Skills</label>
                      <input
                        type="text"
                        name="skills"
                        placeholder="e.g. React, Node.js, AWS, Kafka"
                        value={formData.skills}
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
          inset: 0;
          background-color: rgba(15, 23, 42, 0.78);
          backdrop-filter: blur(6px);
          z-index: 10000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 16px;
          overflow-y: auto;
          -webkit-overflow-scrolling: touch;
          font-family: var(--tj-ff-body, "Mona Sans", sans-serif);
          animation: modalFade 0.18s ease-out;
        }

        .india-modal-container {
          background-color: #ffffff;
          border-radius: 20px;
          width: 100%;
          max-width: 820px;
          max-height: 92vh;
          display: flex;
          flex-direction: column;
          box-shadow: 0 25px 65px -15px rgba(0, 0, 0, 0.45);
          border: 1px solid #e2e8f0;
          overflow: hidden;
          animation: modalPop 0.2s cubic-bezier(0.16, 1, 0.3, 1);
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

        .india-modal-close:hover {
          background: rgba(255, 255, 255, 0.3);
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
          flex: 1;
          background-color: #ffffff;
          -webkit-overflow-scrolling: touch;
        }

        .india-form-section {
          margin-bottom: 22px;
        }

        .india-section-heading {
          font-size: 13.5px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: rgb(14, 14, 41);
          margin: 0 0 12px 0;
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
          font-size: 13px;
          font-weight: 600;
          color: #334155;
          margin-bottom: 6px;
        }

        .req-star {
          color: #ef4444;
          font-weight: 700;
        }

        .india-field input,
        .india-field select {
          width: 100%;
          min-height: 42px;
          padding: 9px 13px;
          border-radius: 8px;
          border: 1px solid #cbd5e1;
          font-size: 14px;
          outline: none;
          background: #ffffff;
          color: #0f172a;
          box-sizing: border-box;
          transition: border-color 0.15s, box-shadow 0.15s;
        }

        .india-field input:focus,
        .india-field select:focus {
          border-color: rgb(14, 14, 41);
          box-shadow: 0 0 0 2px rgba(14, 14, 41, 0.15);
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
    </div>
  );
}
