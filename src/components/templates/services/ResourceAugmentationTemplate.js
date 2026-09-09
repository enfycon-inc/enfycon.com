import React from "react";
import FullScreenHero from "@/components/sections/hero/FullScreenHero";
import ApproachSection from "@/components/sections/services/cyber/ApproachSection";
import KeyBenefitsExperimental from "@/components/sections/services/KeyBenefitsExperimental";
import WhyUsSection from "@/components/sections/services/WhyUsSection";
import Faq2 from "@/components/sections/faq/Faq2";
import Link from "next/link";
import getALlServices from "@/libs/getALlServices";

const ResourceAugmentationTemplate = async ({ serviceSlug = "resource-augmentation" }) => {
    const services = getALlServices();
    const currentItem = services.find((service) =>
        service.id.toLowerCase() === serviceSlug.toLowerCase() ||
        (service.aliasId && service.aliasId.toLowerCase() === serviceSlug.toLowerCase())
    ) || services.find(s => s.id === "resource-augmentation");

    if (!currentItem) return <div>Service not found</div>;

    const {
        title,
        desc,
        img,
        img4,
        overview,
        catchyTitle,
        challenges,
        keyBenefits,
        keyBenefitsDescription,
        whyUsItems,
        faqs,
        models,
        comparison,
        frameworkSteps
    } = currentItem;

    const breadcrums = [
        { name: "Services", path: "/services" },
        { name: "Digital Engineering", path: "/services/digital-engineering" },
        { name: title || "Resource Augmentation", path: "/services/digital-engineering/resource-augmentation" }
    ];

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

    const mappedFaqs = faqs?.map(faq => ({
        title: faq.question,
        desc: faq.answer
    }));

    const overviewParagraphs = overview ? overview.split('\n').filter(p => p.trim().length > 0) : [];

    return (
        <div className="cyber-security-wrapper resource-augmentation-page">
            <FullScreenHero
                title={title}
                text={desc}
                breadcrums={breadcrums}
                image={img4 || img}
            />

            {/* Overview Section */}
            <section className="section-gap">
                <div className="container">
                    <div className="row">
                        <div className="col-12">
                            <div className="overview-content">
                                <div className="mb-4">
                                    <h2 className="title h2 fw-bold text-primary mb-4 position-relative ps-4" style={{ borderLeft: "5px solid #2563eb", lineHeight: "1.35", color: "#2563eb" }}>
                                        {catchyTitle || 'Extend Your Team. Add the Right Resources. Accelerate Delivery.'}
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

            {/* Our Resource Augmentation Models Section */}
            {models && models.length > 0 && (
                <section className="section-gap" style={{ backgroundColor: "#f8fafc", borderTop: "1px solid #e2e8f0", borderBottom: "1px solid #e2e8f0" }}>
                    <div className="container">
                        <div className="row mb-5">
                            <div className="col-lg-8">
                                <span className="sub-title" style={{ color: "#2563eb", fontWeight: "600", textTransform: "uppercase", letterSpacing: "1px", fontSize: "13px" }}>
                                    Engagement Models
                                </span>
                                <h2 className="title h2 fw-bold text-dark mt-2 mb-3">Our Resource Augmentation Models</h2>
                                <p className="text-secondary mb-0" style={{ fontSize: "16px", lineHeight: "1.7" }}>
                                    Whether you need one specialized engineer today or an entire technical organization for your next phase,
                                    Enfycon builds the right resource structure around your project requirements.
                                </p>
                            </div>
                        </div>

                        <div className="row g-4">
                            {models.map((model, idx) => (
                                <div className="col-lg-4 d-flex" key={model.id || idx}>
                                    <div
                                        className="card border-0 shadow-sm rounded-4 p-4 d-flex flex-column w-100 position-relative"
                                        style={{
                                            backgroundColor: "#ffffff",
                                            border: "1px solid #e2e8f0",
                                            transition: "transform 0.2s ease, box-shadow 0.2s ease"
                                        }}
                                    >
                                        <div className="d-flex justify-content-between align-items-center mb-3">
                                            <span
                                                className="fw-bold"
                                                style={{ color: "#2563eb", fontSize: "20px", letterSpacing: "-0.5px" }}
                                            >
                                                {model.number}
                                            </span>
                                            <div
                                                className="rounded-circle d-flex align-items-center justify-content-center"
                                                style={{ width: "40px", height: "40px", background: "#f1f5f9", color: "#2563eb" }}
                                            >
                                                <i className={`${model.icon || 'fa-regular fa-user-gear'} fs-5`}></i>
                                            </div>
                                        </div>

                                        <h3 className="h5 fw-bold text-dark mb-1">{model.title}</h3>
                                        <div className="text-secondary fw-medium mb-3 small" style={{ color: "#2563eb" }}>{model.tagline}</div>

                                        <p className="text-secondary mb-4" style={{ fontSize: "14px", lineHeight: "1.65" }}>
                                            {model.description}
                                        </p>

                                        {model.items && (
                                            <div className="mb-4">
                                                <div className="fw-semibold text-dark small mb-2" style={{ fontSize: "12px" }}>
                                                    Supported Capabilities
                                                </div>
                                                <div className="d-flex flex-wrap gap-2">
                                                    {model.items.map((item, i) => (
                                                        <span
                                                            key={i}
                                                            className="badge bg-light text-secondary border px-2 py-1 rounded"
                                                            style={{ fontSize: "12px", fontWeight: "500" }}
                                                        >
                                                            {item}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                        )}

                                        {model.clientControls && (
                                            <div className="mb-4">
                                                <div className="fw-semibold text-dark small mb-2" style={{ fontSize: "12px" }}>
                                                    You Control
                                                </div>
                                                <div className="d-flex flex-wrap gap-2">
                                                    {model.clientControls.map((c, i) => (
                                                        <span key={i} className="badge bg-light text-secondary border px-2 py-1 rounded" style={{ fontSize: "12px", fontWeight: "500" }}>
                                                            {c}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                        )}

                                        <div className="mt-auto pt-3 border-top">
                                            <div className="p-3 rounded-3 mb-3" style={{ backgroundColor: "#f8fafc", borderLeft: "3px solid #2563eb" }}>
                                                <span className="fw-semibold text-dark d-block small mb-1">Best for:</span>
                                                <p className="text-secondary mb-0 small" style={{ lineHeight: "1.5" }}>
                                                    {model.bestFor}
                                                </p>
                                            </div>

                                            <Link
                                                href={`/contact-us?subject=${encodeURIComponent(model.title)}`}
                                                className="btn btn-outline-primary btn-sm w-100 rounded-3 py-2 fw-semibold"
                                            >
                                                Request Resource Profile <i className="fa-solid fa-arrow-right ms-1"></i>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* Comparison Section: Traditional Staffing vs. Resource Augmentation */}
            {comparison && (
                <section className="section-gap" style={{ backgroundColor: "#ffffff" }}>
                    <div className="container">
                        <div className="row mb-5">
                            <div className="col-lg-8">
                                <span className="sub-title" style={{ color: "#2563eb", fontWeight: "600", textTransform: "uppercase", letterSpacing: "1px", fontSize: "13px" }}>
                                    Model Comparison
                                </span>
                                <h2 className="title h2 fw-bold text-dark mt-2 mb-3">Resource Augmentation vs. Traditional Staffing</h2>
                                <p className="text-secondary mb-0" style={{ fontSize: "16px", lineHeight: "1.7" }}>
                                    {comparison.summary}
                                </p>
                            </div>
                        </div>

                        <div className="row g-4 align-items-stretch">
                            {/* Traditional Staffing Card */}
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
                                            <i className="fa-regular fa-briefcase fs-5"></i>
                                        </div>
                                        <div>
                                            <h3 className="h5 fw-bold text-dark mb-0">{comparison.traditional.title}</h3>
                                            <span className="text-primary small fw-semibold">Fixed Headcount Sourcing</span>
                                        </div>
                                    </div>

                                    <p className="text-secondary mb-4" style={{ fontSize: "15px", lineHeight: "1.65" }}>
                                        {comparison.traditional.focus}
                                    </p>

                                    <div className="mt-auto pt-3 border-top">
                                        <div className="text-primary small fw-semibold mb-2" style={{ fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                                            Standard Hiring Sequence
                                        </div>
                                        <div className="d-flex flex-wrap align-items-center gap-2">
                                            {comparison.traditional.steps.map((step, idx) => (
                                                <React.Fragment key={idx}>
                                                    <span className="badge bg-light text-primary border border-primary px-3 py-2 rounded-2 fw-semibold" style={{ fontSize: "13px" }}>
                                                        {step}
                                                    </span>
                                                    {idx < comparison.traditional.steps.length - 1 && (
                                                        <i className="fa-solid fa-arrow-right text-primary small"></i>
                                                    )}
                                                </React.Fragment>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Resource Augmentation Card */}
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
                                        <div className="text-primary small fw-semibold mb-2" style={{ fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                                            Augmentation Delivery Sequence
                                        </div>
                                        <div className="d-flex flex-wrap align-items-center gap-2">
                                            {comparison.augmentation.steps.map((step, idx) => (
                                                <React.Fragment key={idx}>
                                                    <span className="badge bg-light text-primary border border-primary px-3 py-2 rounded-2 fw-semibold" style={{ fontSize: "13px" }}>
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

            {/* The Enfycon Resource Augmentation Framework (6 Steps) */}
            {frameworkSteps && (
                <section className="section-gap" style={{ backgroundColor: "#f8fafc", borderTop: "1px solid #e2e8f0", borderBottom: "1px solid #e2e8f0" }}>
                    <div className="container">
                        <div className="row mb-5">
                            <div className="col-lg-8">
                                <span className="sub-title" style={{ color: "#2563eb", fontWeight: "600", textTransform: "uppercase", letterSpacing: "1px", fontSize: "13px" }}>
                                    Delivery Framework
                                </span>
                                <h2 className="title h2 fw-bold text-dark mt-2 mb-3">The Enfycon Resource Augmentation Framework</h2>
                                <p className="text-secondary mb-0" style={{ fontSize: "16px", lineHeight: "1.7" }}>
                                    A structured 6-stage delivery framework to systematically identify, evaluate, deploy, and scale your technology workforce.
                                </p>
                            </div>
                        </div>

                        <div className="row g-4">
                            {frameworkSteps.map((fStep, index) => (
                                <div className="col-lg-4 col-md-6 d-flex" key={index}>
                                    <div
                                        className="p-4 rounded-4 w-100 d-flex flex-column position-relative shadow-sm"
                                        style={{
                                            backgroundColor: "#ffffff",
                                            border: "1px solid #e2e8f0",
                                            transition: "box-shadow 0.2s ease"
                                        }}
                                    >
                                        <div className="d-flex justify-content-between align-items-center mb-3">
                                            <span className="fw-bold" style={{ color: "#2563eb", fontSize: "22px", letterSpacing: "-0.5px" }}>
                                                {fStep.step}
                                            </span>
                                            <span className="text-muted small fw-medium" style={{ fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                                                Stage {index + 1}
                                            </span>
                                        </div>
                                        <h3 className="h6 fw-bold text-dark mb-2" style={{ fontSize: "16px", letterSpacing: "0.3px" }}>{fStep.title}</h3>
                                        <p className="text-secondary mb-0" style={{ fontSize: "14px", lineHeight: "1.65" }}>
                                            {fStep.desc}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* Challenges Section */}
            {approachItems && (
                <ApproachSection
                    approach={{
                        title: "Why Resource Augmentation?",
                        desc: "Technology projects move quickly. Waiting months to hire the right person leads to delayed timelines, burnout, and missed market opportunities.",
                        items: approachItems
                    }}
                />
            )}

            {/* Key Benefits Section (When to Consider - 6 Cards) */}
            {productUseCaseItems && (
                <KeyBenefitsExperimental
                    title="When Should You Consider Resource Augmentation?"
                    subtitle={keyBenefitsDescription}
                    items={productUseCaseItems}
                />
            )}

            {/* Why Us Section (What Makes Enfycon Different) */}
            {whyUsItems && (
                <WhyUsSection
                    items={whyUsItems}
                    title="What Makes Enfycon Different?"
                    subtitle="Our specialized engineering capability, 24-48 hour talent shortlists, and rigorous technical vetting provide unmatched workforce agility."
                />
            )}

            {/* FAQ Section */}
            {mappedFaqs && (
                <Faq2
                    data={mappedFaqs}
                    type={2}
                    title="Frequently Asked Questions"
                    rightTitle="Common Questions"
                />
            )}

            {/* CTA Section - Clean Enterprise Standard */}
            <section className="section-gap" style={{ backgroundColor: "#ffffff", borderTop: "1px solid #e2e8f0" }}>
                <div className="container">
                    <div className="p-5 rounded-4 shadow-sm text-center" style={{ backgroundColor: "#f8fafc", border: "1px solid #e2e8f0" }}>
                        <h2 className="display-6 fw-bold text-dark mb-3">
                            Your Projects Change. Your Resources Should Too.
                        </h2>
                        <p className="text-secondary mb-4 mx-auto" style={{ maxWidth: "700px", fontSize: "17px", lineHeight: "1.7" }}>
                            You don't always need a bigger permanent workforce. Sometimes, you simply need the right resources at the right time.
                            Let's build the right team for your next initiative.
                        </p>
                        <div>
                            <Link
                                href="/contact-us"
                                className="btn btn-primary px-4 py-3 rounded-3 fw-semibold"
                                style={{ backgroundColor: "#2563eb", borderColor: "#2563eb" }}
                            >
                                Schedule a Consultation <i className="fa-solid fa-arrow-right ms-2"></i>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default ResourceAugmentationTemplate;
