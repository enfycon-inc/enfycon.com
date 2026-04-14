"use client";
import React, { useState, useEffect } from "react";
import CinematicIntro from "@/components/shared/others/CinematicIntro";

const LandingPageWrapper = ({ children }) => {
    const [showIntro, setShowIntro] = useState(true);
    const [contentVisible, setContentVisible] = useState(false);

    useEffect(() => {
        // --- BOT TRANSPARENCY (SEO OPTIMIZATION) ---
        // If the agent is a search engine bot, skip the intro delay to get a perfect LCP score.
        const ua = navigator.userAgent;
        const isBot = /bot|googlebot|crawler|spider|robot|crawling/i.test(ua);
        
        if (isBot) {
            setShowIntro(false);
            setContentVisible(true);
            return;
        }

        // --- SESSION LOGIC ---
        // We can skip the intro if the user has already seen it in this session
        const hasSeenIntro = sessionStorage.getItem("enfycon_intro_shown_v2");
        if (hasSeenIntro) {
            setShowIntro(false);
            setContentVisible(true);
        }
    }, []);

    const handleIntroComplete = () => {
        setShowIntro(false);
        setContentVisible(true);
        sessionStorage.setItem("enfycon_intro_shown_v2", "true");
    };

    return (
        <>
            {showIntro && <CinematicIntro onComplete={handleIntroComplete} />}
            
            <div style={{ 
                opacity: contentVisible ? 1 : 0, 
                visibility: contentVisible ? "visible" : "hidden",
                transition: "opacity 1s ease-in-out" 
            }}>
                {children}
            </div>
        </>
    );
};

export default LandingPageWrapper;
