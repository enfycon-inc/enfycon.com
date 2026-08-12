import React from "react";
import getALlServices from "@/libs/getALlServices";
import FullScreenHero from "@/components/sections/hero/FullScreenHero";
import ApproachSection from "@/components/sections/services/cyber/ApproachSection";
import ProductUseCaseSection from "@/components/sections/products/ProductUseCaseSection";
import KeyBenefitsExperimental from "@/components/sections/services/KeyBenefitsExperimental";
import WhyUsSection from "@/components/sections/services/WhyUsSection";
import Faq2 from "@/components/sections/faq/Faq2";

const DigitalEngineeringServiceTemplate = async ({ serviceSlug, isExperimentalKeyBenefits = true }) => {
    const services = getALlServices();
    const currentItem = services.find((service) =>
        service.id.toLowerCase() === serviceSlug.toLowerCase() ||
        (service.aliasId && service.aliasId.toLowerCase() === serviceSlug.toLowerCase())
    );

    // Guard clause if service not found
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
        contextDescription,
        whyUsItems,
        faqs,
        category,
        categoryId,
        keywords,
        ourServicesList
    } = currentItem;

    const basePath = "/services";

    const breadcrums = [
        { name: "Services", path: basePath },
        { name: category || "Digital Engineering", path: `${basePath}/${categoryId || 'digital-engineering'}` }
    ];

    // Data Transformations for Component Compatibility

    // 1. Challenges -> ApproachSection Items
    const approachItems = challenges?.map((challenge) => ({
        title: challenge.title,
        desc: challenge.desc,
        icon: challenge.icon || "fa-light fa-shield-exclamation"
    }));

    // 2. Key Benefits -> ProductUseCaseSection / KeyBenefitsExperimental Items
    const productUseCaseItems = keyBenefits?.map((benefit) => ({
        title: benefit.title,
        icon: benefit.icon || "fa-regular fa-star",
        items: benefit.items || [benefit.desc]
    }));

    const mappedFaqs = faqs?.map(faq => ({
        title: faq.question,
        desc: faq.answer
    }));

    // Split overview into paragraphs line-by-line
    const overviewParagraphs = overview ? overview.split('\n').filter(p => p.trim().length > 0) : [];

    return (
        <div className="cyber-security-wrapper">
            <FullScreenHero
                title={title}
                text={desc}
                breadcrums={breadcrums}
                image={img4 || img}
            />

            {/* Overview Section - Exclusive Line-by-Line Styling for Digital Engineering */}
            <section className="section-gap">
                <div className="container">
                    <div className="row">
                        <div className="col-12">
                            <div className="overview-content">
                                {/* Title */}
                                <div className="mb-4">
                                    <h2 className="title h2 fw-bold text-primary mb-4 position-relative ps-4" style={{ borderLeft: "5px solid #2563eb", lineHeight: "1.35", color: "#2563eb" }}>
                                        {catchyTitle || 'Overview'}
                                    </h2>
                                </div>

                                {/* Line-by-Line Paragraph Rendering */}
                                <div className="overview-text">
                                    {overviewParagraphs.map((paragraph, index) => {
                                        if (index === 0) {
                                            // First line/paragraph: Highlighted lead card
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
                                        // Subsequent lines/paragraphs: Structured line blocks with left icon indicators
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

            {/* Challenges Section */}
            {approachItems && (
                <ApproachSection
                    approach={{
                        title: "Challenges We Solve",
                        desc: "We identify and overcome the critical obstacles standing in the way of your success.",
                        items: approachItems
                    }}
                />
            )}

            {/* Key Benefits Section */}
            {productUseCaseItems && (
                isExperimentalKeyBenefits ? (
                    <KeyBenefitsExperimental
                        title="Key Benefits"
                        subtitle={keyBenefitsDescription}
                        items={productUseCaseItems}
                    />
                ) : (
                    <ProductUseCaseSection
                        title="Key Benefits"
                        items={productUseCaseItems}
                    />
                )
            )}

            {/* Why Us Section */}
            {whyUsItems && <WhyUsSection items={whyUsItems} subtitle={contextDescription} />}

            {/* FAQ Section */}
            {mappedFaqs && (
                <Faq2
                    data={mappedFaqs}
                    type={2}
                    title="Frequently Asked Questions"
                    rightTitle="Common Questions"
                />
            )}
        </div>
    );
};

export default DigitalEngineeringServiceTemplate;
