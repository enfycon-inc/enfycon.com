import React from "react";
import getALlServices from "@/libs/getALlServices";
import FullScreenHero from "@/components/sections/hero/FullScreenHero";
import ApproachSection from "@/components/sections/services/cyber/ApproachSection";
import ProductUseCaseSection from "@/components/sections/products/ProductUseCaseSection";
import KeyBenefitsExperimental from "@/components/sections/services/KeyBenefitsExperimental";
import WhyUsSection from "@/components/sections/services/WhyUsSection";
import Faq2 from "@/components/sections/faq/Faq2";
import GTMStrategyLeadForm from "@/components/sections/services/gtm/GTMStrategyLeadForm";

const ModernServiceTemplate = async ({ serviceSlug, isExperimentalKeyBenefits = true }) => {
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
        categoryId
    } = currentItem;

    const basePath = "/services";

    const breadcrums = [
        { name: "Services", path: basePath },
        { name: category || "Service Category", path: `${basePath}/${categoryId}` }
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

    const isGtm = currentItem.id === "gtm-strategy" || serviceSlug?.toLowerCase() === "gtm-strategy";

    return (
        <div className="cyber-security-wrapper">
            <FullScreenHero
                title={isGtm ? "Your Product Isn’t the Problem." : title}
                currentName={isGtm ? "Go-To-Market (GTM) Strategy" : undefined}
                text={desc}
                breadcrums={breadcrums}
                image={img4 || img}
                ctaText={isGtm ? "Build Your GTM Strategy" : undefined}
                ctaLink={isGtm ? "#gtm-builder" : undefined}
            />

            {/* GTM Strategy Interactive Form Funnel (Positioned at Top) */}
            {isGtm && (
                <GTMStrategyLeadForm />
            )}

            {/* Overview Section */}
            <section className="section-gap">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12">
                            <div className="overview-content">
                                <h3 className="section-title text-primary mb-4">{catchyTitle || 'Overview'}</h3>
                                <div className="overview-text">
                                    {overview && overview.split('\n').map((paragraph, index) => (
                                        paragraph.trim() && <p key={index} className="mb-4 text-lg">{paragraph}</p>
                                    ))}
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

            {/* Our Services List Section */}
            {currentItem.ourServicesList && (
                <section className="section-gap" style={{ background: "linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%)" }}>
                    <div className="container">
                        <div className="text-center mb-5">
                            <span className="badge rounded-pill bg-primary-subtle text-primary px-3 py-2 text-uppercase fw-bold mb-3" style={{ fontSize: "12px", letterSpacing: "1px" }}>
                                Capabilities & Modules
                            </span>
                            <h2 className="title h1 fw-bold text-dark mb-3">Our {title} Services</h2>
                            <p className="text-muted mx-auto" style={{ maxWidth: "700px", fontSize: "16px" }}>
                                {contextDescription || "Comprehensive end-to-end capabilities engineered to scale your digital ecosystem."}
                            </p>
                        </div>
                        <div className="row g-4 justify-content-center">
                            {currentItem.ourServicesList.map((srv, idx) => (
                                <div key={idx} className="col-md-6 col-lg-4">
                                    <div
                                        className="card h-100 border-0 rounded-4 p-4 shadow-sm"
                                        style={{
                                            backgroundColor: "#ffffff",
                                            borderLeft: "4px solid #3b82f6",
                                            boxShadow: "0 10px 30px rgba(0, 0, 0, 0.04)",
                                            transition: "all 0.3s ease"
                                        }}
                                    >
                                        <div className="d-flex align-items-center gap-3">
                                            <div
                                                className="rounded-circle d-flex align-items-center justify-content-center"
                                                style={{
                                                    width: "46px",
                                                    height: "46px",
                                                    background: "linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%)",
                                                    color: "#2563eb",
                                                    flexShrink: 0
                                                }}
                                            >
                                                <i className="fa-solid fa-layer-group fs-5"></i>
                                            </div>
                                            <h5 className="mb-0 fw-bold text-dark" style={{ fontSize: "16px", lineHeight: "1.35" }}>{srv}</h5>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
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

export default ModernServiceTemplate;
