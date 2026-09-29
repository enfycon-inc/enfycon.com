"use client";
import React, { useState } from "react";
import { motion } from "motion/react";

const CHALLENGE_OPTIONS = [
    { id: "more-leads", label: "More Leads", icon: "fa-regular fa-chart-line-up" },
    { id: "better-positioning", label: "Better Positioning", icon: "fa-regular fa-bullhorn" },
    { id: "new-market", label: "New Market", icon: "fa-regular fa-earth-americas" },
    { id: "product-launch", label: "Product Launch", icon: "fa-regular fa-rocket" },
    { id: "scaling", label: "Scaling", icon: "fa-regular fa-arrow-up-right-dots" },
];

export default function GTMStrategyLeadForm() {
    const [formData, setFormData] = useState({
        name: "",
        workEmail: "",
        company: "",
        website: "",
        challenge: "More Leads",
    });

    const [status, setStatus] = useState("idle"); // idle | loading | success | error
    const [errorMessage, setErrorMessage] = useState("");
    const [countdown, setCountdown] = useState(5);
    const [recentlySubmitted, setRecentlySubmitted] = useState(false);

    // Auto-return timer to bring user back to clean original form after 5 seconds
    React.useEffect(() => {
        let timer;
        if (status === "success") {
            setCountdown(5);
            timer = setInterval(() => {
                setCountdown((prev) => {
                    if (prev <= 1) {
                        clearInterval(timer);
                        handleResetForm();
                        return 0;
                    }
                    return prev - 1;
                });
            }, 1000);
        }
        return () => {
            if (timer) clearInterval(timer);
        };
    }, [status]);

    const handleResetForm = () => {
        setStatus("idle");
        setFormData({
            name: "",
            workEmail: "",
            company: "",
            website: "",
            challenge: "More Leads",
        });
        setRecentlySubmitted(true);
    };

    const handleChange = (e) => {
        setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };

    const handleChallengeSelect = (label) => {
        setFormData((prev) => ({
            ...prev,
            challenge: label,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrorMessage("");

        if (!formData.name.trim() || !formData.workEmail.trim() || !formData.company.trim() || !formData.website.trim()) {
            setErrorMessage("Please fill in all required fields.");
            return;
        }

        setStatus("loading");

        try {
            const res = await fetch("/api/gtm-strategy", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            const data = await res.json();

            if (!res.ok || !data.success) {
                throw new Error(data.error || "Failed to submit request.");
            }

            setStatus("success");
        } catch (err) {
            setErrorMessage(err.message || "An unexpected error occurred. Please try again.");
            setStatus("error");
        }
    };

    return (
        <section
            id="gtm-builder"
            className="section-gap"
            style={{
                background: "linear-gradient(180deg, #050e22 0%, #090e1a 35%, #0f172a 100%)",
                position: "relative",
                overflow: "hidden",
                color: "#ffffff",
                padding: "30px 0 90px 0",
                marginTop: "-2px",
                borderTop: "none",
            }}
        >
            {/* Ambient Background Glows */}
            <div
                style={{
                    position: "absolute",
                    top: "10%",
                    left: "50%",
                    transform: "translateX(-50%)",
                    width: "600px",
                    height: "300px",
                    background: "radial-gradient(ellipse at center, rgba(37, 99, 235, 0.25), transparent 70%)",
                    filter: "blur(60px)",
                    pointerEvents: "none",
                    zIndex: 0,
                }}
            />

            <div className="container position-relative" style={{ zIndex: 1 }}>
                <div className="row justify-content-center">
                    <div className="col-xl-9 col-lg-10 col-md-12">
                        {/* Header Box with Motion */}
                        <motion.div
                            className="text-center mb-5"
                            initial={{ opacity: 0, y: 30, filter: "blur(6px)" }}
                            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                            viewport={{ once: true, margin: "-40px" }}
                            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                        >
                            <span
                                className="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill mb-3"
                                style={{
                                    backgroundColor: "rgba(56, 189, 248, 0.12)",
                                    border: "1px solid rgba(56, 189, 248, 0.3)",
                                    color: "#38bdf8",
                                    fontSize: "12px",
                                    fontWeight: "600",
                                    letterSpacing: "1px",
                                    textTransform: "uppercase",
                                }}
                            >
                                <i className="fa-solid fa-bolt" /> 100% Tailored & Actionable
                            </span>

                            <h2
                                className="display-5 fw-bold mb-3"
                                style={{
                                    letterSpacing: "-0.5px",
                                    lineHeight: "1.2",
                                    color: "#ffffff",
                                }}
                            >
                                Get Your <span style={{ background: "linear-gradient(90deg, #38bdf8 0%, #818cf8 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>FREE GTM Strategy</span>
                            </h2>

                            <p
                                className="lead mx-auto"
                                style={{
                                    maxWidth: "600px",
                                    color: "#94a3b8",
                                    fontSize: "18px",
                                }}
                            >
                                No 47-slide decks. No guesswork. Just a practical 30-60-90 day GTM roadmap to scale qualified demand.
                            </p>
                        </motion.div>

                        {/* Interactive Form Card with Motion */}
                        <motion.div
                            className="card border-0 rounded-4 shadow-lg p-4 p-md-5"
                            initial={{ opacity: 0, y: 35, scale: 0.98 }}
                            whileInView={{ opacity: 1, y: 0, scale: 1 }}
                            viewport={{ once: true, margin: "-40px" }}
                            transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                            style={{
                                backgroundColor: "rgba(15, 23, 42, 0.85)",
                                backdropFilter: "blur(16px)",
                                border: "1px solid rgba(255, 255, 255, 0.1)",
                                boxShadow: "0 25px 60px -15px rgba(0, 0, 0, 0.7)",
                            }}
                        >
                            {status === "success" ? (
                                <div className="text-center py-5">
                                    <div
                                        className="d-inline-flex align-items-center justify-content-center rounded-circle mb-4"
                                        style={{
                                            width: "80px",
                                            height: "80px",
                                            backgroundColor: "rgba(34, 197, 94, 0.15)",
                                            border: "2px solid #22c55e",
                                            color: "#22c55e",
                                            fontSize: "36px",
                                        }}
                                    >
                                        <i className="fa-solid fa-check" />
                                    </div>
                                    <h3 className="fw-bold mb-3 text-white">Your GTM Strategy Request is In!</h3>
                                    <p
                                        className="text-muted mx-auto mb-4"
                                        style={{ maxWidth: "520px", fontSize: "16px", color: "#cbd5e1" }}
                                    >
                                        Thank you, <strong>{formData.name}</strong>. Our senior growth strategists are reviewing <strong>{formData.company}</strong> and crafting your personalized 30-60-90 day GTM roadmap. We will reach out to <strong>{formData.workEmail}</strong> shortly.
                                    </p>
                                    {/* Auto-countdown and button */}
                                    <div
                                        className="d-inline-flex align-items-center justify-content-center gap-2 px-3 py-1 rounded-pill mb-4"
                                        style={{
                                            backgroundColor: "rgba(56, 189, 248, 0.1)",
                                            border: "1px solid rgba(56, 189, 248, 0.25)",
                                            color: "#38bdf8",
                                            fontSize: "13px",
                                            fontWeight: "500",
                                        }}
                                    >
                                        <i className="fa-regular fa-clock" />
                                        <span>Returning to form in <strong>{countdown}s</strong></span>
                                    </div>

                                    <div>
                                        <button
                                            type="button"
                                            onClick={handleResetForm}
                                            className="btn btn-outline-light rounded-pill px-4 py-2"
                                            style={{ fontSize: "14px" }}
                                        >
                                            Return to Form Now
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} noValidate>
                                    {recentlySubmitted && (
                                        <div
                                            className="alert alert-success d-flex align-items-center gap-3 mb-4 rounded-3 p-3"
                                            style={{
                                                backgroundColor: "rgba(34, 197, 94, 0.15)",
                                                border: "1px solid rgba(34, 197, 94, 0.35)",
                                                color: "#86efac",
                                                fontSize: "14px",
                                            }}
                                        >
                                            <i className="fa-solid fa-circle-check fs-5 flex-shrink-0" />
                                            <div>
                                                <strong>Thank you for applying!</strong> We have received your submission and sent a confirmation email to your inbox. We will get back to you soon with your customized GTM roadmap.
                                            </div>
                                        </div>
                                    )}

                                    {errorMessage && (
                                        <div
                                            className="alert alert-danger d-flex align-items-center gap-2 mb-4 rounded-3"
                                            style={{
                                                backgroundColor: "rgba(239, 68, 68, 0.15)",
                                                border: "1px solid rgba(239, 68, 68, 0.3)",
                                                color: "#fca5a5",
                                            }}
                                        >
                                            <i className="fa-solid fa-circle-exclamation" />
                                            <span>{errorMessage}</span>
                                        </div>
                                    )}

                                    {/* Row 1: Name & Work Email */}
                                    <div className="row g-4 mb-4">
                                        <div className="col-md-6">
                                            <label
                                                htmlFor="gtm-name"
                                                className="form-label fw-semibold text-light mb-2"
                                                style={{ fontSize: "14px" }}
                                            >
                                                Name <span style={{ color: "#f43f5e" }}>*</span>
                                            </label>
                                            <div className="input-group">
                                                <span
                                                    className="input-group-text border-0"
                                                    style={{
                                                        backgroundColor: "rgba(30, 41, 59, 0.8)",
                                                        color: "#94a3b8",
                                                        borderTopLeftRadius: "12px",
                                                        borderBottomLeftRadius: "12px",
                                                    }}
                                                >
                                                    <i className="fa-regular fa-user" />
                                                </span>
                                                <input
                                                    type="text"
                                                    id="gtm-name"
                                                    name="name"
                                                    required
                                                    value={formData.name}
                                                    onChange={handleChange}
                                                    placeholder="e.g. Alex Morgan"
                                                    className="form-control text-white border-0 py-3"
                                                    style={{
                                                        backgroundColor: "rgba(30, 41, 59, 0.8)",
                                                        borderTopRightRadius: "12px",
                                                        borderBottomRightRadius: "12px",
                                                        fontSize: "15px",
                                                    }}
                                                />
                                            </div>
                                        </div>

                                        <div className="col-md-6">
                                            <label
                                                htmlFor="gtm-email"
                                                className="form-label fw-semibold text-light mb-2"
                                                style={{ fontSize: "14px" }}
                                            >
                                                Work Email <span style={{ color: "#f43f5e" }}>*</span>
                                            </label>
                                            <div className="input-group">
                                                <span
                                                    className="input-group-text border-0"
                                                    style={{
                                                        backgroundColor: "rgba(30, 41, 59, 0.8)",
                                                        color: "#94a3b8",
                                                        borderTopLeftRadius: "12px",
                                                        borderBottomLeftRadius: "12px",
                                                    }}
                                                >
                                                    <i className="fa-regular fa-envelope" />
                                                </span>
                                                <input
                                                    type="email"
                                                    id="gtm-email"
                                                    name="workEmail"
                                                    required
                                                    value={formData.workEmail}
                                                    onChange={handleChange}
                                                    placeholder="alex@company.com"
                                                    className="form-control text-white border-0 py-3"
                                                    style={{
                                                        backgroundColor: "rgba(30, 41, 59, 0.8)",
                                                        borderTopRightRadius: "12px",
                                                        borderBottomRightRadius: "12px",
                                                        fontSize: "15px",
                                                    }}
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    {/* Row 2: Company / Brand & Website */}
                                    <div className="row g-4 mb-4">
                                        <div className="col-md-6">
                                            <label
                                                htmlFor="gtm-company"
                                                className="form-label fw-semibold text-light mb-2"
                                                style={{ fontSize: "14px" }}
                                            >
                                                Company / Brand <span style={{ color: "#f43f5e" }}>*</span>
                                            </label>
                                            <div className="input-group">
                                                <span
                                                    className="input-group-text border-0"
                                                    style={{
                                                        backgroundColor: "rgba(30, 41, 59, 0.8)",
                                                        color: "#94a3b8",
                                                        borderTopLeftRadius: "12px",
                                                        borderBottomLeftRadius: "12px",
                                                    }}
                                                >
                                                    <i className="fa-regular fa-building" />
                                                </span>
                                                <input
                                                    type="text"
                                                    id="gtm-company"
                                                    name="company"
                                                    required
                                                    value={formData.company}
                                                    onChange={handleChange}
                                                    placeholder="e.g. Acme Technologies"
                                                    className="form-control text-white border-0 py-3"
                                                    style={{
                                                        backgroundColor: "rgba(30, 41, 59, 0.8)",
                                                        borderTopRightRadius: "12px",
                                                        borderBottomRightRadius: "12px",
                                                        fontSize: "15px",
                                                    }}
                                                />
                                            </div>
                                        </div>

                                        <div className="col-md-6">
                                            <label
                                                htmlFor="gtm-website"
                                                className="form-label fw-semibold text-light mb-2"
                                                style={{ fontSize: "14px" }}
                                            >
                                                Website <span style={{ color: "#f43f5e" }}>*</span>
                                            </label>
                                            <div className="input-group">
                                                <span
                                                    className="input-group-text border-0"
                                                    style={{
                                                        backgroundColor: "rgba(30, 41, 59, 0.8)",
                                                        color: "#94a3b8",
                                                        borderTopLeftRadius: "12px",
                                                        borderBottomLeftRadius: "12px",
                                                    }}
                                                >
                                                    <i className="fa-regular fa-globe" />
                                                </span>
                                                <input
                                                    type="url"
                                                    id="gtm-website"
                                                    name="website"
                                                    required
                                                    value={formData.website}
                                                    onChange={handleChange}
                                                    placeholder="https://company.com"
                                                    className="form-control text-white border-0 py-3"
                                                    style={{
                                                        backgroundColor: "rgba(30, 41, 59, 0.8)",
                                                        borderTopRightRadius: "12px",
                                                        borderBottomRightRadius: "12px",
                                                        fontSize: "15px",
                                                    }}
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    {/* Row 3: What's your biggest challenge? */}
                                    <div className="mb-4 pt-2">
                                        <label className="form-label fw-semibold text-light mb-3 d-block" style={{ fontSize: "15px" }}>
                                            What&apos;s your biggest challenge? <span style={{ color: "#f43f5e" }}>*</span>
                                        </label>
                                        <div className="d-flex flex-wrap gap-2">
                                            {CHALLENGE_OPTIONS.map((item) => {
                                                const isSelected = formData.challenge === item.label;
                                                return (
                                                    <button
                                                        key={item.id}
                                                        type="button"
                                                        onClick={() => handleChallengeSelect(item.label)}
                                                        className="btn d-inline-flex align-items-center gap-2 rounded-pill px-3 py-2"
                                                        style={{
                                                            backgroundColor: isSelected
                                                                ? "rgba(56, 189, 248, 0.2)"
                                                                : "rgba(30, 41, 59, 0.6)",
                                                            border: isSelected
                                                                ? "1.5px solid #38bdf8"
                                                                : "1px solid rgba(255, 255, 255, 0.12)",
                                                            color: isSelected ? "#38bdf8" : "#cbd5e1",
                                                            fontSize: "14px",
                                                            fontWeight: isSelected ? "600" : "400",
                                                            transition: "all 0.2s ease",
                                                            cursor: "pointer",
                                                        }}
                                                    >
                                                        <i
                                                            className={`fa-solid ${isSelected ? "fa-circle-dot" : "fa-circle"}`}
                                                            style={{ fontSize: "11px", color: isSelected ? "#38bdf8" : "#64748b" }}
                                                        />
                                                        <span>{item.label}</span>
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    </div>

                                    {/* Submit Button */}
                                    <div className="pt-3">
                                        <button
                                            type="submit"
                                            disabled={status === "loading"}
                                            className="btn w-100 py-3 rounded-3 fw-bold text-uppercase d-flex align-items-center justify-content-center gap-2"
                                            style={{
                                                background: "linear-gradient(90deg, #2563eb 0%, #38bdf8 100%)",
                                                border: "none",
                                                color: "#ffffff",
                                                fontSize: "16px",
                                                letterSpacing: "1px",
                                                boxShadow: "0 10px 25px rgba(37, 99, 235, 0.35)",
                                                transition: "all 0.3s ease",
                                            }}
                                        >
                                            {status === "loading" ? (
                                                <>
                                                    <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true" />
                                                    Building Your GTM Roadmap...
                                                </>
                                            ) : (
                                                <>
                                                    BUILD MY FREE GTM STRATEGY
                                                    <i className="fa-solid fa-arrow-right" />
                                                </>
                                            )}
                                        </button>
                                    </div>

                                    {/* Trust Badges Bar */}
                                    <div className="text-center mt-4 pt-2">
                                        <div
                                            className="d-inline-flex flex-wrap align-items-center justify-content-center gap-3 px-3 py-2 rounded-pill"
                                            style={{
                                                backgroundColor: "rgba(30, 41, 59, 0.5)",
                                                border: "1px solid rgba(255, 255, 255, 0.08)",
                                                color: "#94a3b8",
                                                fontSize: "13px",
                                                fontWeight: "500",
                                            }}
                                        >
                                            <span className="d-flex align-items-center gap-1">
                                                <i className="fa-solid fa-tag text-success" /> ₹0 Cost
                                            </span>
                                            <span>•</span>
                                            <span className="d-flex align-items-center gap-1">
                                                <i className="fa-solid fa-compass text-info" /> Practical Roadmap
                                            </span>
                                            <span>•</span>
                                            <span className="d-flex align-items-center gap-1">
                                                <i className="fa-solid fa-sliders text-warning" /> 100% Customized
                                            </span>
                                        </div>
                                    </div>
                                </form>
                            )}
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
