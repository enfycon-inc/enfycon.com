"use client";
import React, { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";
import TurnstileWidget from "@/components/shared/form/TurnstileWidget";
import { validatePhoneNumber, formatPhoneNumberE164 } from "@/libs/phoneValidator";

const COUNTRY_TO_ISO = {
  "United States": "US",
  "India": "IN",
  "Canada": "CA",
  "United Kingdom": "GB",
  "Australia": "AU",
  "United Arab Emirates": "AE",
  "Singapore": "SG",
  "Germany": "DE",
  "France": "FR",
  "Japan": "JP",
  "Switzerland": "CH",
  "Netherlands": "NL",
  "Saudi Arabia": "SA",
  "Qatar": "QA",
  "Malaysia": "MY",
  "Philippines": "PH",
  "Mexico": "MX",
  "Brazil": "BR",
  "South Africa": "ZA",
  "Afghanistan": "AF",
};

const COUNTRIES_LIST = [
  "United States",
  "India",
  "Canada",
  "United Kingdom",
  "Australia",
  "United Arab Emirates",
  "Singapore",
  "Germany",
  "France",
  "Japan",
  "Switzerland",
  "Netherlands",
  "Saudi Arabia",
  "Qatar",
  "Malaysia",
  "Philippines",
  "Mexico",
  "Brazil",
  "South Africa",
  "Other",
];

const validateEmail = (email) => {
  if (!email || !email.trim()) {
    return "Email address is required.";
  }
  const clean = email.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailPattern.test(clean)) {
    return "Please enter a valid Email address.";
  }
  return "";
};

export default function CeipalApplyModal({ job, isOpen, onClose, onSwitchTrack }) {
  const [mounted, setMounted] = useState(false);
  const [isMaximized, setIsMaximized] = useState(false);
  const [isDedicatedTab, setIsDedicatedTab] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (typeof window !== "undefined") {
      setIsDedicatedTab(window.location.search.includes("apply=true"));
    }
  }, []);

  useEffect(() => {
    if (isOpen) {
      const origOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = origOverflow;
      };
    }
  }, [isOpen]);

  const isIndiaRole = job?.division === "india" || job?.country?.toLowerCase() === "india" || (job?.jobCode || "").includes("IND");

  const [formData, setFormData] = useState({
    email: "",
    firstName: "",
    middleName: "",
    lastName: "",
    contactNumber: "",
    address: "",
    country: isIndiaRole ? "India" : "United States",
    state: "",
    city: "",
    zipCode: "",
    workAuthorization: isIndiaRole ? "Indian Citizen" : "",
    noticePeriod: isIndiaRole ? "Immediate Joiner" : "",
    currentCtc: "",
    expectedCtc: "",
    jobTitle: job?.title || "",
    agreeTerms: true,
  });

  const [phone, setPhone] = useState("");
  const [phoneCountry, setPhoneCountry] = useState(isIndiaRole ? "IN" : "US");
  const [resumeFile, setResumeFile] = useState(null);
  const [photoFile, setPhotoFile] = useState(null);
  const [emailError, setEmailError] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [showTermsPanel, setShowTermsPanel] = useState(false);
  const turnstileRef = useRef(null);
  const modalBodyRef = useRef(null);
  const [turnstileToken, setTurnstileToken] = useState("");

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
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
      };
    }
  }, [isOpen]);

  if (!isOpen || !job || !mounted) return null;

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    // Auto-sync PhoneInput country if country select changes
    if (name === "country") {
      const iso = COUNTRY_TO_ISO[value];
      if (iso) {
        setPhoneCountry(iso);
      }
    }

    if (submitError) setSubmitError("");
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        setSubmitError("Resume size exceeds 10MB limit. Please upload a smaller file.");
        return;
      }
      setResumeFile(file);
      if (submitError) setSubmitError("");
    }
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setSubmitError("Photo copy size exceeds 5MB limit. Please upload a smaller file.");
        return;
      }
      setPhotoFile(file);
      if (submitError) setSubmitError("");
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
    if (e.ctrlKey || e.metaKey) return;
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
    setSubmitError("");

    // Client-side validations
    const emailValidationMsg = validateEmail(formData.email);
    if (emailValidationMsg) {
      setEmailError(emailValidationMsg);
      setSubmitError(emailValidationMsg);
      return;
    }
    if (!formData.firstName.trim()) {
      setSubmitError("First Name is required.");
      return;
    }
    if (!formData.lastName.trim()) {
      setSubmitError("Last Name is required.");
      return;
    }
    const phoneValidationMsg = validatePhoneNumber(phone, phoneCountry);
    if (phoneValidationMsg) {
      setPhoneError(phoneValidationMsg);
      setSubmitError(phoneValidationMsg);
      return;
    }
    if (!formData.city.trim()) {
      setSubmitError("City is required.");
      return;
    }
    if (!formData.workAuthorization) {
      setSubmitError("Please select your Work Authorization status.");
      return;
    }
    if (!resumeFile) {
      setSubmitError("Please upload your resume file (.pdf, .doc, .docx).");
      return;
    }
    if (!photoFile) {
      setSubmitError("Please upload your photo copy / passport photo.");
      return;
    }
    if (!formData.agreeTerms) {
      setSubmitError("Please accept the terms and conditions to proceed.");
      return;
    }

    setIsSubmitting(true);

    try {
      const data = new FormData();
      const fullName = [formData.firstName, formData.middleName, formData.lastName]
        .filter(Boolean)
        .join(" ");

      const fullPhone = formatPhoneNumberE164(phone, phoneCountry);

      data.append("name", fullName);
      data.append("firstName", formData.firstName);
      data.append("middleName", formData.middleName);
      data.append("lastName", formData.lastName);
      data.append("email", formData.email);
      data.append("phone", fullPhone);
      data.append("address", formData.address);
      data.append("country", formData.country);
      data.append("state", formData.state);
      data.append("city", formData.city);
      data.append("location", `${formData.city}${formData.state ? `, ${formData.state}` : ""}, ${formData.country}`);
      data.append("zipCode", formData.zipCode);
      data.append("division", job?.division || (isIndiaRole ? "india" : "global"));
      data.append("noticePeriod", formData.noticePeriod || "");
      data.append("currentCtc", formData.currentCtc || "");
      data.append("expectedCtc", formData.expectedCtc || "");
      data.append("workAuthorization", formData.workAuthorization);
      data.append("position", formData.jobTitle || job.title);
      data.append("jobCode", job.jobCode);
      data.append("jobId", job.id);
      data.append("enfyJobId", job.enfyJobId || job.id || "");
      data.append("jobSlug", job.slug || job.jobSlug || job.enfyJobId || job.id || "");
      data.append("resume", resumeFile);
      data.append("photo", photoFile);
      if (turnstileToken) {
        data.append("cf-turnstile-response", turnstileToken);
      }

      const res = await fetch("/api/career/apply", {
        method: "POST",
        body: data,
      });

      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.error || json.message || "Failed to submit application.");
      }

      setSubmitSuccess(true);
    } catch (err) {
      setSubmitError(err.message || "An unexpected error occurred. Please try again.");
      turnstileRef.current?.reset();
      setTurnstileToken("");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setSubmitSuccess(false);
    setSubmitError("");
    setResumeFile(null);
    setPhotoFile(null);
    setPhone("");
    setPhoneCountry("US");
    turnstileRef.current?.reset();
    setTurnstileToken("");
    onClose();
  };

  const targetApplyUrl = `/career/${encodeURIComponent(job.cleanJobCode || (job.jobCode || "").replace(/\s+/g, "") || job.id)}?apply=true`;

  return createPortal(
    <div className="ceipal-modal-backdrop">
      <div className={`ceipal-modal-container ${isMaximized ? "is-maximized" : ""}`} onClick={(e) => e.stopPropagation()}>
        {/* ── Modal Header ── */}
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
            <span>Looking for Indian domestic roles instead?</span>
            <button
              type="button"
              onClick={() => {
                handleClose();
                onSwitchTrack("india");
              }}
              className="ceipal-switch-btn"
            >
              Switch to India Form ↗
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
                Thank you for applying for <strong>{job.title}</strong> at enfycon.
                Our talent acquisition team has received your profile and will review it shortly.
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
            <form onSubmit={handleSubmit}>
              {submitError && (
                <div className="ceipal-error-alert">
                  <i className="fa-solid fa-circle-exclamation"></i>
                  <span>{submitError}</span>
                </div>
              )}

              {/* 3-Column Responsive Grid matching Ceipal */}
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
                    First Name <span className="req-star">*</span>
                  </label>
                  <input
                    type="text"
                    name="firstName"
                    required
                    placeholder="First Name"
                    value={formData.firstName}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="ceipal-field-group">
                  <label>Middle Name</label>
                  <input
                    type="text"
                    name="middleName"
                    placeholder="Middle Name"
                    value={formData.middleName}
                    onChange={handleInputChange}
                  />
                </div>

                {/* Row 2 */}
                <div className="ceipal-field-group">
                  <label>
                    Last Name <span className="req-star">*</span>
                  </label>
                  <input
                    type="text"
                    name="lastName"
                    required
                    placeholder="Last Name"
                    value={formData.lastName}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="ceipal-field-group">
                  <label>
                    Phone Number <span className="req-star">*</span>
                  </label>
                  <div className="ceipal-phone-box">
                    <PhoneInput
                      international
                      defaultCountry="US"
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
                      placeholder="Phone Number with Country Code"
                      className={`ceipal-phone-input-field ${phoneError ? "has-error" : ""}`}
                    />
                    {phoneError && (
                      <div style={{ fontSize: "11.5px", color: "#dc2626", marginTop: "4px", fontWeight: 600 }}>
                        ⚠️ {phoneError}
                      </div>
                    )}
                  </div>
                </div>

                <div className="ceipal-field-group">
                  <label>Address</label>
                  <input
                    type="text"
                    name="address"
                    placeholder="Address"
                    value={formData.address}
                    onChange={handleInputChange}
                  />
                </div>

                {/* Row 3 */}
                <div className="ceipal-field-group">
                  <label>Country</label>
                  <select name="country" value={formData.country} onChange={handleInputChange}>
                    {COUNTRIES_LIST.map((c) => (
                      <option key={`c-opt-${c}`} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="ceipal-field-group">
                  <label>State</label>
                  <input
                    type="text"
                    name="state"
                    placeholder="State / Province"
                    value={formData.state}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="ceipal-field-group">
                  <label>
                    City <span className="req-star">*</span>
                  </label>
                  <input
                    type="text"
                    name="city"
                    required
                    placeholder="City"
                    value={formData.city}
                    onChange={handleInputChange}
                  />
                </div>

                {/* Row 4 */}
                <div className="ceipal-field-group">
                  <label>Zip Code</label>
                  <input
                    type="text"
                    name="zipCode"
                    placeholder="Zip Code"
                    value={formData.zipCode}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="ceipal-field-group">
                  <label>
                    Work Authorization <span className="req-star">*</span>
                  </label>
                  <select
                    name="workAuthorization"
                    required
                    value={formData.workAuthorization}
                    onChange={handleInputChange}
                  >
                    <option value="">Select Status</option>
                    {isIndiaRole ? (
                      <>
                        <option value="Indian Citizen">Indian Citizen</option>
                        <option value="Permanent Resident">Permanent Resident</option>
                        <option value="Overseas Citizen of India (OCI)">Overseas Citizen of India (OCI)</option>
                        <option value="Valid Indian Employment Visa">Valid Indian Employment Visa</option>
                        <option value="Other">Other Authorized Status</option>
                      </>
                    ) : (
                      <>
                        <option value="US Citizen">US Citizen</option>
                        <option value="Green Card">Green Card / Permanent Resident</option>
                        <option value="H-1B">H-1B Visa</option>
                        <option value="C2C">C2C (Corp-to-Corp)</option>
                        <option value="W2">W2</option>
                        <option value="EAD">EAD (Employment Authorization Document)</option>
                        <option value="OPT / CPT">OPT / CPT (F-1)</option>
                        <option value="TN Visa">TN Visa</option>
                        <option value="Other">Other Authorized Status</option>
                      </>
                    )}
                  </select>
                </div>

                {isIndiaRole && (
                  <>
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
                        <option value="Immediate Joiner">Immediate Joiner</option>
                        <option value="15 Days Notice">15 Days Notice</option>
                        <option value="30 Days Notice">30 Days Notice</option>
                        <option value="45 Days Notice">45 Days Notice</option>
                        <option value="60 - 90 Days Notice">60 - 90 Days Notice</option>
                        <option value="Serving Notice Period">Serving Notice Period</option>
                      </select>
                    </div>

                    <div className="ceipal-field-group">
                      <label>Current CTC (Annual ₹)</label>
                      <input
                        type="text"
                        name="currentCtc"
                        placeholder="e.g. ₹18 LPA"
                        value={formData.currentCtc}
                        onChange={handleInputChange}
                      />
                    </div>

                    <div className="ceipal-field-group">
                      <label>
                        Expected CTC (Annual ₹) <span className="req-star">*</span>
                      </label>
                      <input
                        type="text"
                        name="expectedCtc"
                        required
                        placeholder="e.g. ₹24 LPA"
                        value={formData.expectedCtc}
                        onChange={handleInputChange}
                      />
                    </div>
                  </>
                )}

                <div className="ceipal-field-group">
                  <label>
                    Job Title <span className="req-star">*</span>
                  </label>
                  <input
                    type="text"
                    name="jobTitle"
                    required
                    placeholder="Job Title"
                    value={formData.jobTitle || job.title}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              {/* Resume & Photo Upload Section (2 Columns) */}
              <div className="ceipal-upload-grid">
                {/* Resume Uploader */}
                <div className="ceipal-upload-section">
                  <label className="ceipal-upload-label">
                    Resume <span className="req-star">*</span>
                  </label>
                  <div className="ceipal-upload-wrapper">
                    <label htmlFor="ceipal-file-input" className="ceipal-btn-upload">
                      <i className="fa-solid fa-arrow-up-from-bracket"></i>
                      <span>Upload</span>
                    </label>
                    <input
                      id="ceipal-file-input"
                      type="file"
                      accept=".pdf,.doc,.docx,.rtf,.odt"
                      required
                      onChange={handleFileChange}
                      style={{ display: "none" }}
                    />
                    <span className="ceipal-file-name" title={resumeFile ? resumeFile.name : ""}>
                      {resumeFile ? resumeFile.name : "No file chosen"}
                    </span>
                  </div>
                  <div className="ceipal-file-types">
                    Supported formats: .pdf, .doc, .docx (Max 10MB)
                  </div>
                </div>

                {/* Photo Copy / Passport Photo Uploader */}
                <div className="ceipal-upload-section">
                  <label className="ceipal-upload-label">
                    Photo Copy / Passport Photo <span className="req-star">*</span>
                  </label>
                  <div className="ceipal-upload-wrapper">
                    <label htmlFor="ceipal-photo-input" className="ceipal-btn-upload">
                      <i className="fa-solid fa-camera"></i>
                      <span>Upload</span>
                    </label>
                    <input
                      id="ceipal-photo-input"
                      type="file"
                      accept=".jpg,.jpeg,.png,.webp,.pdf"
                      required
                      onChange={handlePhotoChange}
                      style={{ display: "none" }}
                    />
                    <span className="ceipal-file-name" title={photoFile ? photoFile.name : ""}>
                      {photoFile ? photoFile.name : "No file chosen"}
                    </span>
                  </div>
                  <div className="ceipal-file-types">
                    Supported formats: .jpg, .png, .pdf (Max 5MB)
                  </div>
                </div>
              </div>

              {/* Terms Checkbox */}
              <div className="ceipal-terms-checkbox">
                <label>
                  <input
                    type="checkbox"
                    name="agreeTerms"
                    checked={formData.agreeTerms}
                    onChange={handleInputChange}
                  />
                  <span>I agree to the terms and conditions</span>
                </label>
              </div>

              {/* Terms Accordion Banner */}
              <div className="ceipal-terms-accordion">
                <button
                  type="button"
                  className="ceipal-accordion-toggle"
                  onClick={() => setShowTermsPanel(!showTermsPanel)}
                >
                  <span>Terms and Conditions</span>
                  <span className={`accordion-chevron ${showTermsPanel ? "open" : ""}`}>
                    {showTermsPanel ? "▲" : "▼"}
                  </span>
                </button>

                {showTermsPanel && (
                  <div className="ceipal-accordion-content">
                    <p>
                      By submitting this application, you authorize Enfycon Inc. and its recruitment
                      representatives to process your personal data and resume for evaluating your
                      suitability for employment and client project opportunities. Your information
                      is protected in accordance with Enfycon’s Privacy Policy and will never be
                      shared with unauthorized third parties without your prior consent.
                    </p>
                  </div>
                )}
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
                    onError={(err) => console.warn("[CeipalApplyModal] Turnstile error:", err)}
                    theme="light"
                    size="normal"
                  />
                </div>
                <div className="ceipal-footer-btn-group">
                  <button
                    type="submit"
                    className="ceipal-btn-apply"
                    disabled={isSubmitting}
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

      {/* ── Ceipal Styling System ── */}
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
        }

        .ceipal-modal-container.is-maximized {
          width: 98vw !important;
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
            font-size: 15px !important;
          }
          :global(.ceipal-phone-input-field.PhoneInput) {
            height: 44px !important;
          }
          :global(.ceipal-phone-input-field .PhoneInputInput) {
            font-size: 15px !important;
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
          border-color: #6366f1 !important;
          box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.18) !important;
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

        .ceipal-upload-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px 20px;
          margin-top: 16px;
        }

        @media (max-width: 900px) {
          .ceipal-upload-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }

        @media (max-width: 640px) {
          .ceipal-upload-grid {
            grid-template-columns: 1fr !important;
            gap: 12px !important;
          }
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
          max-width: 150px;
        }

        .ceipal-file-types {
          font-size: 11px;
          color: #94a3b8;
          margin-top: 4px;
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

        .ceipal-terms-checkbox {
          margin-top: 18px;
        }

        .ceipal-terms-checkbox label {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
          color: #334155;
          cursor: pointer;
          user-select: none;
        }

        .ceipal-terms-accordion {
          margin-top: 14px;
          border: 1px solid #bfdbfe;
          background: #eff6ff;
          border-radius: 8px;
          overflow: hidden;
        }

        .ceipal-accordion-toggle {
          width: 100%;
          background: transparent;
          border: none;
          padding: 10px 16px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          color: #1d4ed8;
          font-size: 13px;
          font-weight: 700;
          cursor: pointer;
          text-align: left;
        }

        .accordion-chevron {
          font-size: 10px;
          transition: transform 0.2s;
        }

        .ceipal-accordion-content {
          padding: 12px 16px;
          background: #ffffff;
          border-top: 1px solid #bfdbfe;
          font-size: 12px;
          color: #475569;
          line-height: 1.6;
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

        .ceipal-btn-cancel {
          background: #ffffff;
          color: #475569;
          border: 1px solid #cbd5e1;
          padding: 8px 20px;
          border-radius: 6px;
          font-size: 13.5px;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.15s;
        }

        .ceipal-btn-cancel:hover {
          background: #f8fafc;
        }

        .ceipal-error-alert {
          background: #fef2f2;
          border: 1px solid #fecaca;
          color: #b91c1c;
          padding: 10px 14px;
          border-radius: 6px;
          font-size: 13px;
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 16px;
        }

        .ceipal-success-box {
          text-align: center;
          padding: 40px 20px;
        }

        .ceipal-success-icon {
          width: 54px;
          height: 54px;
          border-radius: 50%;
          background: #dcfce7;
          color: #15803d;
          font-size: 26px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 16px;
        }

        .ceipal-success-box h4 {
          font-size: 19px;
          font-weight: 800;
          color: #0f172a;
          margin: 0 0 8px;
        }

        .ceipal-success-box p {
          font-size: 13.5px;
          color: #475569;
          max-width: 440px;
          margin: 0 auto 20px;
          line-height: 1.6;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes slideUp {
          from {
            transform: translateY(16px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
      `}</style>
    </div>,
    document.body
  );
}
