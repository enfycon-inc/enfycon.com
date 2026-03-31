import Image from "next/image";

const GCCHowItWorksSection = ({
    setupProcessSteps,
    indiaAdvantagePoints,
    staffingCompaniesPoints,
    recruitmentPipelineStages,
}) => {
    return (
        <div className="gcc-how-section py-5 wow fadeInUp" data-wow-delay=".3s">
            <div className="container">
                <div className="gcc-how-head text-center mb-4">
                    <span className="sub-title">
                        <i className="tji-box"></i> How It Works
                    </span>
                    <h3 className="sec-title mt-3 mb-2">Built for Speed, Designed for Scale</h3>
                    <p className="how-intro mb-0">
                        A transparent 4-step rollout model that gets your GCC operational quickly with clear milestones.
                    </p>
                </div>

                <div className="gcc-process-flow">
                    <div className="sec-heading text-center mb-4">
                        <h4 className="gcc-process-heading mt-3">Simple 4-Step Setup Process</h4>
                        <p className="gcc-process-copy mb-0">
                            Each phase is structured to reduce setup friction and accelerate business-ready execution.
                        </p>
                    </div>

                    <div className="gcc-process-track">
                        {setupProcessSteps.map((step, idx) => (
                            <div className="gcc-process-step" key={step.title}>
                                <span className="step-index">{String(idx + 1).padStart(2, "0")}</span>
                                <div className="step-icon">
                                    <i className={step.icon}></i>
                                </div>
                                <h5 className="step-title">{step.title}</h5>
                                {idx < setupProcessSteps.length - 1 ? (
                                    <span className="step-connector" aria-hidden="true">
                                        <i className="tji-arrow-right-long"></i>
                                    </span>
                                ) : null}
                            </div>
                        ))}
                    </div>
                </div>

                <div className="gcc-india-advantage mt-5">
                    <div className="advantage-unified-card">
                        <div className="row g-4 align-items-stretch">
                            <div className="col-lg-6">
                                <div className="advantage-content h-100">
                                    <h4 className="advantage-title">Why Build Your GCC in Odisha</h4>
                                    <ul className="advantage-list">
                                        {indiaAdvantagePoints.map((point) => (
                                            <li key={point}>
                                                <i className="tji-check"></i>
                                                <span>{point}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                            <div className="col-lg-6">
                                <div className="advantage-visual h-100">
                                    <Image
                                        src="/images/gcc/hero/WhatsApp Image 2026-03-31 at 00.06.45 (1).jpeg"
                                        alt="India GCC advantage"
                                        fill
                                        style={{ objectFit: "cover" }}
                                    />
                                    {/* <div className="visual-badge">
                                        <i className="fa-regular fa-globe-asia"></i>
                                        <span>India Advantage</span>
                                    </div> */}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="gcc-staffing-focus mt-5">
                    <div className="row g-4 align-items-stretch">
                        <div className="col-lg-6">
                            <div className="staffing-content h-100">
                                <h4 className="staffing-title">Built for Staffing Companies</h4>
                                <ul className="staffing-list">
                                    {staffingCompaniesPoints.map((point) => (
                                        <li key={point}>
                                            <i className="tji-check"></i>
                                            <span>{point}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                        <div className="col-lg-6">
                            <div className="staffing-visual h-100" aria-label="Recruitment lifecycle pipeline graphic">
                                <div className="pipeline-head">
                                    <span className="pipeline-chip">Recruitment Lifecycle</span>
                                </div>
                                <div className="staffing-visual-track">
                                    {recruitmentPipelineStages.map((stage, idx) => (
                                        <div className="pipeline-stage-wrap" key={stage.label}>
                                            <div className="pipeline-stage">
                                                <span className="stage-icon">
                                                    <i className={stage.icon}></i>
                                                </span>
                                                <span className="stage-label">{stage.label}</span>
                                            </div>
                                            {idx < recruitmentPipelineStages.length - 1 ? (
                                                <span className="pipeline-connector" aria-hidden="true">
                                                    <i className="tji-arrow-right-long"></i>
                                                </span>
                                            ) : null}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GCCHowItWorksSection;
