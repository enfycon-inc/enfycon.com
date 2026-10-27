import React from "react";
import Link from "next/link";

const SustainabilityClosingCta = ({ data }) => {
    return (
        <section className="sustainability-closing-section">
            <div className="container">
                <div className="closing-card">
                    <h2 className="closing-title">{data.title}</h2>
                    <p className="closing-desc">{data.desc}</p>
                    <Link href={data.ctaLink} className="btn-closing-cta">
                        <span>{data.ctaText}</span>
                        <i className="fa-regular fa-arrow-right"></i>
                    </Link>
                    <p className="closing-subtext">{data.subtext}</p>
                </div>
            </div>
        </section>
    );
};

export default SustainabilityClosingCta;
