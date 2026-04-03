"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import TurnstileWidget from "@/components/shared/form/TurnstileWidget";
import Swal from "sweetalert2";

const GCCBrochureModal = ({ isOpen, onClose, brochureLink }) => {
    const [mounted, setMounted] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

    useEffect(() => {
        setMounted(true);
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "auto";
        }
        return () => {
            document.body.style.overflow = "auto";
        };
    }, [isOpen]);

    if (!isOpen || !mounted) return null;

    const handleSubmit = async (event) => {
        event.preventDefault();
        setIsSubmitting(true);

        try {
            const form = event.currentTarget;
            const formData = new FormData(form);
            const turnstileToken = formData.get("cf-turnstile-response");

            if (!turnstileToken && turnstileSiteKey) {
                throw new Error("Please complete the security verification.");
            }

            const name = formData.get("name");
            const email = formData.get("email");
            const phone = formData.get("phone");

            // Split name for API
            const nameParts = name.trim().split(/\s+/);
            const firstName = nameParts[0];
            const lastName = nameParts.length > 1 ? nameParts.slice(1).join(" ") : "Brochure Lead";

            // Submit lead to API
            await fetch("/api/gcc-contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    firstName: firstName,
                    lastName: lastName,
                    email: email,
                    mobile: phone,
                    subject: "Brochure Download Request",
                    message: `Source: GCC Brochure Modal. Email: ${email}, Phone: ${phone}`,
                    turnstileToken,
                }),
            });

            // Trigger download
            const link = document.createElement("a");
            link.href = brochureLink || "/data/gccenfycon-compressed.pdf";
            link.download = (brochureLink || "enfycon-gcc-brochure.pdf").split("/").pop();
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);

            Swal.fire({
                icon: "success",
                title: "Download Started",
                text: "Your brochure download has started successfully.",
                confirmButtonColor: "#4361ee",
            });

            onClose();
        } catch (error) {
            Swal.fire({
                icon: "error",
                title: "Oops...",
                text: error.message,
                confirmButtonColor: "#4361ee",
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    const overlayStyle = {
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        backgroundColor: "rgba(2, 8, 40, 0.9)",
        backdropFilter: "blur(12px)",
        zIndex: 10000,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px"
    };

    const containerStyle = {
        backgroundColor: "rgba(7, 16, 34, 0.98)",
        border: "1px solid rgba(67, 97, 238, 0.3)",
        borderRadius: "24px",
        width: "100%",
        maxWidth: "600px",
        padding: "50px 40px",
        position: "relative",
        boxShadow: "0 25px 60px rgba(0, 0, 0, 0.5)",
        textAlign: "left"
    };

    const closeButtonStyle = {
        position: "absolute",
        top: "20px",
        right: "20px",
        background: "transparent",
        border: "none",
        color: "rgba(255, 255, 255, 0.6)",
        fontSize: "24px",
        cursor: "pointer",
        lineHeight: "1"
    };

    const inputStyle = {
        width: "100%",
        background: "transparent",
        border: "none",
        borderBottom: "1px solid rgba(255, 255, 255, 0.2)",
        padding: "12px 0",
        marginBottom: "25px",
        fontSize: "16px",
        color: "#ffffff",
        outline: "none",
        transition: "border-color 0.3s"
    };

    const modalContent = (
        <div style={overlayStyle} onClick={onClose} className="gcc-modal-overlay">
            <div style={containerStyle} onClick={(e) => e.stopPropagation()} className="gcc-modal-container">
                <button style={closeButtonStyle} onClick={onClose} title="Close">
                    &times;
                </button>
                
                <h2 style={{ 
                    fontSize: "36px", 
                    fontWeight: "800", 
                    color: "#ffffff", 
                    marginBottom: "10px",
                    fontFamily: "inherit"
                }}>
                    Download <span style={{ color: "#4361ee" }}>GCC Brochure.</span>
                </h2>
                <p style={{ 
                    fontSize: "15px", 
                    color: "rgba(255, 255, 255, 0.7)", 
                    marginBottom: "35px" 
                }}>
                    Please provide your details to download the brochure.
                </p>

                <form onSubmit={handleSubmit}>
                    <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
                        <input 
                            type="text" 
                            name="name" 
                            placeholder="Full Name *" 
                            required 
                            style={inputStyle}
                            onFocus={(e) => e.target.style.borderBottomColor = "#4361ee"}
                            onBlur={(e) => e.target.style.borderBottomColor = "rgba(255, 255, 255, 0.2)"}
                        />
                        <input 
                            type="email" 
                            name="email" 
                            placeholder="Work Email *" 
                            required 
                            style={inputStyle}
                            onFocus={(e) => e.target.style.borderBottomColor = "#4361ee"}
                            onBlur={(e) => e.target.style.borderBottomColor = "rgba(255, 255, 255, 0.2)"}
                        />
                        <input 
                            type="tel" 
                            name="phone" 
                            placeholder="Phone Number *" 
                            required 
                            style={inputStyle}
                            onFocus={(e) => e.target.style.borderBottomColor = "#4361ee"}
                            onBlur={(e) => e.target.style.borderBottomColor = "rgba(255, 255, 255, 0.2)"}
                        />
                    </div>

                    {turnstileSiteKey && (
                        <div style={{ margin: "20px 0", display: "flex", justifyContent: "flex-start" }}>
                            <TurnstileWidget siteKey={turnstileSiteKey} theme="dark" />
                        </div>
                    )}

                    <div style={{ marginTop: "30px" }}>
                        <button 
                            type="submit" 
                            disabled={isSubmitting}
                            style={{
                                backgroundColor: "#4361ee",
                                color: "#ffffff",
                                padding: "12px 25px",
                                borderRadius: "50px",
                                border: "none",
                                fontSize: "16px",
                                fontWeight: "700",
                                cursor: "pointer",
                                display: "flex",
                                alignItems: "center",
                                gap: "15px",
                                transition: "all 0.3s ease"
                            }}
                            onMouseOver={(e) => e.currentTarget.style.transform = "translateY(-2px)"}
                            onMouseOut={(e) => e.currentTarget.style.transform = "translateY(0)"}
                        >
                            {isSubmitting ? "Processing..." : "Download Now"}
                            <div style={{
                                background: "#111",
                                width: "32px",
                                height: "32px",
                                borderRadius: "50%",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center"
                            }}>
                                <i className="fa-solid fa-arrow-right" style={{ fontSize: "14px" }}></i>
                            </div>
                        </button>
                    </div>
                    <p style={{ 
                        marginTop: "20px", 
                        fontSize: "13px", 
                        color: "rgba(255, 255, 255, 0.5)",
                        fontStyle: "italic" 
                    }}>
                        This site is protected by Cloudflare Turnstile.
                    </p>
                </form>
            </div>
        </div>
    );

    return typeof document !== "undefined" 
        ? createPortal(modalContent, document.body) 
        : null;
};

export default GCCBrochureModal;
