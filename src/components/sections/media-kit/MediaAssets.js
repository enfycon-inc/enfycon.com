"use client";

import React from 'react';
import { Colors } from '../../gcc-solutions/Constants';

const MediaAssets = () => {
    const logos = [
        { name: "Full Logo - Light Background", path: "/images/media-kit/full-logo-light.png", downloadName: "full-logo-light.png", darkBg: false },
        { name: "Full Logo - Dark Background", path: "/images/media-kit/full-logo-dark.png", downloadName: "full-logo-dark.png", darkBg: true },
        { name: "Multi-color Icon Mark", path: "/images/media-kit/multicolor-icon.png", downloadName: "multicolor-icon.png", darkBg: false },
        { name: "Dark Blue Icon", path: "/images/media-kit/dark-blue-icon.png", downloadName: "dark-blue-icon.png", darkBg: false },
        { name: "White Full Logo (High Contrast)", path: "/images/media-kit/white-full-logo.png", downloadName: "white-full-logo.png", darkBg: true },
        { name: "Vibrant Icon - Dark Theme", path: "/images/media-kit/vibrant-icon-dark.png", downloadName: "vibrant-icon-dark.png", darkBg: true },
        { name: "Deep Blue Icon Variant", path: "/images/media-kit/deep-blue-icon.png", downloadName: "deep-blue-icon.png", darkBg: false },
        { name: "Dark Blue Wordmark", path: "/images/media-kit/dark-blue-wordmark.png", downloadName: "dark-blue-wordmark.png", darkBg: false },
        { name: "White Emblem Variant", path: "/images/media-kit/white-emblem.png", downloadName: "white-emblem.png", darkBg: true },
        { name: "Premium Signature Logo", path: "/images/media-kit/premium-signature.png", downloadName: "premium-signature.png", darkBg: true },
    ];

    const handleDownload = (path, name) => {
        const link = document.createElement('a');
        link.href = path;
        link.download = name;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <section className="media-assets-section" style={{ padding: "100px 0", background: "#f8fafc" }}>
            <div className="container">
                <div style={{ textAlign: "center", marginBottom: "70px" }}>
                    <h2 style={{ fontSize: "2.8rem", fontWeight: 900, color: Colors.navy }}>Brand <span style={{ color: Colors.blue }}>Assets</span></h2>
                    <p style={{ fontSize: "1.1rem", color: Colors.gray, marginTop: "1rem" }}>Download our official logos and brand marks in high resolution PNG format.</p>
                </div>

                <div style={{ 
                    display: "grid", 
                    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", 
                    gap: "2rem" 
                }}>
                    {logos.map((logo, idx) => (
                        <div key={idx} style={{ 
                            padding: "2rem", 
                            background: Colors.white, 
                            borderRadius: "16px", 
                            border: `1px solid ${Colors.border}`, 
                            display: "flex", 
                            flexDirection: "column", 
                            alignItems: "center",
                            gap: "1.5rem",
                            boxShadow: "0 10px 25px rgba(2, 8, 40, 0.03)",
                            transition: "all 0.3s ease"
                        }} className="logo-card">
                            <div style={{ 
                                width: "100%", 
                                height: "150px", 
                                display: "flex", 
                                alignItems: "center", 
                                justifyContent: "center",
                                background: logo.darkBg ? "#020828" : "transparent",
                                borderRadius: "8px",
                                padding: "1rem"
                            }}>
                                <img 
                                    src={logo.path} 
                                    alt={logo.name} 
                                    style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }} 
                                />
                            </div>
                            <div style={{ textAlign: "center", width: "100%" }}>
                                <h4 style={{ fontSize: "1rem", fontWeight: 700, color: Colors.navy, marginBottom: "1rem" }}>{logo.name}</h4>
                                <button 
                                    onClick={() => handleDownload(logo.path, logo.downloadName)}
                                    style={{ 
                                        width: "100%",
                                        padding: "10px 20px",
                                        background: "transparent",
                                        border: `2px solid ${Colors.blue}`,
                                        color: Colors.blue,
                                        borderRadius: "8px",
                                        fontWeight: 600,
                                        cursor: "pointer",
                                        transition: "all 0.3s ease"
                                    }}
                                    onMouseOver={(e) => {
                                        e.currentTarget.style.background = Colors.blue;
                                        e.currentTarget.style.color = Colors.white;
                                    }}
                                    onMouseOut={(e) => {
                                        e.currentTarget.style.background = "transparent";
                                        e.currentTarget.style.color = Colors.blue;
                                    }}
                                >
                                    Download PNG
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <style jsx>{`
                .logo-card:hover {
                    transform: translateY(-5px);
                    box-shadow: 0 15px 35px rgba(2, 8, 40, 0.08);
                }
            `}</style>
        </section>
    );
};

export default MediaAssets;
