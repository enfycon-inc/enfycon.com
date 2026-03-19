"use client";

import Image from "next/image";

const IndustrySplitSection = ({ item, sectionClass = "" }) => {
    if (!item) return null;
    const { title, desc, image, kicker, points } = item;
    const hasPoints = Array.isArray(points) && points.length > 0;

    return (
        <div className={`industry-split-section ${sectionClass} wow fadeInUp`} data-wow-delay=".3s">
            <div className="container">
                <div className="split-wrapper">
                    <div className="image-box">
                        {image && <Image
                            src={image}
                            alt={title}
                            fill
                             style={{ objectFit: 'cover' }}
                        />}
                    </div>
                    <div className="content-box">
                        <div className="title-block">
                            <div>
                                {kicker ? <span className="split-kicker">{kicker}</span> : null}
                                <h3 className="title">{title}</h3>
                            </div>
                        </div>
                        <div className={`desc-block ${hasPoints ? "has-points" : ""}`}>
                            <p>{desc}</p>
                            {hasPoints ? (
                                <ul className="split-points">
                                    {points.map((point) => (
                                        <li key={point}>
                                            <i className="tji-check"></i>
                                            <span>{point}</span>
                                        </li>
                                    ))}
                                </ul>
                            ) : null}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default IndustrySplitSection;
