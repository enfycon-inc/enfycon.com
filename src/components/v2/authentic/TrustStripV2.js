import React from "react";

const TrustStripV2 = () => {
    const items = [
        "AI-Native",
        "Global Talent",
        "Industry Expertise",
        "Outcome Driven"
    ];

    return (
        <section className="py-4" style={{ backgroundColor: "#0b1329", borderBottom: "1px solid rgba(255, 255, 255, 0.08)" }}>
            <div className="container">
                <div className="row g-3 text-center align-items-center justify-content-between">
                    {items.map((item, idx) => (
                        <div key={idx} className="col-6 col-md-3">
                            <div className="d-flex align-items-center justify-content-center gap-2">
                                <span style={{ width: "8px", height: "8px", borderRadius: "50%", backgroundColor: "var(--tj-color-theme-primary, #2563eb)" }} />
                                <span className="text-white fw-bold" style={{ fontSize: "15px", letterSpacing: "0.03em" }}>
                                    {item}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TrustStripV2;
