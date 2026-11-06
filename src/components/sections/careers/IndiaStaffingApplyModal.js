"use client";
import React, { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";
import { getJobMinExperience } from "@/libs/experienceParser";
import TurnstileWidget from "@/components/shared/form/TurnstileWidget";
import { validatePhoneNumber, formatPhoneNumberE164 } from "@/libs/phoneValidator";

const validateLinkedinUrl = (url) => {
  if (!url || !url.trim()) {
    return "LinkedIn profile URL is required.";
  }
  const clean = url.trim();
  const linkedinPattern = /^(https?:\/\/)?(([\w-]+\.)?linkedin\.com\/(in|pub)\/[a-zA-Z0-9_\-%\/]+(\?[\w=&%-]*)?)$/i;
  if (!linkedinPattern.test(clean)) {
    return "Please enter a valid LinkedIn URL (e.g. https://www.linkedin.com/in/username).";
  }
  return "";
};

const validateEmail = (email) => {
  if (!email || !email.trim()) {
    return "Email address is required.";
  }
  const clean = email.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailPattern.test(clean)) {
    return "Please enter a valid email address (e.g. name@example.com).";
  }
  return "";
};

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
    job?.taxTerms?.toLowerCase().includes("contract") ||
    job?.payTerm?.toLowerCase().includes("month") ||
    job?.payTerm?.toLowerCase().includes("hour")
  );

  const minRequiredExp = getJobMinExperience(job);

  const [isMaximized, setIsMaximized] = useState(false);
  const [compensationUnit, setCompensationUnit] = useState(isContractRole ? "MONTH" : "LPA");

  // Keep compensation unit strictly in sync with the job type (Contract = MONTH only, Full Time = LPA default)
  useEffect(() => {
    if (isContractRole) {
      setCompensationUnit("MONTH");
    } else {
      setCompensationUnit("LPA");
    }
  }, [job?.id, isContractRole]);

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
  const [isDragging, setIsDragging] = useState(false);
  const [linkedinError, setLinkedinError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const fileInputRef = useRef(null);
  const turnstileRef = useRef(null);
  const modalBodyRef = useRef(null);
  const [turnstileToken, setTurnstileToken] = useState("");

  const totalExpNum = parseFloat(formData.totalExperience);
  const relExpNum = parseFloat(formData.relevantExperience);
  const hasTotalExp = formData.totalExperience !== "" && !isNaN(totalExpNum);
  const hasRelExp = formData.relevantExperience !== "" && !isNaN(relExpNum);

  const isRelExceedsTotal = hasTotalExp && hasRelExp && relExpNum > totalExpNum;
  const isRelBelowJdMin = minRequiredExp > 0 && hasRelExp && relExpNum < minRequiredExp;
  const isTotalBelowJdMin = minRequiredExp > 0 && hasTotalExp && totalExpNum < minRequiredExp;
  const isExpInvalid = isRelExceedsTotal || isRelBelowJdMin || isTotalBelowJdMin;

  useEffect(() => {
    if (isOpen) {
      if (modalBodyRef.current) {
        modalBodyRef.current.scrollTop = 0;
      }
      const t1 = setTimeout(() => {
        if (modalBodyRef.current) modalBodyRef.current.scrollTop = 0;
      }, 50);
      const t2 = setTimeout(() => {
        if (modalBodyRef.current) modalBodyRef.current.scrollTop = 0;
      }, 300);
      const origOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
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

  const processResumeFile = (file) => {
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

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      processResumeFile(file);
    }
  };

  const handleRemoveFile = () => {
    setResumeFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleEmailChange = (e) => {
    const val = e.target.value;
    setFormData((prev) => ({ ...prev, email: val }));
    if (emailError) {
      const err = validateEmail(val);
      setEmailError(err);
    }
    if (submitError) setSubmitError("");
  };

  const handleEmailBlur = (e) => {
    const err = validateEmail(e.target.value);
    setEmailError(err);
  };

  const handleLinkedinChange = (e) => {
    const val = e.target.value;
    setFormData((prev) => ({ ...prev, linkedinUrl: val }));
    if (linkedinError) {
      const err = validateLinkedinUrl(val);
      setLinkedinError(err);
    }
    if (submitError) setSubmitError("");
  };

  const handleLinkedinBlur = (e) => {
    const err = validateLinkedinUrl(e.target.value);
    setLinkedinError(err);
  };

  const handlePhoneKeyDown = (e) => {
    const allowedKeys = [
      "Backspace",
      "Delete",
      "Tab",
      "Escape",
      "Enter",
      "ArrowLeft",
      "ArrowRight",
      "ArrowUp",
      "ArrowDown",
      "Home",
      "End",
    ];
    if (allowedKeys.includes(e.key)) return;
    if (e.ctrlKey || e.metaKey) return; // Allow Ctrl+A, Ctrl+C, Ctrl+V
    // Only allow digits, spaces, plus, hyphens, and parentheses
    if (!/[\d\s\-\+\(\)]/.test(e.key)) {
      e.preventDefault();
    }
  };

  const handlePhoneChange = (val) => {
    const raw = val || "";
    setPhone(raw);
    if (phoneError) {
      const err = validatePhoneNumber(raw, phoneCountry);
      setPhoneError(err);
    }
    if (submitError) setSubmitError("");
  };

  const handlePhoneBlur = () => {
    const err = validatePhoneNumber(phone, phoneCountry);
    setPhoneError(err);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const trimmedName = (formData.fullName || "").trim();

    if (!trimmedName) {
      setSubmitError("Please fill in your Full Name.");
      return;
    }
    const emailValidationMsg = validateEmail(formData.email);
    if (emailValidationMsg) {
      setEmailError(emailValidationMsg);
      setSubmitError(emailValidationMsg);
      return;
    }
    const activePhone = (phone || formData.phone || "").trim();
    const phoneValidationMsg = validatePhoneNumber(activePhone, phoneCountry);
    if (phoneValidationMsg) {
      setPhoneError(phoneValidationMsg);
      setSubmitError(phoneValidationMsg);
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
    if (isRelBelowJdMin) {
      setSubmitError(`This role requires a minimum of ${minRequiredExp} years of relevant experience in this stack as specified in the Job Description. (You entered: ${relExpNum} yrs)`);
      return;
    }
    if (isTotalBelowJdMin) {
      setSubmitError(`This role requires a minimum of ${minRequiredExp} years of total experience as specified in the Job Description. (You entered: ${totalExpNum} yrs)`);
      return;
    }
    if (isRelExceedsTotal) {
      setSubmitError(`Relevant experience (${relExpNum} yrs) cannot exceed Total experience (${totalExpNum} yrs).`);
      return;
    }
    if (!formData.currentCtc) {
      setSubmitError(`Please enter your ${isContractRole || compensationUnit === "MONTH" ? "Current Rate (₹ / Mo)" : "Current CTC (₹ LPA)"}.`);
      return;
    }
    if (!formData.expectedCtc) {
      setSubmitError(`Please enter your ${isContractRole || compensationUnit === "MONTH" ? "Expected Rate (₹ / Mo)" : "Expected CTC (₹ LPA)"}.`);
      return;
    }
    if (!formData.currentLocation.trim()) {
      setSubmitError("Please enter your Current City.");
      return;
    }
    
    // Strict LinkedIn profile validation
    const linkedInValidationMsg = validateLinkedinUrl(formData.linkedinUrl);
    if (linkedInValidationMsg) {
      setLinkedinError(linkedInValidationMsg);
      setSubmitError(linkedInValidationMsg);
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
      data.append("phone", formatPhoneNumberE164(activePhone, phoneCountry));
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
      data.append("jdMinExperience", String(minRequiredExp || 0));
      data.append("currentCompany", formData.currentCompany || "Not Specified");
      data.append("preferredLocations", formData.preferredLocations.join(",") || formData.currentLocation || "India");
      data.append("division", "india");
      data.append("compensationInputUnit", isContractRole ? "MONTH" : compensationUnit);
      if (isContractRole) {
        data.append("contractDuration", formData.contractDuration);
        data.append("contractType", formData.contractType);
      }
      data.append("noticePeriod", formData.noticePeriod + (formData.lastWorkingDay ? ` (LWD: ${formData.lastWorkingDay})` : ""));
      data.append("currentCtc", formData.currentCtc ? ((isContractRole || compensationUnit === "MONTH") ? `₹${formData.currentCtc}/Mo` : `₹${formData.currentCtc} LPA`) : "Not Disclosed");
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
      if (turnstileToken) {
        data.append("cf-turnstile-response", turnstileToken);
      }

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
      turnstileRef.current?.reset();
      setTurnstileToken("");
    } finally {
      setIsSubmitting(false);
    }
  };

  const targetApplyUrl = `/career/${encodeURIComponent(job.cleanJobCode || (job.jobCode || "").replace(/\s+/g, "") || job.id)}?apply=true`;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      className="ceipal-modal-backdrop"
    >
      <div className={`ceipal-modal-container ${isMaximized ? "is-maximized" : ""}`} onClick={(e) => e.stopPropagation()}>
        {/* ── Modal Header (Clean White Ceipal Style with Controls) ── */}
        <div className="ceipal-modal-header">
          <h3 className="ceipal-modal-title">
            Apply for {job.title}
          </h3>
          <div className="ceipal-header-actions">
            {!isDedicatedTab && (
              <a
                href={targetApplyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ceipal-header-action-btn"
                title="Open application in a dedicated new tab"
              >
                <i className="fa-solid fa-arrow-up-right-from-square" style={{ fontSize: "11px" }}></i>
                <span>New Tab</span>
              </a>
            )}
            <button
              type="button"
              onClick={() => setIsMaximized((prev) => !prev)}
              className="ceipal-header-action-btn"
              title={isMaximized ? "Restore window size" : "Expand to Full Screen"}
            >
              <i className={isMaximized ? "fa-solid fa-compress" : "fa-solid fa-expand"} style={{ fontSize: "11px" }}></i>
              <span>{isMaximized ? "Restore" : "Expand"}</span>
            </button>
            <button
              type="button"
              className="ceipal-modal-close"
              onClick={handleClose}
              aria-label="Close dialog"
            >
              ✕
            </button>
          </div>
        </div>

        {/* ── Switch Track Bar ── */}
        {onSwitchTrack && (
          <div className="ceipal-switch-track-bar">
            <span>Looking for US or Global opportunities instead?</span>
            <button
              type="button"
              onClick={() => {
                handleClose();
                onSwitchTrack("global");
              }}
              className="ceipal-switch-btn"
            >
              Switch to US & Global Form ↗
            </button>
          </div>
        )}

        {/* ── Modal Body ── */}
        <div className="ceipal-modal-body" ref={modalBodyRef}>
          {submitSuccess ? (
            <div className="ceipal-success-box">
              <div className="ceipal-success-icon">✓</div>
              <h4>Application Submitted Successfully!</h4>
              <p>
                Thank you, <strong>{formData.fullName.trim() || [formData.firstName, formData.lastName].filter(Boolean).join(" ") || "Candidate"}</strong>.
                Your candidate profile for <strong>{job.title}</strong> has been routed to our India Talent Acquisition team.
                We review applications within <strong>24–48 hours</strong>.
              </p>
              {formData.email && (
                <div className="ceipal-email-notice">
                  <span className="ceipal-email-notice-icon">
                    <i className="fa-regular fa-envelope"></i>
                  </span>
                  <span>
                    A confirmation email has been dispatched to <strong>{formData.email}</strong>.
                    Please check your inbox (and spam folder).
                  </span>
                </div>
              )}
              <button type="button" className="ceipal-btn-apply" onClick={handleClose}>
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              {submitError && (
                <div className="ceipal-error-alert">
                  <span style={{ fontSize: "15px", flexShrink: 0 }}>⚠️</span>
                  <span>{submitError}</span>
                </div>
              )}

              {/* 3-Column Responsive Grid matching 1st Screenshot */}
              <div className="ceipal-form-grid">
                {/* Row 1 */}
                <div className="ceipal-field-group">
                  <label>
                    Email <span className="req-star">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleEmailChange}
                    onBlur={handleEmailBlur}
                    style={
                      emailError
                        ? { borderColor: "#ef4444", backgroundColor: "#fef2f2" }
                        : undefined
                    }
                  />
                  {emailError && (
                    <div style={{ fontSize: "11.5px", color: "#dc2626", marginTop: "4px", fontWeight: 600 }}>
                      ⚠️ {emailError}
                    </div>
                  )}
                </div>

                <div className="ceipal-field-group">
                  <label>
                    Full Name <span className="req-star">*</span>
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    required
                    placeholder="Full Name"
                    value={formData.fullName}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="ceipal-field-group">
                  <label>
                    Mobile Number <span className="req-star">*</span>
                  </label>
                  <div className="ceipal-phone-box">
                    <PhoneInput
                      international
                      defaultCountry="IN"
                      country={phoneCountry}
                      onCountryChange={(c) => {
                        if (c) {
                          setPhoneCountry(c);
                          if (phone) {
                            const err = validatePhoneNumber(phone, c);
                            setPhoneError(err);
                          }
                        }
                      }}
                      value={phone}
                      onChange={handlePhoneChange}
                      onBlur={handlePhoneBlur}
                      onKeyDown={handlePhoneKeyDown}
                      placeholder="10-digit mobile number"
                      className={`ceipal-phone-input-field ${phoneError ? "has-error" : ""}`}
                    />
                    {phoneError && (
                      <div style={{ fontSize: "11.5px", color: "#dc2626", marginTop: "4px", fontWeight: 600 }}>
                        ⚠️ {phoneError}
                      </div>
                    )}
                  </div>
                </div>

                {/* Row 2 */}
                <div className="ceipal-field-group">
                  <label>
                    Current Employer / Organization <span className="req-star">*</span>
                  </label>
                  <input
                    type="text"
                    name="currentCompany"
                    required
                    placeholder="Current Employer"
                    value={formData.currentCompany}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="ceipal-field-group">
                  <label>
                    Total Experience (Yrs) <span className="req-star">*</span>
                    {minRequiredExp > 0 && (
                      <span className="ceipal-jd-min-pill">
                        Min {minRequiredExp} Yrs (JD)
                      </span>
                    )}
                  </label>
                  <input
                    type="number"
                    step="0.5"
                    min={minRequiredExp > 0 ? minRequiredExp : 0}
                    max="35"
                    name="totalExperience"
                    required
                    placeholder={`e.g. ${minRequiredExp > 0 ? (minRequiredExp + 1).toFixed(1) : "5.0"}`}
                    value={formData.totalExperience}
                    onChange={handleInputChange}
                    style={
                      isTotalBelowJdMin
                        ? { borderColor: "#ef4444", backgroundColor: "#fef2f2" }
                        : undefined
                    }
                  />
                  {isTotalBelowJdMin && (
                    <div style={{ fontSize: "11.5px", color: "#dc2626", marginTop: "4px", fontWeight: 600 }}>
                      ⚠️ Total experience ({totalExpNum} yrs) is below JD requirement (min {minRequiredExp} yrs)
                    </div>
                  )}
                </div>

                <div className="ceipal-field-group">
                  <label>
                    Relevant Exp in Stack <span className="req-star">*</span>
                    {minRequiredExp > 0 && (
                      <span className="ceipal-jd-min-pill">
                        Min {minRequiredExp} Yrs (JD)
                      </span>
                    )}
                  </label>
                  <input
                    type="number"
                    step="0.5"
                    min={minRequiredExp > 0 ? minRequiredExp : 0}
                    max={formData.totalExperience || "35"}
                    name="relevantExperience"
                    required
                    placeholder={`e.g. ${minRequiredExp > 0 ? minRequiredExp.toFixed(1) : "4.0"}`}
                    value={formData.relevantExperience}
                    onChange={handleInputChange}
                    style={
                      isRelBelowJdMin || isRelExceedsTotal
                        ? { borderColor: "#ef4444", backgroundColor: "#fef2f2" }
                        : undefined
                    }
                  />
                  {isRelBelowJdMin && (
                    <div style={{ fontSize: "11.5px", color: "#dc2626", marginTop: "4px", fontWeight: 600 }}>
                      ⚠️ Minimum {minRequiredExp} years relevant experience required as per JD (You entered: {relExpNum} yrs)
                    </div>
                  )}
                  {isRelExceedsTotal && (
                    <div style={{ fontSize: "11.5px", color: "#dc2626", marginTop: "4px", fontWeight: 600 }}>
                      ⚠️ Relevant exp ({relExpNum} yrs) cannot exceed total exp ({totalExpNum} yrs)
                    </div>
                  )}
                </div>

                {/* Row 3 */}
                <div className="ceipal-field-group">
                  <label>
                    {isContractRole || compensationUnit === "MONTH" ? "Current Rate (₹ / Mo)" : "Current CTC (₹ LPA)"}{" "}
                    <span className="req-star">*</span>
                  </label>
                  <input
                    type="number"
                    min="0"
                    step={isContractRole || compensationUnit === "MONTH" ? "1000" : "0.5"}
                    name="currentCtc"
                    required
                    placeholder={isContractRole || compensationUnit === "MONTH" ? "e.g. 85000" : "e.g. 18.0"}
                    value={formData.currentCtc}
                    onChange={handleInputChange}
                    onKeyDown={(e) => {
                      if (["-", "+", "e", "E"].includes(e.key)) e.preventDefault();
                    }}
                  />
                </div>

                <div className="ceipal-field-group">
                  <label>
                    {isContractRole || compensationUnit === "MONTH" ? "Expected Rate (₹ / Mo)" : "Expected CTC (₹ LPA)"}{" "}
                    <span className="req-star">*</span>
                  </label>
                  <input
                    type="number"
                    min="0"
                    step={isContractRole || compensationUnit === "MONTH" ? "1000" : "0.5"}
                    name="expectedCtc"
                    required
                    placeholder={isContractRole || compensationUnit === "MONTH" ? "e.g. 95000" : "e.g. 25.0"}
                    value={formData.expectedCtc}
                    onChange={handleInputChange}
                    onKeyDown={(e) => {
                      if (["-", "+", "e", "E"].includes(e.key)) e.preventDefault();
                    }}
                  />
                </div>

                {/* Contract roles: Do not display LPA option at all! */}
                {isContractRole ? (
                  <div className="ceipal-field-group">
                    <label>Contract Pay Model</label>
                    <div className="ceipal-contract-badge">
                      <i className="fa-solid fa-file-contract" style={{ marginRight: "6px", color: "#2563eb" }}></i>
                      Monthly Billing (₹ / Month)
                    </div>
                  </div>
                ) : (
                  <div className="ceipal-field-group">
                    <label>Pay Unit</label>
                    <div className="ceipal-unit-pills-row">
                      <button
                        type="button"
                        onClick={() => setCompensationUnit("LPA")}
                        className={`ceipal-unit-pill ${compensationUnit === "LPA" ? "active" : ""}`}
                      >
                        ₹ LPA (Annual)
                      </button>
                      <button
                        type="button"
                        onClick={() => setCompensationUnit("MONTH")}
                        className={`ceipal-unit-pill ${compensationUnit === "MONTH" ? "active" : ""}`}
                      >
                        ₹ / Month
                      </button>
                    </div>
                  </div>
                )}

                {/* Row 4 */}
                <div className="ceipal-field-group">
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
                  <div className="ceipal-field-group">
                    <label>
                      Last Working Day (LWD) <span className="req-star">*</span>
                    </label>
                    <input
                      type="date"
                      name="lastWorkingDay"
                      required
                      min={new Date().toISOString().split("T")[0]}
                      value={formData.lastWorkingDay}
                      onChange={handleInputChange}
                    />
                  </div>
                )}

                <div className="ceipal-field-group">
                  <label>
                    Current City <span className="req-star">*</span>
                  </label>
                  <input
                    type="text"
                    name="currentLocation"
                    required
                    placeholder="City (e.g. Bengaluru / Pune)"
                    value={formData.currentLocation}
                    onChange={handleInputChange}
                  />
                </div>

                {/* Row 5 */}
                <div className="ceipal-field-group">
                  <label>
                    LinkedIn / Portfolio URL <span className="req-star">*</span>
                  </label>
                  <input
                    type="url"
                    name="linkedinUrl"
                    required
                    placeholder="e.g. https://linkedin.com/in/username"
                    value={formData.linkedinUrl}
                    onChange={handleLinkedinChange}
                    onBlur={handleLinkedinBlur}
                    style={
                      linkedinError
                        ? { borderColor: "#ef4444", backgroundColor: "#fef2f2" }
                        : undefined
                    }
                  />
                  {linkedinError && (
                    <div style={{ fontSize: "11.5px", color: "#dc2626", marginTop: "4px", fontWeight: 600 }}>
                      ⚠️ {linkedinError}
                    </div>
                  )}
                </div>

                <div className="ceipal-field-group" style={{ gridColumn: formData.noticePeriod.includes("Serving") ? "span 1" : "span 2" }}>
                  <label>Brief Cover Note / Remarks (Optional)</label>
                  <input
                    type="text"
                    name="message"
                    placeholder="e.g. 5+ yrs in Java & Spring Boot, immediate joiner"
                    value={formData.message}
                    onChange={handleInputChange}
                  />
                </div>

                {/* Additional Contract-Specific Options */}
                {(isContractRole || compensationUnit === "MONTH") && (
                  <>
                    <div className="ceipal-field-group">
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

                    <div className="ceipal-field-group">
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
                  </>
                )}

                {/* Preferred Locations Row */}
                <div className="ceipal-field-group" style={{ gridColumn: "1 / -1" }}>
                  <label>Preferred Work Location(s):</label>
                  <div className="ceipal-pills-row">
                    {INDIAN_LOCATIONS.map((loc) => {
                      const isSelected = formData.preferredLocations.includes(loc);
                      return (
                        <button
                          type="button"
                          key={loc}
                          onClick={() => togglePreferredLocation(loc)}
                          className={`ceipal-pill-btn ${isSelected ? "selected" : ""}`}
                        >
                          {isSelected ? `✓ ${loc}` : loc}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* ── Resume Upload Section (Exact 1st Screenshot Style) ── */}
              <div className="ceipal-upload-grid">
                <div className="ceipal-upload-section">
                  <label className="ceipal-upload-label">
                    Resume <span className="req-star">*</span>
                  </label>
                  <div className="ceipal-upload-wrapper">
                    <label htmlFor="india-resume-upload-input" className="ceipal-btn-upload">
                      <i className="fa-solid fa-arrow-up-from-bracket"></i>
                      <span>Upload</span>
                    </label>
                    <input
                      id="india-resume-upload-input"
                      ref={fileInputRef}
                      type="file"
                      accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                      required
                      onChange={handleFileChange}
                      style={{ display: "none" }}
                    />
                    <span className="ceipal-file-name" title={resumeFile ? resumeFile.name : ""}>
                      {resumeFile ? `${resumeFile.name} (${(resumeFile.size / 1024 / 1024).toFixed(2)} MB)` : "No file chosen"}
                    </span>
                    {resumeFile && (
                      <button
                        type="button"
                        onClick={handleRemoveFile}
                        className="ceipal-btn-remove-mini"
                        title="Remove resume"
                      >
                        ✕
                      </button>
                    )}
                  </div>
                  <div className="ceipal-file-types">
                    Supported formats: .pdf, .docx (Max 8MB)
                  </div>
                </div>
              </div>

              {/* ── Modal Footer ── */}
              <div className="ceipal-modal-footer">
                <div className="ceipal-turnstile-footer-slot">
                  <TurnstileWidget
                    ref={turnstileRef}
                    siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY}
                    action="career_apply"
                    onSuccess={(token) => {
                      setTurnstileToken(token);
                      if (submitError) setSubmitError("");
                    }}
                    onExpire={() => setTurnstileToken("")}
                    onError={(err) => console.warn("[IndiaStaffingApplyModal] Turnstile error:", err)}
                    theme="light"
                    size="normal"
                  />
                </div>
                <div className="ceipal-footer-btn-group">
                  <button
                    type="submit"
                    className="ceipal-btn-apply"
                    disabled={isSubmitting || isRelBelowJdMin || isTotalBelowJdMin || isRelExceedsTotal}
                    title={
                      isRelBelowJdMin
                        ? `Minimum ${minRequiredExp} years relevant experience required as per JD`
                        : isTotalBelowJdMin
                        ? `Minimum ${minRequiredExp} years total experience required as per JD`
                        : isRelExceedsTotal
                        ? "Relevant experience cannot exceed total experience"
                        : "Submit Application"
                    }
                  >
                    {isSubmitting ? "Applying..." : "Apply"}
                  </button>
                  <button
                    type="button"
                    className="ceipal-btn-cancel"
                    onClick={handleClose}
                    disabled={isSubmitting}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>

      {/* ── Ceipal Styling System (Exact match to 1st Screenshot) ── */}
      <style jsx>{`
        .ceipal-modal-backdrop {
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
          animation: fadeIn 0.15s ease-out;
        }

        .ceipal-modal-container {
          background: #ffffff;
          border-radius: 12px;
          width: 100%;
          max-width: 880px;
          max-height: calc(100vh - 40px);
          height: auto;
          display: flex;
          flex-direction: column;
          box-shadow: 0 25px 60px -15px rgba(0, 0, 0, 0.35);
          overflow: hidden;
          font-family: inherit;
          animation: slideUp 0.15s ease-out;
          margin: auto;
          position: relative;
          transition: max-width 0.2s ease, max-height 0.2s ease;
        }

        .ceipal-modal-container.is-maximized {
          max-width: 98vw !important;
          max-height: 96vh !important;
          height: 96vh !important;
        }

        .ceipal-modal-header {
          padding: 16px 24px;
          border-bottom: 1px solid #e2e8f0;
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: #ffffff;
          gap: 12px;
        }

        .ceipal-modal-title {
          font-size: 17px;
          font-weight: 700;
          color: #0f172a;
          margin: 0;
          letter-spacing: -0.01em;
          flex: 1;
          min-width: 0;
        }

        .ceipal-header-actions {
          display: flex;
          align-items: center;
          gap: 8px;
          flex-shrink: 0;
        }

        .ceipal-header-action-btn {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          background: #f8fafc;
          border: 1px solid #cbd5e1;
          color: #475569;
          font-size: 11.5px;
          font-weight: 600;
          padding: 5px 10px;
          border-radius: 6px;
          text-decoration: none;
          cursor: pointer;
          transition: background 0.15s, color 0.15s, border-color 0.15s;
        }

        .ceipal-header-action-btn:hover {
          background: #eff6ff;
          border-color: #93c5fd;
          color: #2563eb;
        }

        .ceipal-modal-close {
          background: transparent;
          border: none;
          color: #64748b;
          font-size: 18px;
          cursor: pointer;
          width: 32px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 6px;
          transition: background 0.15s, color 0.15s;
        }

        .ceipal-modal-close:hover {
          background: #f1f5f9;
          color: #0f172a;
        }

        .ceipal-switch-track-bar {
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

        .ceipal-switch-btn {
          background: transparent;
          border: none;
          color: #2563eb;
          font-weight: 700;
          font-size: 12.5px;
          cursor: pointer;
          text-decoration: underline;
          padding: 0;
        }

        .ceipal-modal-body {
          padding: 24px;
          overflow-y: auto;
          flex: 1 1 auto;
          min-height: 0;
        }

        .ceipal-form-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px 20px;
        }

        @media (max-width: 900px) {
          .ceipal-form-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 640px) {
          .ceipal-modal-backdrop {
            padding: 8px 6px !important;
            align-items: center !important;
          }
          .ceipal-modal-container {
            border-radius: 16px !important;
            max-height: 94vh !important;
          }
          .ceipal-modal-header {
            padding: 14px 16px !important;
          }
          .ceipal-switch-track-bar {
            padding: 8px 16px !important;
            font-size: 12px !important;
          }
          .ceipal-modal-title {
            font-size: 15px !important;
          }
          .ceipal-modal-body {
            padding: 16px 14px !important;
          }
          .ceipal-form-grid {
            grid-template-columns: 1fr !important;
            gap: 12px !important;
          }
          .ceipal-field-group input,
          .ceipal-field-group select {
            height: 44px !important;
            font-size: 16px !important;
          }
          :global(.ceipal-phone-input-field.PhoneInput) {
            height: 44px !important;
          }
          :global(.ceipal-phone-input-field .PhoneInputInput) {
            font-size: 16px !important;
          }
          .ceipal-modal-footer {
            flex-direction: column !important;
            align-items: stretch !important;
            gap: 12px !important;
          }
          .ceipal-turnstile-footer-slot {
            justify-content: center !important;
          }
          .ceipal-footer-btn-group {
            width: 100% !important;
            margin-left: 0 !important;
            flex-direction: column-reverse !important;
            gap: 10px !important;
          }
          .ceipal-btn-apply,
          .ceipal-btn-cancel {
            width: 100% !important;
            height: 44px !important;
            font-size: 14.5px !important;
          }
          .ceipal-upload-grid {
            grid-template-columns: 1fr !important;
          }
          .ceipal-upload-wrapper {
            height: 42px !important;
          }
          .ceipal-btn-upload {
            height: 42px !important;
          }
        }

        .ceipal-field-group {
          display: flex;
          flex-direction: column;
          gap: 5px;
        }

        .ceipal-field-group label {
          font-size: 12.5px;
          font-weight: 600;
          color: #334155;
        }

        .req-star {
          color: #ef4444;
          font-weight: 700;
        }

        .ceipal-field-group input,
        .ceipal-field-group select {
          height: 38px;
          padding: 6px 12px;
          border: 1px solid #cbd5e1;
          border-radius: 6px;
          font-size: 13px;
          color: #0f172a;
          background: #ffffff;
          outline: none;
          transition: border-color 0.15s, box-shadow 0.15s;
        }

        .ceipal-field-group input::placeholder,
        .ceipal-field-group textarea::placeholder,
        :global(.ceipal-phone-input-field .PhoneInputInput::placeholder) {
          color: #94a3b8 !important;
          opacity: 0.65 !important;
          font-weight: 400 !important;
        }

        .ceipal-field-group input::-webkit-input-placeholder,
        .ceipal-field-group textarea::-webkit-input-placeholder,
        :global(.ceipal-phone-input-field .PhoneInputInput::-webkit-input-placeholder) {
          color: #94a3b8 !important;
          opacity: 0.65 !important;
          font-weight: 400 !important;
        }

        .ceipal-field-group input::-moz-placeholder,
        .ceipal-field-group textarea::-moz-placeholder,
        :global(.ceipal-phone-input-field .PhoneInputInput::-moz-placeholder) {
          color: #94a3b8 !important;
          opacity: 0.65 !important;
          font-weight: 400 !important;
        }

        .ceipal-field-group input:focus,
        .ceipal-field-group select:focus {
          border-color: #2563eb;
          box-shadow: 0 0 0 2px rgba(37, 99, 235, 0.15);
        }

        .ceipal-phone-box {
          width: 100%;
        }

        :global(.ceipal-phone-input-field.PhoneInput) {
          display: flex !important;
          align-items: center !important;
          height: 38px !important;
          padding: 0 10px !important;
          border: 1px solid #cbd5e1 !important;
          border-radius: 6px !important;
          background: #ffffff !important;
          transition: border-color 0.15s, box-shadow 0.15s !important;
        }

        :global(.ceipal-phone-input-field.PhoneInput:focus-within) {
          border-color: #2563eb !important;
          box-shadow: 0 0 0 2px rgba(37, 99, 235, 0.15) !important;
        }

        :global(.ceipal-phone-input-field.PhoneInput.has-error) {
          border-color: #ef4444 !important;
          background-color: #fef2f2 !important;
        }

        :global(.ceipal-phone-input-field .PhoneInputCountry) {
          position: relative !important;
          display: flex !important;
          align-items: center !important;
          margin-right: 10px !important;
          cursor: pointer !important;
        }

        :global(.ceipal-phone-input-field .PhoneInputCountrySelect) {
          position: absolute !important;
          top: 0 !important;
          left: 0 !important;
          height: 100% !important;
          width: 100% !important;
          z-index: 2 !important;
          border: 0 !important;
          opacity: 0 !important;
          cursor: pointer !important;
          font-size: 14px !important;
        }

        :global(.ceipal-phone-input-field .PhoneInputCountryIcon) {
          width: 24px !important;
          height: 16px !important;
          box-shadow: 0 1px 2px rgba(0, 0, 0, 0.12) !important;
          display: flex !important;
          align-items: center !important;
          border-radius: 2px !important;
          overflow: hidden !important;
        }

        :global(.ceipal-phone-input-field .PhoneInputCountryIcon--border) {
          box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.15) !important;
        }

        :global(.ceipal-phone-input-field .PhoneInputCountryIconImg) {
          display: block !important;
          width: 100% !important;
          height: 100% !important;
        }

        :global(.ceipal-phone-input-field .PhoneInputCountrySelectArrow) {
          display: block !important;
          content: '' !important;
          width: 0.32em !important;
          height: 0.32em !important;
          margin-left: 0.35rem !important;
          border-style: solid !important;
          border-color: #64748b !important;
          border-top-width: 0 !important;
          border-bottom-width: 1.5px !important;
          border-left-width: 0 !important;
          border-right-width: 1.5px !important;
          transform: rotate(45deg) !important;
          opacity: 0.8 !important;
        }

        :global(.ceipal-phone-input-field .PhoneInputInput) {
          flex: 1 !important;
          min-width: 0 !important;
          height: 100% !important;
          border: none !important;
          outline: none !important;
          padding: 0 !important;
          font-size: 13px !important;
          color: #0f172a !important;
          background: transparent !important;
          font-family: inherit !important;
          box-shadow: none !important;
        }

        :global(.ceipal-phone-input-field .PhoneInputInput:focus) {
          outline: none !important;
          box-shadow: none !important;
          border: none !important;
        }

        .ceipal-unit-pills-row {
          display: flex;
          gap: 6px;
          height: 38px;
          align-items: center;
        }

        .ceipal-unit-pill {
          flex: 1;
          height: 38px;
          border-radius: 6px;
          font-size: 12px;
          font-weight: 600;
          border: 1px solid #cbd5e1;
          background: #ffffff;
          color: #475569;
          cursor: pointer;
          transition: all 0.15s ease;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }

        .ceipal-unit-pill.active {
          border-color: #2563eb;
          background: #eff6ff;
          color: #2563eb;
          font-weight: 700;
        }

        .ceipal-contract-badge {
          height: 38px;
          border-radius: 6px;
          font-size: 12.5px;
          font-weight: 600;
          border: 1px solid #bfdbfe;
          background: #f0f7ff;
          color: #1e40af;
          display: flex;
          align-items: center;
          padding: 0 12px;
          user-select: none;
        }

        .ceipal-jd-min-pill {
          font-size: 10.5px;
          font-weight: 700;
          color: #1d4ed8;
          background: #eff6ff;
          border: 1px solid #bfdbfe;
          padding: 1px 7px;
          border-radius: 999px;
          margin-left: 6px;
          display: inline-flex;
          align-items: center;
          vertical-align: middle;
          letter-spacing: 0.2px;
        }

        .ceipal-pills-row {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin-top: 4px;
        }

        .ceipal-pill-btn {
          min-height: 28px;
          padding: 4px 10px;
          border-radius: 14px;
          font-size: 11.5px;
          font-weight: 600;
          border: 1px solid #cbd5e1;
          background: #ffffff;
          color: #475569;
          cursor: pointer;
          transition: all 0.15s ease;
        }

        .ceipal-pill-btn.selected {
          border-color: #2563eb;
          background: #2563eb;
          color: #ffffff;
        }

        .ceipal-upload-grid {
          margin-top: 16px;
        }

        .ceipal-upload-section {
          margin-top: 0;
        }

        .ceipal-upload-label {
          display: block;
          font-size: 12.5px;
          font-weight: 600;
          color: #334155;
          margin-bottom: 6px;
          line-height: 1.4;
          white-space: nowrap;
        }

        .ceipal-upload-wrapper {
          display: flex;
          align-items: center;
          gap: 10px;
          height: 36px;
        }

        .ceipal-btn-upload {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          min-width: 96px;
          height: 36px;
          background: #2563eb;
          color: #ffffff;
          font-size: 13px;
          font-weight: 600;
          padding: 0 16px;
          border-radius: 6px;
          cursor: pointer;
          white-space: nowrap;
          transition: background 0.15s;
          box-sizing: border-box;
        }

        .ceipal-btn-upload:hover {
          background: #1d4ed8;
        }

        .ceipal-file-name {
          font-size: 12.5px;
          color: #475569;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          max-width: 350px;
        }

        .ceipal-btn-remove-mini {
          background: #fee2e2;
          border: 1px solid #fecaca;
          color: #b91c1c;
          font-size: 11px;
          font-weight: 700;
          width: 22px;
          height: 22px;
          border-radius: 50%;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 0;
          transition: background 0.15s;
        }

        .ceipal-btn-remove-mini:hover {
          background: #fca5a5;
        }

        .ceipal-file-types {
          font-size: 11px;
          color: #94a3b8;
          margin-top: 4px;
        }

        .ceipal-error-alert {
          background-color: #fef2f2;
          border: 1px solid #fecaca;
          color: #b91c1c;
          padding: 10px 14px;
          border-radius: 8px;
          font-size: 13px;
          margin-bottom: 16px;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .ceipal-modal-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 16px;
          margin-top: 20px;
          padding-top: 16px;
          border-top: 1px solid #f1f5f9;
          flex-wrap: wrap;
        }

        .ceipal-turnstile-footer-slot {
          display: flex;
          align-items: center;
          min-height: 65px;
        }

        .ceipal-footer-btn-group {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-left: auto;
        }

        .ceipal-btn-apply {
          background: #2563eb;
          color: #ffffff;
          border: none;
          padding: 8px 24px;
          border-radius: 6px;
          font-size: 13.5px;
          font-weight: 700;
          cursor: pointer;
          transition: background 0.15s;
        }

        .ceipal-btn-apply:hover {
          background: #1d4ed8;
        }

        .ceipal-btn-apply:disabled {
          background: #94a3b8;
          cursor: not-allowed;
        }

        .ceipal-btn-cancel {
          background: #f1f5f9;
          color: #475569;
          border: none;
          padding: 8px 20px;
          border-radius: 6px;
          font-size: 13.5px;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.15s;
        }

        .ceipal-btn-cancel:hover {
          background: #e2e8f0;
        }

        .ceipal-success-box {
          text-align: center;
          padding: 30px 16px;
        }

        .ceipal-success-icon {
          width: 56px;
          height: 56px;
          border-radius: 50%;
          background: #ecfdf5;
          color: #059669;
          font-size: 28px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 16px;
          border: 2px solid #a7f3d0;
        }

        .ceipal-success-box h4 {
          font-size: 20px;
          font-weight: 700;
          color: #0f172a;
          margin: 0 0 10px;
        }

        .ceipal-success-box p {
          color: #64748b;
          font-size: 14px;
          line-height: 1.6;
          max-width: 480px;
          margin: 0 auto 20px;
        }

        .ceipal-email-notice {
          display: flex;
          align-items: center;
          gap: 10px;
          background: #eff6ff;
          border: 1px solid #bfdbfe;
          color: #1e40af;
          border-radius: 8px;
          padding: 12px 16px;
          font-size: 13px;
          max-width: 520px;
          margin: 0 auto 22px;
          text-align: left;
          line-height: 1.5;
        }

        .ceipal-email-notice-icon {
          font-size: 18px;
          flex-shrink: 0;
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(16px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>,
    document.body
  );
}
