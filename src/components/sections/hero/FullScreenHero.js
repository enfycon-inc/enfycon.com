"use client";
import Link from "next/link";
import React from "react";
import { ScrollSmoother } from "@/libs/gsap.config";

import { motion } from "motion/react";

const FullScreenHero = ({
    title,
    text,
    breadcrums = [],
    currentName,
    image,
    bgImage,
    id,
    ctaText,
    ctaLink,
    cta2Text,
    cta2Link,
    cta2Icon,
    isGated,
    isConsultationModal,
    onCtaClick,
    onBrochureClick,
    trustPoints = []
}) => {
    const isAnchorCta = ctaLink?.startsWith("#");

    const handleConsultationClick = (e) => {
        if (e) e.preventDefault();
        if (onCtaClick) {
            onCtaClick();
        }
    };

    const handleCtaClick = (e) => {
        if (isConsultationModal) {
            handleConsultationClick(e);
        } else if (isAnchorCta) {
            e.preventDefault();
            const targetId = ctaLink.slice(1);
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
                const smoother = ScrollSmoother.get();
                if (smoother) {
                    smoother.scrollTo(targetElement, true, "top 100");
                } else {
                    targetElement.scrollIntoView({ behavior: "smooth", block: "start" });
                }
            }
        }
    };

    const handleBrochureClick = (e) => {
        if (onBrochureClick) {
            e.preventDefault();
            onBrochureClick();
            return;
        }
        if (isGated) {
            handleGatedDownload(e);
        }
    };

    const handleGatedDownload = async (e) => {
        if (!isGated) return;
        e.preventDefault();

        const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
        const { default: Swal } = await import("sweetalert2");

        const { value: formValues } = await Swal.fire({
            title: "Download GCC Brochure",
            html:
                '<div style="text-align: left;">' +
                '<p style="font-size: 14px; color: #666; margin-bottom: 20px;">Please provide your details to download the brochure.</p>' +
                '<input id="swal-name" class="swal2-input" placeholder="Full Name" style="width: 100%; margin: 10px 0;">' +
                '<input id="swal-email" class="swal2-input" placeholder="Work Email" style="width: 100%; margin: 10px 0;">' +
                '<input id="swal-phone" class="swal2-input" placeholder="Phone Number (e.g. +91 9876543210)" style="width: 100%; margin: 10px 0;">' +
                '<div id="swal-turnstile" style="margin-top: 15px; display: flex; justify-content: center;"></div>' +
                "</div>",
            focusConfirm: false,
            showCancelButton: true,
            confirmButtonText: "Download Now",
            confirmButtonColor: "var(--tj-color-theme-primary)",
            didRender: () => {
                if (window.turnstile && turnstileSiteKey) {
                    window.turnstile.render("#swal-turnstile", {
                        sitekey: turnstileSiteKey,
                        theme: "light",
                    });
                }
            },
            preConfirm: () => {
                const name = document.getElementById("swal-name").value;
                const email = document.getElementById("swal-email").value;
                const phone = document.getElementById("swal-phone").value;
                const turnstileToken = document.querySelector('[name="cf-turnstile-response"]')?.value;

                if (!name || !email || !phone) {
                    Swal.showValidationMessage("Please enter name, email and phone number");
                    return false;
                }
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(email)) {
                    Swal.showValidationMessage("Please enter a valid work email");
                    return false;
                }
                // Basic phone validation (at least 10 digits, optional +)
                const phoneRegex = /^\+?[\d\s-]{10,15}$/;
                if (!phoneRegex.test(phone.replace(/\s/g, ""))) {
                    Swal.showValidationMessage("Please enter a valid phone number (min 10 digits)");
                    return false;
                }
                if (!turnstileToken) {
                    Swal.showValidationMessage("Please complete the security verification");
                    return false;
                }
                return { name, email, phone, turnstileToken };
            },
        });

        if (formValues) {
            try {
                // Split name for API
                const nameParts = formValues.name.trim().split(/\s+/);
                const firstName = nameParts[0];
                const lastName = nameParts.length > 1 ? nameParts.slice(1).join(" ") : "Download Lead";

                // Submit lead to API
                await fetch("/api/gcc-contact", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        firstName: firstName,
                        lastName: lastName,
                        email: formValues.email,
                        mobile: formValues.phone,
                        subject: "Brochure Download",
                        message: `Lead captured from GCC Brochure Download button. Email: ${formValues.email}, Phone: ${formValues.phone}`,
                        turnstileToken: formValues.turnstileToken,
                    }),
                });

                // Trigger download
                const link = document.createElement("a");
                link.href = cta2Link;
                link.download = cta2Link.split("/").pop();
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);

                Swal.fire({
                    icon: "success",
                    title: "Download Started",
                    text: "Your brochure download has started successfully.",
                    confirmButtonColor: "var(--tj-color-theme-primary)",
                });
            } catch (error) {
                console.error("Lead submission failed:", error);
                // Still allow download even if lead submission fails to not block user
                window.location.href = cta2Link;
            }
        }
    };

    const heroBg = image || bgImage || "/images/bg/service-banner.jpg";

    return (
        <section id={id} className="tj-industry-hero">
            <div
                className="industry-hero-bg"
                style={{
                    backgroundImage: `url('${heroBg}')`,
                }}
            ></div>
            <div className="container" style={{ position: "relative", zIndex: 3 }}>
                <div className="row align-items-center">
                    <div className="col-lg-12">
                        <div className="tj-industry-hero-content">
                            <div className="tj-industry-hero-breadcrumbs">
                                <span>
                                    <i className="tji-home"></i>
                                </span>
                                <span>
                                    <Link href="/">Home</Link>
                                </span>
                                <span>
                                    <i className="tji-arrow-right"></i>
                                </span>
                                {breadcrums?.length
                                    ? breadcrums?.map(({ name, path }, idx) => (
                                        <React.Fragment key={idx}>
                                            <span>
                                                <Link href={path ? path : "/"}>{name}</Link>
                                            </span>
                                            <span>
                                                <i className="tji-arrow-right"></i>
                                            </span>
                                        </React.Fragment>
                                    ))
                                    : ""}
                                <span>{currentName || title || "Overview"}</span>
                            </div>
                            <motion.h1
                                className="title"
                                initial={{ opacity: 0, y: 28 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                            >
                                {title}
                            </motion.h1>
                            <motion.div
                                className="desc"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                            >
                                {Array.isArray(text) ? (
                                    text.map((paragraph, index) => (
                                        <p key={index}>{paragraph}</p>
                                    ))
                                ) : (
                                    <p>{text}</p>
                                )}
                            </motion.div>
                            <motion.div
                                className="tj-industry-hero-button"
                                initial={{ opacity: 0, y: 18 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.65, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
                                style={{ display: "flex", gap: "15px", flexWrap: "wrap", alignItems: "center" }}
                            >
                                {ctaText && ctaLink ? (
                                    isAnchorCta ? (
                                        <button type="button" className="tj-primary-btn" onClick={handleCtaClick}>
                                            <span className="btn-text">
                                                <span>{ctaText}</span>
                                            </span>
                                            <span className="btn-icon">
                                                <i className="tji-arrow-right-long"></i>
                                            </span>
                                        </button>
                                    ) : (
                                        <Link href={ctaLink} className="tj-primary-btn">
                                            <span className="btn-text">
                                                <span>{ctaText}</span>
                                            </span>
                                            <span className="btn-icon">
                                                <i className="tji-arrow-right-long"></i>
                                            </span>
                                        </Link>
                                    )
                                ) : null}

                                {cta2Text && cta2Link ? (
                                    <button
                                        onClick={handleBrochureClick}
                                        className="tj-primary-btn"
                                        style={{ cursor: "pointer", border: "none" }}
                                    >
                                        <span className="btn-text">
                                            <span>{cta2Text}</span>
                                        </span>
                                        <span className="btn-icon">
                                            <i className={cta2Icon ? cta2Icon : "fa-regular fa-download"}></i>
                                        </span>
                                    </button>
                                ) : null}
                            </motion.div>
                        </div>
                    </div>
                </div>
            </div>

            {trustPoints?.length ? (
                <div className="tj-industry-hero-trust-strip">
                    <div className="container">
                        <div className="row g-3">
                            {trustPoints.map((point) => (
                                <div className="col-lg-4 col-md-6" key={point}>
                                    <div className="trust-item">{point}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            ) : null}
        </section>
    );
};

export default FullScreenHero;
