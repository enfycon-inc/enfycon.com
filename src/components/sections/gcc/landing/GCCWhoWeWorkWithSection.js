const accentPalette = [
    {
        accent: "#325EB4",
        accentSoft: "rgba(50, 94, 180, 0.12)",
        accentGlow: "rgba(75, 178, 201, 0.2)",
    },
    {
        accent: "#4BB2C9",
        accentSoft: "rgba(75, 178, 201, 0.14)",
        accentGlow: "rgba(75, 178, 201, 0.24)",
    },
    {
        accent: "#F58616",
        accentSoft: "rgba(245, 134, 22, 0.12)",
        accentGlow: "rgba(245, 134, 22, 0.22)",
    },
    {
        accent: "#2F6FE4",
        accentSoft: "rgba(47, 111, 228, 0.12)",
        accentGlow: "rgba(47, 111, 228, 0.2)",
    },
    {
        accent: "#6B5CFF",
        accentSoft: "rgba(107, 92, 255, 0.12)",
        accentGlow: "rgba(107, 92, 255, 0.2)",
    },
    {
        accent: "#159A9C",
        accentSoft: "rgba(21, 154, 156, 0.12)",
        accentGlow: "rgba(21, 154, 156, 0.2)",
    },
];

const GCCWhoWeWorkWithSection = ({ whoWeWorkWithCards }) => {
    return (
        <section className="gcc-who-section py-5 wow fadeInUp" data-wow-delay=".3s">
            <div className="container">
                <div className="gcc-who-header">
                    <span className="gcc-who-eyebrow">
                        <i className="tji-box"></i> Who We Work With
                    </span>
                    <h2 className="gcc-who-title">
                        Built for operators, recruiters, and GCC leaders who need execution without setup drag.
                    </h2>
                    <p className="gcc-who-subtitle">
                        enfycon supports a mix of enterprise, operations, and delivery-led teams that need structured offshore capacity, ready infrastructure, and room to scale.
                    </p>
                </div>

                <div className="row g-4">
                    {whoWeWorkWithCards.map((card, idx) => {
                        const palette = accentPalette[idx % accentPalette.length];

                        return (
                            <div className="col-lg-4 col-md-6" key={card.title}>
                                <article
                                    className="gcc-who-card h-100"
                                    style={{
                                        "--who-accent": palette.accent,
                                        "--who-accent-soft": palette.accentSoft,
                                        "--who-accent-glow": palette.accentGlow,
                                    }}
                                >
                                    <div className="gcc-who-card__glow" />
                                    <div className="gcc-who-card__top">
                                        <div className="gcc-who-card__icon">
                                            <i className={card.icon}></i>
                                        </div>
                                        <span className="gcc-who-card__index">
                                            {String(idx + 1).padStart(2, "0")}
                                        </span>
                                    </div>

                                    <div className="gcc-who-card__body">
                                        <h3 className="gcc-who-card__title">{card.title}</h3>
                                        <ul className="gcc-who-card__points">
                                            {card.points.map((point) => (
                                                <li key={point}>
                                                    <span className="gcc-who-card__point-icon">
                                                        <i className="fa-solid fa-arrow-up-right"></i>
                                                    </span>
                                                    <span>{point}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </article>
                            </div>
                        );
                    })}
                </div>
            </div>

            <style jsx>{`
                .gcc-who-section {
                    position: relative;
                    overflow: hidden;
                    background:
                        radial-gradient(circle at top left, rgba(75, 178, 201, 0.14), transparent 28%),
                        linear-gradient(180deg, #f8fbff 0%, #eef4ff 100%);
                    padding-top: 6rem !important;
                    padding-bottom: 6rem !important;
                }

                .gcc-who-section::before {
                    content: "";
                    position: absolute;
                    inset: 0;
                    background-image:
                        linear-gradient(rgba(50, 94, 180, 0.05) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(50, 94, 180, 0.05) 1px, transparent 1px);
                    background-size: 56px 56px;
                    mask-image: linear-gradient(180deg, rgba(0, 0, 0, 0.28), transparent 82%);
                    pointer-events: none;
                }

                .container {
                    position: relative;
                    z-index: 1;
                }

                .gcc-who-header {
                    max-width: 860px;
                    margin: 0 auto 3.75rem;
                    text-align: center;
                }

                .gcc-who-eyebrow {
                    display: inline-flex;
                    align-items: center;
                    gap: 0.6rem;
                    padding: 0.85rem 1.3rem;
                    border-radius: 999px;
                    border: 1px solid rgba(50, 94, 180, 0.18);
                    background: rgba(255, 255, 255, 0.78);
                    box-shadow: 0 18px 35px rgba(50, 94, 180, 0.08);
                    color: #325eb4;
                    font-size: 0.95rem;
                    font-weight: 800;
                    letter-spacing: 0.01em;
                }

                .gcc-who-title {
                    margin: 1.4rem 0 1rem;
                    font-family: var(--tj-ff-heading, "Outfit", sans-serif);
                    font-size: clamp(2rem, 4vw, 3.35rem);
                    font-weight: 900;
                    line-height: 1.08;
                    letter-spacing: -0.03em;
                    color: #011c43;
                    max-width: 960px;
                }

                .gcc-who-subtitle {
                    margin: 0 auto;
                    max-width: 720px;
                    color: #5f6f8c;
                    font-size: 1.02rem;
                    line-height: 1.8;
                }

                .gcc-who-card {
                    position: relative;
                    height: 100%;
                    padding: 1.5rem;
                    border-radius: 28px;
                    background: rgba(255, 255, 255, 0.92);
                    border: 1px solid rgba(1, 28, 67, 0.08);
                    box-shadow: 0 20px 50px rgba(1, 28, 67, 0.08);
                    overflow: hidden;
                    transition: transform 0.35s ease, box-shadow 0.35s ease, border-color 0.35s ease;
                }

                .gcc-who-card::before {
                    content: "";
                    position: absolute;
                    inset: 0;
                    background:
                        linear-gradient(145deg, var(--who-accent-soft), transparent 42%),
                        linear-gradient(180deg, rgba(255, 255, 255, 0.78), rgba(255, 255, 255, 0.96));
                    pointer-events: none;
                }

                .gcc-who-card::after {
                    content: "";
                    position: absolute;
                    left: 1.5rem;
                    right: 1.5rem;
                    bottom: 0;
                    height: 5px;
                    border-radius: 999px;
                    background: linear-gradient(90deg, var(--who-accent), color-mix(in srgb, var(--who-accent) 58%, white 42%));
                }

                .gcc-who-card:hover {
                    transform: translateY(-8px);
                    border-color: color-mix(in srgb, var(--who-accent) 26%, white 74%);
                    box-shadow: 0 28px 70px rgba(1, 28, 67, 0.12);
                }

                .gcc-who-card__glow {
                    position: absolute;
                    top: -2rem;
                    right: -1rem;
                    width: 8rem;
                    height: 8rem;
                    border-radius: 50%;
                    background: var(--who-accent-glow);
                    filter: blur(30px);
                    pointer-events: none;
                }

                .gcc-who-card__top,
                .gcc-who-card__body {
                    position: relative;
                    z-index: 1;
                }

                .gcc-who-card__top {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    margin-bottom: 1.6rem;
                }

                .gcc-who-card__icon {
                    width: 3.35rem;
                    height: 3.35rem;
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    border-radius: 18px;
                    background: var(--who-accent-soft);
                    color: var(--who-accent);
                    font-size: 1.2rem;
                    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--who-accent) 16%, white 84%);
                }

                .gcc-who-card__index {
                    color: rgba(1, 28, 67, 0.26);
                    font-size: 0.9rem;
                    font-weight: 800;
                    letter-spacing: 0.18em;
                }

                .gcc-who-card__title {
                    margin: 0;
                    color: #13213f;
                    font-family: var(--tj-ff-heading, "Outfit", sans-serif);
                    font-size: 1.65rem;
                    font-weight: 800;
                    line-height: 1.2;
                    letter-spacing: -0.02em;
                    max-width: 14ch;
                }

                .gcc-who-card__points {
                    list-style: none;
                    padding: 0;
                    margin: 1.4rem 0 0;
                    display: grid;
                    gap: 0.95rem;
                }

                .gcc-who-card__points li {
                    display: grid;
                    grid-template-columns: auto 1fr;
                    align-items: start;
                    gap: 0.85rem;
                    color: #43526c;
                    font-size: 1.02rem;
                    line-height: 1.65;
                }

                .gcc-who-card__point-icon {
                    width: 1.8rem;
                    height: 1.8rem;
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    border-radius: 999px;
                    background: var(--who-accent-soft);
                    color: var(--who-accent);
                    font-size: 0.78rem;
                    margin-top: 0.1rem;
                    flex-shrink: 0;
                }

                @media (max-width: 991px) {
                    .gcc-who-section {
                        padding-top: 4.75rem !important;
                        padding-bottom: 4.75rem !important;
                    }

                    .gcc-who-header {
                        margin-bottom: 3rem;
                    }

                    .gcc-who-title {
                        max-width: 100%;
                    }

                    .gcc-who-card__title {
                        max-width: none;
                    }
                }

                @media (max-width: 575px) {
                    .gcc-who-section {
                        padding-top: 4rem !important;
                        padding-bottom: 4rem !important;
                    }

                    .gcc-who-eyebrow {
                        font-size: 0.88rem;
                        padding: 0.75rem 1.05rem;
                    }

                    .gcc-who-title {
                        font-size: 1.9rem;
                    }

                    .gcc-who-subtitle {
                        font-size: 0.96rem;
                    }

                    .gcc-who-card {
                        padding: 1.25rem;
                        border-radius: 24px;
                    }

                    .gcc-who-card__title {
                        font-size: 1.4rem;
                    }

                    .gcc-who-card__points li {
                        font-size: 0.97rem;
                    }
                }
            `}</style>
        </section>
    );
};

export default GCCWhoWeWorkWithSection;
