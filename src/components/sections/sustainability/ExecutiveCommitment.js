import React from "react";
import Image from "next/image";

const ExecutiveCommitment = ({ data }) => {
    return (
        <section className="sustainability-commitment-section" id="our-commitment">
            <div className="container">
                <div className="commitment-card">
                    <i className="fa-solid fa-quote-right quote-watermark"></i>
                    <span className="commitment-tag">{data.tag}</span>
                    <h2 className="commitment-title">{data.title}</h2>
                    <p className="commitment-quote">"{data.quote}"</p>
                    <div className="commitment-author">
                        <img
                            src={data.author.image}
                            alt={data.author.name}
                            className="author-avatar"
                            width={70}
                            height={70}
                        />
                        <div className="author-info">
                            <h4 className="author-name">{data.author.name}</h4>
                            <p className="author-role">{data.author.role}</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ExecutiveCommitment;
