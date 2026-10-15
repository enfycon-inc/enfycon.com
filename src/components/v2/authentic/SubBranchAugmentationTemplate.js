"use client";

import React from "react";
import Link from "next/link";
import FullScreenHero from "@/components/sections/hero/FullScreenHero";
import ApproachSection from "@/components/sections/services/cyber/ApproachSection";
import KeyBenefitsExperimental from "@/components/sections/services/KeyBenefitsExperimental";
import WhyUsSection from "@/components/sections/services/WhyUsSection";
import Faq2 from "@/components/sections/faq/Faq2";
import ResourceAugmentationModels from "@/components/sections/services/ResourceAugmentationModels";
import ResourceAugmentationFramework from "@/components/sections/services/ResourceAugmentationFramework";

export default function SubBranchAugmentationTemplate({ data, currentSlug }) {
    if (!data) return <div>Data not found</div>;

    const {
        title,
        desc,
        img,
        img4,
        overview,
        catchyTitle,
        breadcrums,
        modelsTitle,
        modelsSubtitle,
        models,
        comparison,
        frameworkTitle,
        frameworkSubtitle,
        frameworkStages,
        challenges,
        keyBenefits,
        keyBenefitsDescription,
        whyUsItems,
        faqs,
        cta
    } = data;

    const approachItems = challenges?.map((challenge) => ({
        title: challenge.title,
        desc: challenge.desc,
        icon: challenge.icon || "fa-regular fa-shield-exclamation"
    }));

    const productUseCaseItems = keyBenefits?.map((benefit) => ({
        title: benefit.title,
        icon: benefit.icon || "fa-regular fa-star",
        items: benefit.items || [benefit.desc]
    }));

    const mappedFaqs = faqs?.map((faq) => ({
        title: faq.question,
        desc: faq.answer
    }));

    const overviewParagraphs = overview ? overview.split("\n").filter((p) => p.trim().length > 0) : [];

    // FullScreenHero automatically appends `title` at the end of the breadcrumb list.
    // Therefore, breadcrumbs array should only contain preceding parent hierarchy.
    const heroBreadcrumbs = [
        { name: "Services", path: "/services" },
        { name: "Resource Augmentation", path: "/services/resource-augmentation" }
    ];

    return (
        <div className="cyber-security-wrapper resource-augmentation-page subbranch-page">
            {/* 1. FullScreenHero - Exact Live Reference Component */}
            <FullScreenHero
                title={title}
                text={desc}
                breadcrums={heroBreadcrumbs}
                image={img4 || img}
            />

            {/* 2. Overview Section - Exact Live Reference Layout */}
            <section className="section-gap">
                <div className="container">
                    <div className="row">
                        <div className="col-12">
                            <div className="overview-content">
                                <div className="mb-4">
                                    <h2
                                        className="title h2 fw-bold text-primary mb-4 position-relative ps-4"
                                        style={{ borderLeft: "5px solid #2563eb", lineHeight: "1.35", color: "#2563eb" }}
                                    >
                                        {catchyTitle || "Extend Your Team. Add the Right Resources. Accelerate Delivery."}
                                    </h2>
                                </div>

                                <div className="overview-text">
                                    {overviewParagraphs.map((paragraph, index) => {
                                        if (index === 0) {
                                            return (
                                                <div
                                                    key={index}
                                                    className="p-4 mb-4 rounded-4 shadow-sm"
                                                    style={{
                                                        backgroundColor: "#f8fafc",
                                                        borderLeft: "4px solid #3b82f6",
                                                        border: "1px solid #e2e8f0",
                                                        transition: "all 0.3s ease"
                                                    }}
                                                >
                                                    <p className="mb-0 text-dark fw-medium" style={{ fontSize: "18px", lineHeight: "1.7" }}>
                                                        {paragraph}
                                                    </p>
                                                </div>
                                            );
                                        }
                                        return (
                                            <div
                                                key={index}
                                                className="d-flex align-items-start gap-3 mb-3 p-3 rounded-3"
                                                style={{
                                                    backgroundColor: "#ffffff",
                                                    border: "1px solid #f1f5f9",
                                                    boxShadow: "0 2px 8px rgba(0, 0, 0, 0.02)"
                                                }}
                                            >
                                                <div
                                                    className="rounded-circle d-flex align-items-center justify-content-center mt-1"
                                                    style={{
                                                        width: "28px",
                                                        height: "28px",
                                                        background: "#eff6ff",
                                                        color: "#2563eb",
                                                        flexShrink: 0
                                                    }}
                                                >
                                                    <i className="fa-solid fa-chevron-right" style={{ fontSize: "12px" }}></i>
                                                </div>
                                                <p className="mb-0 text-secondary" style={{ fontSize: "16px", lineHeight: "1.75" }}>
                                                    {paragraph}
                                                </p>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. Interactive Models Section - Exact Live Reference Component */}
            {models && models.length > 0 && (
                <ResourceAugmentationModels
                    models={models}
                    title={modelsTitle}
                    subtitle={modelsSubtitle}
                />
            )}

            {/* 4. Comparison Section: Traditional Sourcing vs. Dedicated Augmentation */}
            {comparison && (
                <section className="section-gap" style={{ backgroundColor: "#ffffff" }}>
                    <div className="container">
                        <div className="row mb-5">
                            <div className="col-lg-8">
                                <span
                                    className="sub-title"
                                    style={{
                                        color: "#2563eb",
                                        fontWeight: "600",
                                        textTransform: "uppercase",
                                        letterSpacing: "1px",
                                        fontSize: "13px"
                                    }}
                                >
                                    Model Comparison
                                </span>
                                <h2 className="title h2 fw-bold text-dark mt-2 mb-3">
                                    {comparison.traditional.title} vs. {comparison.augmentation.title}
                                </h2>
                                <p className="text-secondary mb-0" style={{ fontSize: "16px", lineHeight: "1.7" }}>
                                    {comparison.summary}
                                </p>
                            </div>
                        </div>

                        <div className="row g-4 align-items-stretch">
                            {/* Traditional Card */}
                            <div className="col-md-6 d-flex">
                                <div
                                    className="card border-0 rounded-4 p-4 p-lg-5 w-100 shadow-sm d-flex flex-column"
                                    style={{
                                        backgroundColor: "#ffffff",
                                        border: "1px solid #cbd5e1",
                                        borderLeft: "4px solid #94a3b8"
                                    }}
                                >
                                    <div className="d-flex align-items-center gap-3 mb-3">
                                        <div
                                            className="rounded-circle d-flex align-items-center justify-content-center"
                                            style={{ width: "44px", height: "44px", backgroundColor: "#f1f5f9", color: "#64748b" }}
                                        >
                                            <i className="fa-regular fa-briefcase fs-5"></i>
                                        </div>
                                        <div>
                                            <h3 className="h5 fw-bold text-dark mb-0">{comparison.traditional.title}</h3>
                                            <span className="text-muted small fw-semibold">Conventional Sourcing Sequence</span>
                                        </div>
                                    </div>

                                    <p className="text-secondary mb-4" style={{ fontSize: "15px", lineHeight: "1.65" }}>
                                        {comparison.traditional.focus}
                                    </p>

                                    <div className="mt-auto pt-3 border-top">
                                        <div
                                            className="text-muted small fw-semibold mb-2"
                                            style={{ fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.5px" }}
                                        >
                                            Standard Hiring Sequence
                                        </div>
                                        <div className="d-flex flex-wrap align-items-center gap-2">
                                            {comparison.traditional.steps.map((step, idx) => (
                                                <React.Fragment key={idx}>
                                                    <span
                                                        className="badge bg-light text-dark border px-3 py-2 rounded-2 fw-semibold"
                                                        style={{ fontSize: "13px" }}
                                                    >
                                                        {step}
                                                    </span>
                                                    {idx < comparison.traditional.steps.length - 1 && (
                                                        <i className="fa-solid fa-arrow-right text-muted small"></i>
                                                    )}
                                                </React.Fragment>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Augmentation Card */}
                            <div className="col-md-6 d-flex">
                                <div
                                    className="card border-0 rounded-4 p-4 p-lg-5 w-100 shadow-sm d-flex flex-column"
                                    style={{
                                        backgroundColor: "#ffffff",
                                        border: "1px solid #cbd5e1",
                                        borderLeft: "4px solid #2563eb"
                                    }}
                                >
                                    <div className="d-flex align-items-center gap-3 mb-3">
                                        <div
                                            className="rounded-circle d-flex align-items-center justify-content-center"
                                            style={{ width: "44px", height: "44px", backgroundColor: "#eff6ff", color: "#2563eb" }}
                                        >
                                            <i className="fa-regular fa-bolt fs-5"></i>
                                        </div>
                                        <div>
                                            <h3 className="h5 fw-bold text-dark mb-0">{comparison.augmentation.title}</h3>
                                            <span className="text-primary small fw-semibold">Elastic Capacity Integration</span>
                                        </div>
                                    </div>

                                    <p className="text-secondary mb-4" style={{ fontSize: "15px", lineHeight: "1.65" }}>
                                        {comparison.augmentation.focus}
                                    </p>

                                    <div className="mt-auto pt-3 border-top">
                                        <div
                                            className="text-primary small fw-semibold mb-2"
                                            style={{ fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.5px" }}
                                        >
                                            Augmentation Delivery Sequence
                                        </div>
                                        <div className="d-flex flex-wrap align-items-center gap-2">
                                            {comparison.augmentation.steps.map((step, idx) => (
                                                <React.Fragment key={idx}>
                                                    <span
                                                        className="badge bg-light text-primary border border-primary px-3 py-2 rounded-2 fw-semibold"
                                                        style={{ fontSize: "13px" }}
                                                    >
                                                        {step}
                                                    </span>
                                                    {idx < comparison.augmentation.steps.length - 1 && (
                                                        <i className="fa-solid fa-arrow-right text-primary small"></i>
                                                    )}
                                                </React.Fragment>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            )}

            {/* 5. The Enfycon 6-Step Interactive Framework */}
            <ResourceAugmentationFramework
                stages={frameworkStages}
                title={frameworkTitle}
                subtitle={frameworkSubtitle}
            />

            {/* 6. Challenges Section (ApproachSection) */}
            {approachItems && (
                <ApproachSection
                    approach={{
                        title: `Why ${title}?`,
                        desc: "Traditional approaches to scaling capacity introduce friction, high overhead, and unpredictable outcomes.",
                        items: approachItems
                    }}
                />
            )}

            {/* 7. Key Benefits / When Should You Consider (KeyBenefitsExperimental) */}
            {productUseCaseItems && (
                <KeyBenefitsExperimental
                    title={`When Should You Consider ${title}?`}
                    subtitle={keyBenefitsDescription}
                    items={productUseCaseItems}
                />
            )}

            {/* 8. Why Us Section (What Makes enfycon Different) */}
            {whyUsItems && (
                <WhyUsSection
                    items={whyUsItems}
                    title="What Makes enfycon Different?"
                    subtitle="Our specialized vetting, rapid deployment SLAs, and dedicated delivery management provide unmatched agility."
                />
            )}

            {/* 9. FAQ Section (Faq2) */}
            {mappedFaqs && (
                <Faq2
                    data={mappedFaqs}
                    type={2}
                    title="Frequently Asked Questions"
                    rightTitle="Common Inquiries"
                />
            )}

            {/* 10. CTA Section - Clean Enterprise Standard */}
            <section className="section-gap" style={{ backgroundColor: "#ffffff", borderTop: "1px solid #e2e8f0" }}>
                <div className="container">
                    <div
                        className="p-5 rounded-4 shadow-sm text-center"
                        style={{ backgroundColor: "#f8fafc", border: "1px solid #e2e8f0" }}
                    >
                        <h2 className="display-6 fw-bold text-dark mb-3">
                            {cta?.title || "Your Projects Change. Your Resources Should Too."}
                        </h2>
                        <p
                            className="text-secondary mb-4 mx-auto"
                            style={{ maxWidth: "700px", fontSize: "17px", lineHeight: "1.7" }}
                        >
                            {cta?.desc ||
                                "You don't always need a bigger permanent workforce. Sometimes, you simply need the right resources at the right time. Let's build the right team for your next initiative."}
                        </p>
                        <div>
                            <Link
                                href={cta?.btnLink || "/contact-us"}
                                className="btn btn-primary px-4 py-3 rounded-3 fw-semibold"
                                style={{ backgroundColor: "#2563eb", borderColor: "#2563eb" }}
                            >
                                {cta?.btnText || "Schedule a Consultation"} <i className="fa-solid fa-arrow-right ms-2"></i>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
