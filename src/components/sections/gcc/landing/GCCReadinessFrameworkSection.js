const GCCReadinessFrameworkSection = ({ locationAdvantage, approachSteps }) => {
    return (
        <div className="bg-gray-1 py-5 wow fadeInUp" data-wow-delay=".3s">
            <div className="container">
                <div className="sec-heading text-center mb-5">
                    <span className="sub-title">
                        <i className="tji-box"></i> GCC Readiness Framework
                    </span>
                    <h2 className="sec-title">Location Advantage & Our Approach</h2>
                </div>
                <div className="row g-4">
                    <div className="col-lg-6">
                        <div className="industry-cta-box h-100 text-start">
                            <h3 className="title text-primary mb-3">Location Advantage</h3>
                            <ul className="industry-edge-list">
                                {locationAdvantage.map((item) => (
                                    <li key={item}>
                                        <i className="tji-check"></i>
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                    <div className="col-lg-6">
                        <div className="industry-cta-box h-100 text-start">
                            <h3 className="title text-primary mb-3">Our Approach</h3>
                            <ul className="industry-edge-list">
                                {approachSteps.map((step) => (
                                    <li key={step}>
                                        <i className="tji-check"></i>
                                        <span>{step}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GCCReadinessFrameworkSection;
