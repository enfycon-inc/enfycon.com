"use client";
import { memo, useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import ButtonPrimary from "@/components/shared/buttons/ButtonPrimary";
import { useGSAP, gsap, ScrollTrigger } from "@/libs/gsap.config";

const HeroSlider = ({ slides }) => {
    const [isLoaded, setIsLoaded] = useState(false);
    const [isServicesOpen, setIsServicesOpen] = useState(false);
    const [isMobile, setIsMobile] = useState(false);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        const checkMobile = () => setIsMobile(window.innerWidth < 991);
        checkMobile();
        window.addEventListener("resize", checkMobile);
        return () => window.removeEventListener("resize", checkMobile);
    }, []);

    const sectionRef = useRef(null);
    const textRef = useRef(null);
    const videoRef = useRef(null);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsLoaded(true);
        }, 100);
        return () => clearTimeout(timer);
    }, []);

    // GSAP ScrollTrigger Deep Dive Effect
    useEffect(() => {
        let ctx;
        const timer = setTimeout(() => {
            if (typeof window === "undefined" || !sectionRef.current) return;
            ctx = gsap.context(() => {
                const mm = gsap.matchMedia();
                mm.add("(min-width: 992px)", () => {
                    let tl = gsap.timeline({
                        scrollTrigger: {
                            trigger: sectionRef.current,
                            start: "top top",
                            end: "+=120%",
                            pin: true,
                            scrub: 1,
                        }
                    });

                    tl.to(textRef.current, {
                        z: 600,
                        opacity: 0,
                        scale: 1.3,
                        duration: 1,
                        ease: "power1.inOut"
                    }, 0);
                });
            }, sectionRef);
        }, 500);

        return () => {
            clearTimeout(timer);
            if (ctx) ctx.revert();
        };
    }, []);

    // Holographic Spotlight Track
    const handleCardMouseMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        e.currentTarget.style.setProperty("--mouse-x", `${x}px`);
        e.currentTarget.style.setProperty("--mouse-y", `${y}px`);
    };

    return (
        <>
            <section
                ref={sectionRef}
                className="tcs-hero-wrapper"
                style={{
                    position: "relative",
                    backgroundColor: "#050a14",
                    minHeight: "100vh",
                    display: "flex",
                    alignItems: "center",
                    overflow: "hidden",
                }}
            >
                {/* ── FULL-SCREEN VIDEO BACKGROUND ── */}
                <div className="video-bg-wrap">
                    <video
                        ref={videoRef}
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="metadata"
                        poster="/images/hero/hero-poster.png"
                        disablePictureInPicture
                        x-webkit-airplay="deny"
                        controlsList="nodownload nofullscreen noremoteplayback"
                        style={{
                            position: "absolute",
                            inset: 0,
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                            opacity: 1,
                            zIndex: 0,
                            filter: "brightness(0.78) saturate(1.05)",
                            pointerEvents: "none",
                        }}
                    >
                        <source src="/video/ENFYCON VIDEO HERO.mp4" type="video/mp4" />
                    </video>

                    {/*
                  Single cinematic gradient — angled from bottom-left (dark) to top-right (clear).
                  Heavy at the bottom-left where headlines live, fully transparent at top-right.
                  This is how Netflix/Accenture/TCS hero videos work — no boxes, just gradients.
                */}
                    <div style={{
                        position: "absolute", inset: 0, zIndex: 1,
                        background: [
                            "linear-gradient(to right,  rgba(5,10,22,0.85) 0%, rgba(5,10,22,0.50) 45%, rgba(5,10,22,0.08) 75%, transparent 100%)",
                            "linear-gradient(to top,    rgba(5,10,22,0.75) 0%, rgba(5,10,22,0.25) 35%, transparent 65%)",
                            "linear-gradient(to bottom, rgba(5,10,22,0.55) 0%, transparent 25%)",
                        ].join(", "),
                    }} />
                </div>

                {/* ── HERO CONTENT ── */}
                <div
                    className="container hero-container"
                    style={{ 
                        position: "relative", 
                        zIndex: 10
                    }}
                >
                    <div ref={textRef}>
                        <div className="row">
                            {/* Text lives in 7/12 cols */}
                            <div className="col-12 col-lg-7">

                                {/* Eyebrow tag */}
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: isLoaded ? 1 : 0, y: isLoaded ? 0 : 20 }}
                                    transition={{ duration: 0.6, delay: 0.2 }}
                                    style={{ marginBottom: "24px" }}
                                >
                                    <span className="hero-eyebrow-tag">
                                        <span className="hero-eyebrow-dot" />
                                        Enterprise · AI · Cybersecurity · Digital Engineering Solutions
                                    </span>
                                </motion.div>

                                {/* Main Headline */}
                                <motion.h1
                                    initial={{ opacity: 0, y: 50 }}
                                    animate={{ opacity: isLoaded ? 1 : 0, y: isLoaded ? 0 : 50 }}
                                    transition={{ duration: 0.9, delay: 0.3 }}
                                    className="hero-main-title"
                                >
                                    <span className="hero-word-solid">Pioneering</span><br />
                                    <span className="hero-accent-word">Digital</span>{" "}
                                    <span className="hero-accent-word hero-accent-word--secondary">Transformation</span>
                                </motion.h1>

                                {/* Subheadline */}
                                <motion.p
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: isLoaded ? 1 : 0, y: isLoaded ? 0 : 30 }}
                                    transition={{ duration: 0.8, delay: 0.5 }}
                                    style={{
                                        color: "#ffffff",
                                        fontSize: "clamp(1.05rem, 1.6vw, 1.25rem)",
                                        fontWeight: 600,
                                        lineHeight: 1.75,
                                        maxWidth: "560px",
                                        marginBottom: "32px",
                                        textRendering: "optimizeLegibility",
                                        WebkitFontSmoothing: "antialiased",
                                        textShadow: [
                                            "0 0 2px rgba(0,0,0,1)",
                                            "0 1px 3px rgba(0,0,0,1)",
                                            "0 2px 8px rgba(0,0,0,0.95)",
                                            "0 4px 18px rgba(0,0,0,0.85)",
                                            "0 6px 35px rgba(0,0,0,0.70)",
                                        ].join(", "),
                                    }}
                                >
                                    Empowering global enterprises with next-generation artificial intelligence,
                                    robust cybersecurity, and scalable technology workforce solutions.
                                </motion.p>

                                {/* CTA row */}
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: isLoaded ? 1 : 0, y: isLoaded ? 0 : 20 }}
                                    transition={{ duration: 0.7, delay: 0.65 }}
                                >
                                    <ButtonPrimary text={"Discover True Potential"} url={"/about"} />
                                </motion.div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* ── EXPLORE MORE TRIGGER (Desktop) ── */}
                <div
                    className="wow fadeInUp hero-explore-trigger d-none d-lg-block"
                    data-wow-delay="1s"
                    onClick={() => setIsServicesOpen(true)}
                    style={{
                        position: "absolute",
                        bottom: "20px",
                        right: "120px", 
                        width: "200px",
                        height: "200px",
                        zIndex: 30,
                        cursor: "pointer",
                        transition: "all 0.3s ease",
                        opacity: isServicesOpen ? 0 : 1,
                        transform: "scale(0.7)",
                    }}
                >
                    <div 
                        className="circle-text-wrap pulsar-ring"
                        style={{
                            margin: 0,
                            position: "relative",
                            width: "100%",
                            height: "100%",
                            background: "transparent",
                            WebkitBackdropFilter: "none",
                            overflow: "visible",
                            left: "auto", top: "auto", right: "auto", bottom: "auto",
                            transform: "none",
                            insetInlineEnd: "auto",
                        }}
                    >
                        <span
                            className="circle-text continuous-spin"
                            style={{ backgroundImage: "url('/images/hero/circle-text.webp')" }}
                        />
                        <div className="circle-icon">
                            <i className="tji-arrow-down-big" style={{ color: "#4361ee", display: "inline-block" }} />
                        </div>
                    </div>
                </div>

                {/* ── EXPLORE MORE TRIGGER (Mobile) ── */}
                <div
                    className="wow fadeInUp explore-more-trigger d-lg-none"
                    data-wow-delay="1s"
                    onClick={() => setIsServicesOpen(true)}
                    style={{
                        position: "absolute",
                        bottom: "30px",
                        left: "50%",
                        transform: "translateX(-50%) scale(0.85)",
                        width: "200px",
                        height: "200px",
                        zIndex: 30,
                        transformOrigin: "center",
                        pointerEvents: isServicesOpen ? "none" : "auto",
                        cursor: "pointer",
                        transition: "all 0.3s ease",
                        opacity: isServicesOpen ? 0 : 1,
                    }}
                >
                    <div
                        className="circle-text-wrap pulsar-ring"
                        style={{
                            margin: 0,
                            position: "relative",
                            borderRadius: "50%",
                            background: "transparent",
                            WebkitBackdropFilter: "none",
                            overflow: "visible",
                        }}
                    >
                        <span
                            className="circle-text continuous-spin"
                            style={{ backgroundImage: "url('/images/hero/circle-text.webp')" }}
                        />
                        <div className="circle-icon">
                            <i className="tji-arrow-down-big" style={{ color: "#4361ee", display: "inline-block" }} />
                        </div>
                    </div>
                </div>
            </section>

            {/* ── SERVICES MODAL ── */}
            {mounted && createPortal(
                <AnimatePresence>
                    {isServicesOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: 150, scale: 0.9 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 100, scale: 0.95 }}
                            transition={{ duration: 0.6, type: "spring", bounce: 0.2 }}
                            style={{
                                position: "fixed",
                                top: 0, left: 0, right: 0, bottom: 0,
                                zIndex: 2147483640,
                                pointerEvents: "auto",
                                background: "rgba(5, 10, 20, 0.97)",
                                backdropFilter: "blur(35px)",
                                WebkitBackdropFilter: "blur(35px)",
                            }}
                        >
                            {/* Close Button */}
                            <button
                                onClick={() => setIsServicesOpen(false)}
                                style={{
                                    position: "fixed",
                                    top: "max(30px, env(safe-area-inset-top, 30px))",
                                    right: "max(30px, env(safe-area-inset-right, 30px))",
                                    background: "#4361ee",
                                    border: "3px solid #ffffff",
                                    boxShadow: "0 0 30px rgba(67, 97, 238, 0.6)",
                                    color: "#ffffff",
                                    width: "60px", height: "60px",
                                    borderRadius: "50%",
                                    cursor: "pointer",
                                    display: "flex", justifyContent: "center", alignItems: "center",
                                    fontSize: "2rem", fontWeight: "900",
                                    transition: "all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
                                    zIndex: 2147483647,
                                }}
                                onMouseOver={(e) => {
                                    e.currentTarget.style.transform = "rotate(180deg) scale(1.15)";
                                    e.currentTarget.style.boxShadow = "0 0 50px rgba(0, 180, 216, 0.9)";
                                }}
                                onMouseOut={(e) => {
                                    e.currentTarget.style.transform = "rotate(0deg) scale(1)";
                                    e.currentTarget.style.boxShadow = "0 0 30px rgba(0, 180, 216, 0.6)";
                                }}
                            >
                                ✕
                            </button>

                            {/* Scrolling Body */}
                            <div
                                style={{ width: "100%", height: "100%", overflowY: "auto", display: "flex", flexDirection: "column", alignItems: "center", padding: "60px 20px" }}
                                onClick={() => setIsServicesOpen(false)}
                            >
                                <div
                                    className="container capabilities-container"
                                    style={{ position: "relative", marginTop: "auto", marginBottom: "auto", paddingTop: "60px", paddingBottom: "80px" }}
                                    onClick={(e) => e.stopPropagation()}
                                >
                                    <div className="text-center mb-5 mt-4 mt-lg-0">
                                        <h2 style={{ color: "#fff", fontWeight: "900", fontSize: "clamp(2.2rem, 5vw, 4rem)", letterSpacing: "-1px" }}>
                                            Explore Our Capabilities
                                        </h2>
                                        <h5 style={{ color: "#4361ee", fontWeight: "600", marginTop: "15px", fontSize: "1.25rem", textTransform: "uppercase", letterSpacing: "2px" }}>
                                            Transforming Enterprise Potential
                                        </h5>
                                    </div>

                                    <div className="row justify-content-center">
                                        {slides.map(({ title, desc, slug }, idx) => (
                                            <div key={idx} className="col-lg-4 mb-4">
                                                <Link href={slug ? `/services/${slug}` : "/services"} style={{ textDecoration: "none", display: "block", height: "100%" }}>
                                                    <div
                                                        className="vertical-service-card holographic-spotlight h-100"
                                                        onMouseMove={handleCardMouseMove}
                                                        style={{
                                                            padding: "40px 30px",
                                                            background: "rgba(20, 20, 50, 0.7)",
                                                            borderRadius: "24px",
                                                            border: "1px solid rgba(0, 180, 216, 0.3)",
                                                            borderTop: "4px solid #00b4d8",
                                                            boxShadow: "0 20px 40px rgba(0,0,0,0.6)",
                                                            transition: "all 0.4s ease",
                                                        }}
                                                    >
                                                        <div className="d-flex flex-column align-items-start mb-4">
                                                            <div style={{ background: "rgba(67,97,238,0.1)", padding: "12px", borderRadius: "12px", marginBottom: "20px" }}>
                                                                <i className="tji-arrow-right icon-arrow" style={{ color: "#4361ee", fontSize: "1.5rem" }} />
                                                            </div>
                                                            <h4 style={{ color: "#ffffff", fontSize: "1.5rem", fontWeight: "800", margin: 0 }}>
                                                                {title}
                                                            </h4>
                                                        </div>
                                                        <p style={{ color: "rgba(255,255,255,0.85)", fontSize: "1.1rem", margin: 0, lineHeight: "1.7" }}>
                                                            {desc}
                                                        </p>
                                                    </div>
                                                </Link>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>,
                document.body
            )}

            <style jsx>{`
            .hero-container {
                padding-top: 160px !important;
                padding-bottom: 60px !important;
            }
            /* ─── Video Background ─── */
            .video-bg-wrap {
                position: absolute;
                inset: 0;
                z-index: 0;
                overflow: hidden;
            }

            /* ─── Kill ALL browser-native video overlay controls ─── */
            .video-bg-wrap video::-webkit-media-controls { display: none !important; }
            .video-bg-wrap video::-webkit-media-controls-enclosure { display: none !important; }
            .video-bg-wrap video::-webkit-media-controls-panel { display: none !important; }
            .video-bg-wrap video::-webkit-media-controls-overlay-play-button { display: none !important; }
            .video-bg-wrap video::-webkit-media-controls-start-playback-button { display: none !important; }
            .video-bg-wrap video::-webkit-media-controls-fullscreen-button { display: none !important; }
            .video-bg-wrap video::-internal-media-controls-overflow-button { display: none !important; }
            .video-bg-wrap video::--webkit-media-controls-picture-in-picture-button { display: none !important; }

            /* ─── Eyebrow Tag ─── */
            .hero-eyebrow-tag {
                display: inline-flex;
                align-items: center;
                gap: 8px;
                background: rgba(67, 97, 238, 0.12);
                border: 1px solid rgba(67, 97, 238, 0.45);
                color: #ffffff;
                font-size: 0.78rem;
                font-weight: 700;
                letter-spacing: 2.5px;
                text-transform: uppercase;
                padding: 7px 18px;
                border-radius: 100px;
                backdrop-filter: blur(6px);
                -webkit-backdrop-filter: blur(6px);
                /* Critical: NO text-shadow or blur */
                text-rendering: optimizeLegibility;
                -webkit-font-smoothing: antialiased;
                -webkit-user-select: none !important;
                -moz-user-select: none !important;
                -ms-user-select: none !important;
                user-select: none !important;
                pointer-events: none !important;
            }
            /* Hidden Selection Color for the whole hero wrapper - total protection */
            .tcs-hero-wrapper ::selection {
                background: transparent !important;
                color: inherit !important;
            }
            .tcs-hero-wrapper ::-moz-selection {
                background: transparent !important;
                color: inherit !important;
            }
            .hero-eyebrow-dot {
                width: 6px; height: 6px;
                border-radius: 50%;
                background: #4361ee;
                box-shadow: 0 0 10px #4361ee;
                flex-shrink: 0;
                animation: heroDotPulse 2s ease-in-out infinite;
            }
            @keyframes heroDotPulse {
                0%, 100% { opacity: 1; }
                50% { opacity: 0.4; }
            }

            /* ─── Main Title ─── */
            .hero-main-title {
                color: #ffffff;
                /* Optimized clamp for mobile: 2.2rem base ensures words like 'Transformation' fit on small screens */
                font-size: clamp(2.2rem, 6vw, 5.5rem);
                font-weight: 900;
                line-height: 1.05;
                letter-spacing: -2px;
                margin: 0 0 24px 0;
                text-rendering: optimizeLegibility;
                -webkit-font-smoothing: antialiased;
                -moz-osx-font-smoothing: grayscale;
                /* Prevent text selection and clicks - NUCLEAR FIX */
                -webkit-user-select: none !important;
                -moz-user-select: none !important;
                -ms-user-select: none !important;
                user-select: none !important;
                pointer-events: none !important;
            }
            .hero-main-title * {
                user-select: none !important;
                -webkit-user-select: none !important;
            }

            /* Solid white word — pops from ANY background via multi-layer shadow */
            .hero-word-solid {
                display: inline;
                color: #ffffff;
                -webkit-text-fill-color: #ffffff;
                background: none;
                -webkit-background-clip: unset;
                background-clip: unset;
                /* 5-layer shadow stack: crisp base + dark glow + spread for depth */
                text-shadow:
                    0 1px 2px  rgba(0,0,0,1.0),
                    0 2px 8px  rgba(0,0,0,0.95),
                    0 4px 20px rgba(0,0,0,0.85),
                    0 8px 40px rgba(0,0,0,0.60),
                    0 0px 60px rgba(0,0,0,0.40);
            }

            /* Accent words — vivid cyan that glows */
            .hero-accent-word {
                display: inline;
                position: relative;
                background: linear-gradient(135deg, #4361ee 0%, #ffffff 100%);
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
                background-clip: text;
                /* Glow behind the text — element-level, not text-shadow (which blurs gradient text) */
                filter:
                    drop-shadow(0 0 10px  rgba(67, 97, 238, 0.90))
                    drop-shadow(0 2px 25px rgba(255, 255, 255, 0.30))
                    drop-shadow(0 4px 45px rgba(67, 97, 238, 0.50));
            }
            .hero-accent-word--secondary {
                background: linear-gradient(135deg, #ffffff 0%, #cceeff 100%);
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
                background-clip: text;
                filter:
                    drop-shadow(0 0 6px  rgba(200, 240, 255, 0.85))
                    drop-shadow(0 2px 18px rgba(180, 220, 255, 0.60))
                    drop-shadow(0 4px 35px rgba(0, 0, 0, 0.70));
            }

            /* ─── Subtext ─── */
            .hero-subtext {
                color: #ffffff;
                font-size: clamp(1.05rem, 1.6vw, 1.25rem);
                max-width: 560px;
                line-height: 1.75;
                margin-bottom: 32px;
                font-weight: 600;
                text-rendering: optimizeLegibility;
                -webkit-font-smoothing: antialiased;
                -moz-osx-font-smoothing: grayscale;
                /* Prevent text selection and clicks - NUCLEAR FIX */
                -webkit-user-select: none !important;
                -moz-user-select: none !important;
                -ms-user-select: none !important;
                user-select: none !important;
                pointer-events: none !important;
                /* Deep shadow stack — creates a dark halo around every letter */
                text-shadow:
                    0 0   2px  rgba(0,0,0,1.0),
                    0 1px 3px  rgba(0,0,0,1.0),
                    0 2px 8px  rgba(0,0,0,0.95),
                    0 4px 18px rgba(0,0,0,0.85),
                    0 6px 35px rgba(0,0,0,0.70);
            }

            /* ─── Ghost CTA ─── */
            .hero-ghost-btn {
                display: inline-flex;
                align-items: center;
                gap: 8px;
                color: #ffffff;
                font-size: 0.95rem;
                font-weight: 600;
                text-decoration: none;
                padding: 12px 24px;
                border: 1.5px solid rgba(255,255,255,0.35);
                border-radius: 8px;
                letter-spacing: 0.5px;
                backdrop-filter: blur(8px);
                -webkit-backdrop-filter: blur(8px);
                background: rgba(255,255,255,0.06);
                transition: all 0.3s ease;
                -webkit-font-smoothing: antialiased;
            }
            .hero-ghost-btn:hover {
                background: rgba(0, 180, 216, 0.18);
                border-color: rgba(0, 180, 216, 0.7);
                color: #00d4f5;
                transform: translateX(4px);
            }
            .hero-ghost-arrow {
                transition: transform 0.3s ease;
            }
            .hero-ghost-btn:hover .hero-ghost-arrow {
                transform: translateX(5px);
            }

            /* ─── Trust Strip ─── */
            .hero-trust-strip {
                display: flex;
                flex-wrap: wrap;
                gap: 24px;
                margin-top: 36px;
                padding-top: 28px;
                border-top: 1px solid rgba(255,255,255,0.1);
            }
            .hero-trust-item {
                color: rgba(220, 238, 255, 0.90);
                font-size: 0.85rem;
                font-weight: 700;
                letter-spacing: 0.5px;
                display: flex;
                align-items: center;
                gap: 6px;
                -webkit-font-smoothing: antialiased;
                text-shadow: 0 1px 6px rgba(0,0,0,0.9);
            }
            .hero-trust-check {
                color: #00d4f5;
                font-size: 0.9rem;
            }

            /* ─── Leftover artifact removed ─── */

            /* ─── Spinner  ─── */
            .continuous-spin {
                animation: spinText 10s linear infinite;
            }
            @keyframes spinText {
                0%   { transform: translate(-50%, -50%) rotate(0deg); }
                100% { transform: translate(-50%, -50%) rotate(360deg); }
            }

            /* ─── Pulsar Ring ─── */
            .pulsar-ring::after {
                content: "";
                position: absolute;
                top: -10px; left: -10px; right: -10px; bottom: -10px;
                border: 2px solid rgba(67, 97, 238, 0.5);
                border-radius: 50%;
                animation: radarPulse 3s infinite cubic-bezier(0.25, 1, 0.5, 1);
                pointer-events: none;
                z-index: -1;
            }
            @keyframes radarPulse {
                0%   { transform: scale(0.9); opacity: 1; }
                100% { transform: scale(1.6); opacity: 0; }
            }

            /* ─── Service Cards ─── */
            .vertical-service-card {
                will-change: transform, opacity;
                position: relative;
                overflow: hidden;
            }
            .holographic-spotlight::before {
                content: "";
                position: absolute;
                top: 0; left: 0; right: 0; bottom: 0;
                background: radial-gradient(circle 200px at var(--mouse-x, -500px) var(--mouse-y, -500px), rgba(0, 180, 216, 0.35), transparent 80%);
                opacity: 0;
                transition: opacity 0.5s ease;
                pointer-events: none;
                z-index: 0;
            }
            .holographic-spotlight:hover::before { opacity: 1; }
            .holographic-spotlight > div { position: relative; z-index: 2; }
            .vertical-service-card:hover {
                background: rgba(0, 180, 216, 0.15) !important;
                border-color: rgba(0, 180, 216, 0.6) !important;
                transform: translateY(-8px) !important;
                box-shadow: 0 15px 35px rgba(0,0,0,0.6), inset 0 0 20px rgba(0,180,216,0.2) !important;
            }
            .vertical-service-card:hover .icon-arrow {
                transform: translate(4px, -4px);
            }

                .hero-explore-trigger .circle-text-wrap {
                    position: relative !important;
                    inset-inline-end: auto !important;
                    bottom: auto !important;
                    margin: 0 !important;
                    width: 100% !important;
                    height: 100% !important;
                    background: transparent !important;
                }
                .hero-explore-trigger .circle-text,
                .hero-explore-trigger .circle-icon {
                    transform: translate(-50%, -50%) !important;
                }

                /* ─── Mobile ─── */
                @media (max-width: 991px) {
                    .hero-container {
                        padding-top: 130px !important;
                        padding-bottom: 220px !important;
                    }
                    .explore-more-trigger {
                        position: absolute !important;
                        transform: translateX(-50%) scale(0.65) !important;
                        bottom: 30px !important;
                        left: 50% !important;
                        right: auto !important;
                    }
                    .capabilities-container {
                        margin-top: 50px !important;
                        padding-top: 10px !important;
                    }
                    .tcs-hero-wrapper {
                        height: auto !important;
                        min-height: 100vh !important;
                        align-items: center !important;
                    }
                    .hero-main-title {
                        letter-spacing: -1px;
                    }
                    .hero-trust-strip {
                        gap: 14px;
                    }
                }
        `}</style>
        </>
    );
};

export default memo(HeroSlider);
