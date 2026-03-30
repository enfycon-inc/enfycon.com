"use client";

import React from "react";

const PrintButton = ({ pdfUrl = "/data/code-of-ethics.pdf" }) => {
    return (
        <div style={{ position: "relative", zIndex: 9999, display: "inline-block", pointerEvents: "auto" }}>
            <a
                href={pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                download="enfycon-code-of-ethics.pdf"
                className="tj-primary-btn"
                style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "10px",
                    textDecoration: "none",
                    cursor: "pointer",
                    pointerEvents: "auto"
                }}
            >
                <span className="btn-text" style={{ pointerEvents: "none" }}>
                    <span>Download PDF Version</span>
                </span>
                <span className="btn-icon" style={{ pointerEvents: "none" }}>
                    <i className="fa-regular fa-file-pdf"></i>
                </span>
            </a>
        </div>
    );
};

export default PrintButton;
