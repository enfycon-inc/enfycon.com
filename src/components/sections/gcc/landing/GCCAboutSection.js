import GccV2ReadySpace from "@/components/sections/gcc/v2/components/GccV2ReadySpace";
import GccV2SectionIntro from "@/components/sections/gcc/v2/components/GccV2SectionIntro";
import { gccV2AboutContent } from "@/components/sections/gcc/v2/gccV2Data";
import { aboutUsStats } from "@/components/sections/gcc/landing/gccLandingData";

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
            <section className="gcc-about-showcase">
                <div className="gcc-about-showcase__grid">
                    <div className="gcc-about-showcase__image wow fadeInLeft" data-wow-delay=".2s">
                        <img
                            src="/images/gcc/bhubaneswar-city.png"
                            alt="Bhubaneswar city business district"
                        />
                        <div className="gcc-about-showcase__badge">
                            <div className="gcc-about-showcase__badge-value">40,000</div>
                            <div className="gcc-about-showcase__badge-label">
                                Sq. Ft. Premium GCC Space
                            </div>
                        </div>
                    </div>

                    <div className="gcc-about-showcase__content wow fadeInRight" data-wow-delay=".3s">
                        <div className="gcc-about-showcase__eyebrow">About Us</div>
                        <h3 className="gcc-about-showcase__title">
                            Build and scale your GCC in Bhubaneswar with speed, control, and cost efficiency.
                        </h3>

                        <div className="gcc-about-showcase__stats">
                            {aboutUsStats.map((item) => (
                                <div className="gcc-about-showcase__stat" key={item.label}>
                                    <div className="gcc-about-showcase__stat-value">
                                        {item.value}
                                        <span>{item.suffix}</span>
                                    </div>
                                    <div className="gcc-about-showcase__stat-label">{item.label}</div>
                                </div>
                            ))}
                        </div>

                        <div className="gcc-about-showcase__copy">
                            {overviewParagraphs.map((text, idx) => (
                                <p key={idx}>{text}</p>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <div className="gcc-v2-page" id="gcc-ready-space">
                <section className="gcc-v2-about pt-0">
                    <div className="gcc-v2-container">
                        <GccV2ReadySpace
                            content={landingReadySpaceContent}
                        />
                    </div>
                </section>
            </div>

            <style jsx>{`
                .gcc-about-showcase {
                    padding: 0 0 2rem;
                    background: #ffffff;
                }

                .gcc-about-showcase__grid {
                    display: grid;
                    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
                    align-items: stretch;
                    overflow: hidden;
                    background: #020828;
                }

                .gcc-about-showcase__image {
                    position: relative;
                    min-height: 620px;
                    overflow: hidden;
                }

                .gcc-about-showcase__image img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    display: block;
                }

                .gcc-about-showcase__badge {
                    position: absolute;
                    left: 2rem;
                    bottom: 2rem;
                    padding: 1.25rem 1.5rem;
                    border-radius: 18px;
                    border: 1px solid rgba(76, 201, 240, 0.22);
                    background: rgba(2, 8, 40, 0.88);
                    backdrop-filter: blur(18px);
                    max-width: 260px;
                }

                .gcc-about-showcase__badge-value {
                    color: #4cc9f0;
                    font-family: var(--tj-ff-heading);
                    font-size: 2.3rem;
                    font-weight: 900;
                    line-height: 1;
                    margin-bottom: 0.35rem;
                }

                .gcc-about-showcase__badge-label {
                    color: rgba(255, 255, 255, 0.75);
                    font-size: 0.8rem;
                    font-weight: 600;
                    line-height: 1.45;
                }

                .gcc-about-showcase__content {
                    padding: 4.5rem 3.5rem;
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                    gap: 2rem;
                }

                .gcc-about-showcase__eyebrow {
                    color: #4cc9f0;
                    background: linear-gradient(90deg, #4361ee 0%, #4cc9f0 100%);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                    font-size: 0.78rem;
                    font-weight: 800;
                    letter-spacing: 0.18em;
                    text-transform: uppercase;
                }

                .gcc-about-showcase__title {
                    margin: 0;
                    color: #ffffff;
                    font-family: var(--tj-ff-heading);
                    font-size: clamp(2rem, 3.2vw, 3.4rem);
                    font-weight: 900;
                    line-height: 1.08;
                    letter-spacing: -0.02em;
                }

                .gcc-about-showcase__stats {
                    display: grid;
                    grid-template-columns: repeat(3, minmax(0, 1fr));
                    gap: 1.25rem;
                }

                .gcc-about-showcase__stat-value {
                    color: #4cc9f0;
                    background: linear-gradient(90deg, #4361ee 0%, #4cc9f0 100%);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                    font-family: var(--tj-ff-heading);
                    font-size: 1.9rem;
                    font-weight: 900;
                    line-height: 1;
                }

                .gcc-about-showcase__stat-value span {
                    font-size: 0.95rem;
                    margin-left: 0.3rem;
                }

                .gcc-about-showcase__stat-label {
                    margin-top: 0.4rem;
                    color: rgba(255, 255, 255, 0.56);
                    font-size: 0.72rem;
                    font-weight: 700;
                    line-height: 1.45;
                    text-transform: uppercase;
                    letter-spacing: 0.06em;
                }

                .gcc-about-showcase__copy {
                    display: grid;
                    gap: 1rem;
                }

                .gcc-about-showcase__copy p {
                    margin: 0;
                    color: rgba(255, 255, 255, 0.82);
                    font-size: 1rem;
                    line-height: 1.78;
                }

                .gcc-about-showcase__copy p:last-child {
                    color: #ffffff;
                    font-weight: 600;
                }

                .gcc-about-showcase__quote {
                    display: flex;
                    gap: 1rem;
                    align-items: flex-start;
                    padding-top: 1.5rem;
                    border-top: 1px solid rgba(255, 255, 255, 0.08);
                }

                .gcc-about-showcase__quote-line {
                    width: 4px;
                    min-height: 64px;
                    border-radius: 999px;
                    background: linear-gradient(180deg, #4361ee 0%, #4cc9f0 100%);
                    flex-shrink: 0;
                }

                .gcc-about-showcase__quote p {
                    margin: 0;
                    color: rgba(255, 255, 255, 0.66);
                    font-size: 0.96rem;
                    font-style: italic;
                    line-height: 1.65;
                }

                @media (max-width: 1199px) {
                    .gcc-about-showcase__content {
                        padding: 3.5rem 2.5rem;
                    }
                }

                @media (max-width: 991px) {
                    .gcc-about-showcase__grid {
                        grid-template-columns: 1fr;
                    }

                    .gcc-about-showcase__image {
                        min-height: 420px;
                    }

                    .gcc-about-showcase__stats {
                        grid-template-columns: repeat(2, minmax(0, 1fr));
                    }
                }

                @media (max-width: 575px) {
                    .gcc-about-showcase__content {
                        padding: 2.5rem 1.25rem;
                    }

                    .gcc-about-showcase__badge {
                        left: 1rem;
                        right: 1rem;
                        bottom: 1rem;
                        max-width: none;
                    }

                    .gcc-about-showcase__stats {
                        grid-template-columns: 1fr;
                    }

                    .gcc-about-showcase__title {
                        max-width: none;
                    }
                }
            `}</style>
        </>
    );
};

export default GCCAboutSection;
