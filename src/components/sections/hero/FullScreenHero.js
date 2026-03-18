import Link from "next/link";
import React from "react";
import { ScrollSmoother } from "@/libs/gsap.config";

const FullScreenHero = ({ title, text, breadcrums = [], image, id, ctaText, ctaLink, trustPoints = [] }) => {
    const isAnchorCta = ctaLink?.startsWith("#");

    const handleCtaClick = (event) => {
        if (!isAnchorCta) return;

        event.preventDefault();
        event.stopPropagation();

        const targetId = ctaLink.slice(1);
        const targetElement = document.getElementById(targetId);
        if (!targetElement) return;

        const smoother = ScrollSmoother.get();
        if (smoother) {
            smoother.scrollTo(targetElement, true, "top 100");
        } else {
            targetElement.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    };

    return (
        <section id={id} className="tj-industry-hero">
            <div
                className="industry-hero-bg"
                style={{
                    backgroundImage: `url('${image ? image : "/images/bg/service-banner.jpg"}')`,
                }}
            ></div>
            <div className="container">
                <div className="row">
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
                                <span>Overview</span>
                            </div>
                            <h1 className="title">{title}</h1>
                            <div className="desc">
                                {Array.isArray(text) ? (
                                    text.map((paragraph, index) => (
                                        <p key={index}>{paragraph}</p>
                                    ))
                                ) : (
                                    <p>{text}</p>
                                )}
                            </div>
                            <div className="tj-industry-hero-button">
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
                            </div>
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
