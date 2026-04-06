"use client";
import React, { useEffect } from "react";
import "./notice.css";
import Header from "@/components/layout/header/Header";
import Footer2 from "@/components/layout/footer/Footer2";
import BackToTop from "@/components/shared/others/BackToTop";
import ClientWrapper from "@/components/shared/wrappers/ClientWrapper";
import HeaderSpace from "@/components/shared/others/HeaderSpace";
import FullScreenHero from "@/components/sections/hero/FullScreenHero";
import { ScrollSmoother } from "@/libs/gsap.config";
import NoticeSafety from "@/components/sections/notice/NoticeSafety";
import NoticeVerification from "@/components/sections/notice/NoticeVerification";
import NoticePrivacyAction from "@/components/sections/notice/NoticePrivacyAction";

const NoticeContent = () => {
    const handleScrollToAction = (e) => {
        if (e) e.preventDefault();
        const targetElement = document.getElementById("action-plan");
        if (targetElement) {
            const smoother = ScrollSmoother.get();
            if (smoother) {
                smoother.scrollTo(targetElement, true, "top 100");
            } else {
                targetElement.scrollIntoView({ behavior: "smooth", block: "start" });
            }
        }
    };

    return (
        <div className="notice-page-wrapper">
            <BackToTop />
            <Header />
            <div id="smooth-wrapper">
                <div id="smooth-content">
                    <main>
                        <HeaderSpace />
                        
                        <FullScreenHero
                            title={"Candidate Awareness Notice"}
                            text={[
                                "At enfycon, we are committed to maintaining a fair, transparent, and merit-based recruitment environment for every professional.",
                                "As you explore opportunities with us, please stay informed about how we communicate and protect your professional journey."
                            ]}
                            breadcrums={[
                                { name: "Company", path: "/about" },
                                { name: "Candidate Awareness", path: "/candidate-awareness-notice" }
                            ]}
                            image={"/images/notice/candidate-hero-human.jpg"}
                        />

                        <NoticeSafety />
                        <NoticeVerification handleScrollToAction={handleScrollToAction} />
                        <NoticePrivacyAction />
                    </main>
                    <Footer2 />
                </div>
            </div>
            <ClientWrapper />
        </div>
    );
};

export default NoticeContent;
