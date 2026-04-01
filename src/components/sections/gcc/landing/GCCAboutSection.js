import GccV2ReadySpace from "@/components/sections/gcc/v2/components/GccV2ReadySpace";
import { gccV2AboutContent } from "@/components/sections/gcc/v2/gccV2Data";

const landingReadySpaceContent = {
    ...gccV2AboutContent.readySpace,
    rows: [
        {
            className: "gcc-v2-ready-row gcc-v2-ready-row--reverse",
            imageClassName: "ready-image-wrap ready-image-wrap--left-rounded",
            image: {
                src: "/images/gcc/hero/WhatsApp Image 2026-03-31 at 00.06.44 (1).jpeg",
                alt: "Plug-and-play GCC workspace",
            },
            feature: {
                wrapOrder: "feature-first",
                crescentClassName: "feature-crescent crescent--accent",
                titleClassName: "text-accent",
                title: "PLUG-AND-PLAY",
                description: "Fully furnished and<br/>IT-enabled with<br/>staffing solutions.",
            },
        },
        ...gccV2AboutContent.readySpace.rows,
    ],
};

const GCCAboutSection = ({ overviewParagraphs }) => {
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

            <div className="gcc-v2-page">
                <section className="gcc-v2-about pt-0">
                    <div className="gcc-v2-container">
                        <GccV2ReadySpace content={landingReadySpaceContent} />
                    </div>
                </section>
            </div>
        </>
    );
};

export default GCCAboutSection;
