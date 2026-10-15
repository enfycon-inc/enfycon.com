import React from "react";
import ButtonPrimary from "@/components/shared/buttons/ButtonPrimary";
import { HOME_V2 } from "@/data/v2/contentV2";

const CtaSectionV2 = () => {
    const { cta } = HOME_V2;

    return (
        <section className="tj-cta-section section-gap" style={{ backgroundColor: "#050a14" }}>
            <div className="container">
                <div
                    className="p-5 rounded-4 text-center border"
                    style={{
                        background: "linear-gradient(135deg, rgba(37, 99, 235, 0.15) 0%, rgba(15, 23, 42, 0.9) 100%)",
                        borderColor: "rgba(59, 130, 246, 0.3)"
                    }}
                >
                    <span className="sub-title text-primary fw-bold text-uppercase d-block mb-3" style={{ fontSize: "13px", letterSpacing: "0.1em" }}>
                        CTA
                    </span>
                    <h2 className="text-white fw-bold mb-3" style={{ fontSize: "clamp(2rem, 3.5vw, 3rem)" }}>
                        {cta.headline}
                    </h2>
                    <p className="text-light opacity-80 mx-auto mb-4" style={{ maxWidth: "680px", fontSize: "18px", lineHeight: "1.7" }}>
                        {cta.desc}
                    </p>
                    <div className="d-flex justify-content-center">
                        <ButtonPrimary text={cta.buttonText} url={"/contact-us"} />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CtaSectionV2;
