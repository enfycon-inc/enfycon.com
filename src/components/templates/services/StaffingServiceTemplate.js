import React from "react";
import getALlServices from "@/libs/getALlServices";
import FullScreenHero from "@/components/sections/hero/FullScreenHero";
import ApproachSection from "@/components/sections/services/cyber/ApproachSection";
import ProductUseCaseSection from "@/components/sections/products/ProductUseCaseSection";
import KeyBenefitsExperimental from "@/components/sections/services/KeyBenefitsExperimental";
import WhyUsSection from "@/components/sections/services/WhyUsSection";
import Faq2 from "@/components/sections/faq/Faq2";

const StaffingServiceTemplate = ({ serviceSlug, isExperimentalKeyBenefits = true }) => {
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
        categoryId
    } = currentItem;

    const basePath = "/services";

    const breadcrums = [
        { name: "Services", path: basePath },
        { name: "Digital Engineering Solutions", path: `${basePath}/digital-engineering-solutions` }
    ];

    // Data Transformations for Component Compatibility

    // 1. Challenges -> ApproachSection Items
    const approachItems = challenges?.map((challenge, idx) => ({
        title: challenge.title,
        desc: challenge.desc,
        icon: challenge.icon || "fa-light fa-shield-exclamation"
    }));

    // 2. Key Benefits -> ProductUseCaseSection / KeyBenefitsExperimental Items
    const productUseCaseItems = keyBenefits?.map((benefit, idx) => ({
        title: benefit.title,
        icon: benefit.icon || "fa-regular fa-star",
        items: benefit.items || [benefit.desc]
    }));

    const mappedFaqs = faqs?.map(faq => ({
        title: faq.question,
        desc: faq.answer
    }));

    return (
        <div className="cyber-security-wrapper">
            <FullScreenHero
                title={title}
                text={desc}
                breadcrums={breadcrums}
                image={img4 || img}
            />

            {/* Overview Section */}
            <section className="cyber-security-overview section-gap">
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
                        desc: "Navigating the complexities of modern IT staffing requires overcoming significant hurdles.",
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

export default StaffingServiceTemplate;
