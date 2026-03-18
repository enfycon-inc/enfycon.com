const GCCWhoWeWorkWithSection = ({ whoWeWorkWithCards }) => {
    return (
        <section className="who-innovation-section py-5 wow fadeInUp" data-wow-delay=".3s">
            <div className="container">
                <div className="who-innovation-head text-center mb-5">
                    <span className="sub-title">
                        <i className="tji-box"></i> Who We Work With
                    </span>
                </div>
                <div className="row g-4">
                    {whoWeWorkWithCards.map((card, idx) => (
                        <div className="col-lg-4 col-md-6" key={card.title}>
                            <article className={`who-pillar-card who-pillar-${idx + 1} h-100`}>
                                <div className="pillar-top">
                                    <span className="pillar-index">{String(idx + 1).padStart(2, "0")}</span>
                                    <span className="pillar-label">Priority Segment</span>
                                </div>
                                <div className="content">
                                    <h5 className="title">{card.title}</h5>
                                    <ul className="pillar-points mt-3">
                                        {card.points.map((point) => (
                                            <li key={point}>
                                                <i className="fa-solid fa-arrow-right-long"></i>
                                                <span>{point}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </article>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default GCCWhoWeWorkWithSection;
