"use client";

import React from "react";

export default function ManageCookiesButton() {
    const handleClick = (e) => {
        e.preventDefault();
        if (typeof window !== "undefined" && window.showCookieConsent) {
            window.showCookieConsent();
        } else {
            console.warn("showCookieConsent handler is not initialized.");
        }
    };

    return (
        <button 
            onClick={handleClick}
            className="tj-primary-btn"
            style={{
                padding: "12px 28px",
                background: "linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)",
                color: "#ffffff",
                border: "none",
                borderRadius: "30px",
                fontWeight: "600",
                fontSize: "15px",
                cursor: "pointer",
                boxShadow: "0 4px 20px rgba(79, 70, 229, 0.35)",
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                transition: "transform 0.2s ease, box-shadow 0.2s ease"
            }}
            onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow = "0 6px 25px rgba(79, 70, 229, 0.5)";
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 4px 20px rgba(79, 70, 229, 0.35)";
            }}
        >
            <i className="fa-solid fa-cookie-bite"></i>
            Manage Cookie Preferences
        </button>
    );
}
