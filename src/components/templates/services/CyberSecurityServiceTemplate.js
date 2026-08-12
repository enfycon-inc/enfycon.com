import getALlServices from "@/libs/getALlServices";
import FullScreenHero from "@/components/sections/hero/FullScreenHero";
import MethodologySection from "@/components/sections/services/cyber/MethodologySection";
import ApproachSection from "@/components/sections/services/cyber/ApproachSection";
import ProductUseCaseSection from "@/components/sections/products/ProductUseCaseSection";
import KeyBenefitsExperimental from "@/components/sections/services/KeyBenefitsExperimental";
import WhyUsSection from "@/components/sections/services/WhyUsSection";
import Faq2 from "@/components/sections/faq/Faq2";

const CyberSecurityServiceTemplate = ({ serviceSlug, isExperimentalKeyBenefits = true }) => {
    const services = getALlServices();
    const currentItem = services.find((service) =>
        service.id.toLowerCase() === serviceSlug.toLowerCase() ||
        (service.aliasId && service.aliasId.toLowerCase() === serviceSlug.toLowerCase())
    );

    const { title, category, categoryId, img, img4, desc, methodology, approach, keyBenefits, keyBenefitsDescription, contextDescription } = currentItem || {};

    const basePath = "/services";

    const breadcrums = [
        { name: "Services", path: basePath },
    ];

    if (category && categoryId) {
        breadcrums.push({ name: category, path: `${basePath}/${categoryId}` });
    }

    const mappedFaqs = currentItem?.faqs?.map(faq => ({
        title: faq.question,
        desc: faq.answer
    }));

    const productUseCaseItems = keyBenefits?.map((benefit) => ({
        title: benefit.title,
        icon: benefit.icon || "fa-regular fa-star",
        items: benefit.items || [benefit.desc]
    }));

    return (
        <div className="cyber-security-wrapper">
            <FullScreenHero
                title={title ? title : "Service Details"}
                text={desc ? desc : (title ? title : "Service Details")}
                breadcrums={breadcrums}
                image={img4 || img}
            />

            {/* Industry Overview Section */}
            <section className="cyber-security-overview section-gap">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12">
                            <div className="overview-content">
                                <h3 className="section-title text-primary mb-4">{currentItem?.catchyTitle || 'Overview'}</h3>
                                <div className="overview-text">
                                    {currentItem?.overview && currentItem.overview.split('\n').map((paragraph, index) => (
                                        paragraph.trim() && <p key={index} className="mb-4 text-lg">{paragraph}</p>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Methodology Section */}
            {methodology && <MethodologySection methodology={methodology} />}

            {/* Approaches Section */}
            {approach && <ApproachSection approach={approach} />}

            {/* Key Benefits Section */}
            {keyBenefits && (
                isExperimentalKeyBenefits ? (
                    <KeyBenefitsExperimental
                        title="Key Benefits"
                        subtitle={keyBenefitsDescription}
                        items={productUseCaseItems}
                    />
                ) : (
                    <ProductUseCaseSection
                        title="Key Benefits of the Services"
                        items={keyBenefits}
                    />
                )
            )}

            {/* Why Us Section */}
            <WhyUsSection items={currentItem?.whyUsItems} subtitle={contextDescription} />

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

export default CyberSecurityServiceTemplate;
