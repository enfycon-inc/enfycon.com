import IndustrySplitSection from "@/components/shared/sections/IndustrySplitSection";

const GCCAboutSection = ({ overviewParagraphs, featuredOpportunityPoints }) => {
    return (
        <>
            <div className="container section-gap-top mb-0">
                <div className="row">
                    <div className="col-lg-12">
                        <div className="post-details-wrapper py-5">
                            <h3 className="section-title text-primary mb-4">About Us</h3>
                            <div className="blog-text">
                                <div className="service-section wow fadeInUp" data-wow-delay=".3s">
                                    {overviewParagraphs.map((text, idx) => (
                                        <p key={idx} className="mb-4">
                                            {text}
                                        </p>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <IndustrySplitSection
                sectionClass="pb-5 gcc-featured-split"
                item={{
                    kicker: "Featured Opportunity",
                    title: "Ready-to-Move GCC Space",
                    desc: "We currently offer a 40,000 sq. ft. premium office environment designed specifically for GCC standards.",
                    points: featuredOpportunityPoints,
                    image: "/images/gcc/hero/WhatsApp Image 2026-03-31 at 00.06.44 (1).jpeg",
                }}
            />
        </>
    );
};

export default GCCAboutSection;
