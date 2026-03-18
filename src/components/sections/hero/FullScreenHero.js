import Link from "next/link";
import React from "react";

const FullScreenHero = ({ title, text, breadcrums = [], image, id, ctaText, ctaLink, trustPoints = [] }) => {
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
                                    <Link href={ctaLink} className="tj-primary-btn">
                                        <span className="btn-text">
                                            <span>{ctaText}</span>
                                        </span>
                                        <span className="btn-icon">
                                            <i className="tji-arrow-right-long"></i>
                                        </span>
                                    </Link>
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
