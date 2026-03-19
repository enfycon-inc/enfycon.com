const GCCSupportPillarsSection = ({ gccRunSupportBlocks }) => {
    return (
        <div className="gcc-needs-section py-5 wow fadeInUp" data-wow-delay=".3s">
            <div className="container">
                <div className="gcc-needs-head mb-4">
                    <span className="needs-kicker">
                        <i className="tji-box"></i> What We Do
                    </span>

                    <p className="gcc-needs-copy mb-0">
                        We provide end-to-end support for organizations looking to build or expand their GCC operations in India through four core pillars:
                    </p>
                </div>
                <div className="row g-4">
                    {gccRunSupportBlocks.map((item, idx) => (
                        <div className="col-lg-6" key={item.title}>
                            <div className={`gcc-needs-card gcc-needs-card-${idx + 1} h-100`}>
                                <div className="card-top">
                                    <span className="card-count">{String(idx + 1).padStart(2, "0")}</span>
                                </div>
                                <h5 className="title">{item.title}</h5>
                                <ul className="gcc-needs-list mt-3">
                                    {item.points.map((point) => (
                                        <li key={point}>{point}</li>
                                    ))}
                                </ul>
                                <span className="card-watermark" aria-hidden="true">
                                    <i className={item.icon}></i>
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default GCCSupportPillarsSection;
