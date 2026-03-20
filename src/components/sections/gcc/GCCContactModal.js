"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import GCCContactFormGlobal from "./GCCContactFormGlobal";

const GCCContactModal = ({ isOpen, onClose }) => {
    const [mounted, setMounted] = useState(false);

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
        maxWidth: "700px",
        padding: "30px 40px",
        position: "relative",
        boxShadow: "0 25px 60px rgba(0, 0, 0, 0.5)",
        maxHeight: "95vh",
        overflowY: "auto"
    };

    const closeButtonStyle = {
        position: "absolute",
        top: "15px",
        right: "20px",
        background: "transparent",
        border: "none",
        color: "rgba(255, 255, 255, 0.6)",
        fontSize: "24px",
        cursor: "pointer",
        lineHeight: "1",
        zIndex: 100
    };

    const modalContent = (
        <div style={overlayStyle} onClick={onClose} className="gcc-modal-overlay-custom">
            <div style={containerStyle} onClick={(e) => e.stopPropagation()} className="gcc-modal-container-custom">
                <button style={closeButtonStyle} onClick={onClose} title="Close">
                    &times;
                </button>
                <div style={{ width: "100%" }}>
                    <GCCContactFormGlobal source="Hero Pop-up" onClose={onClose} />
                </div>
            </div>
        </div>
    );

    return typeof document !== "undefined" 
        ? createPortal(modalContent, document.body) 
        : null;
};

export default GCCContactModal;
