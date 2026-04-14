"use client";
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Image from "next/image";

const CinematicIntro = ({ onComplete }) => {
    const [isVisible, setIsVisible] = useState(true);

    // Generate particles client-side only to avoid SSR hydration mismatch
    // (Math.random() produces different values on server vs client)
    const [particles, setParticles] = useState([]);

    useEffect(() => {
        setParticles(
            Array.from({ length: 80 }).map((_, i) => {
                const angle = Math.random() * Math.PI * 2;
                const distance = 40 + Math.random() * 60;
                return {
                    id: i,
                    targetX: Math.cos(angle) * distance,
                    targetY: Math.sin(angle) * distance,
                    size: Math.random() * 2 + 1 + "px",
                    duration: Math.random() * 3 + 2,
                    delay: Math.random() * 3,
                    color: i % 3 === 0 ? "#00b4d8" : "#ffffff",
                };
            })
        );
    }, []);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsVisible(false);
            setTimeout(onComplete, 1000); // Elegant smooth exit
        }, 3000); // 3 seconds to fully appreciate the 3D field

        return () => clearTimeout(timer);
    }, [onComplete]);

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, filter: "brightness(2) blur(20px)" }}
                    transition={{ duration: 0.9, ease: "easeInOut" }}
                    style={{
                        position: "fixed",
                        inset: 0,
                        backgroundColor: "#050a14",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        zIndex: 9999,
                        overflow: "hidden",
                    }}
                >
                    {/* 3D Moving Starfield */}
                    <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
                        {particles.map((p) => (
                            <motion.div
                                key={p.id}
                                initial={{ 
                                    x: "50vw", 
                                    y: "50vh", 
                                    scale: 0, 
                                    opacity: 0 
                                }}
                                animate={{ 
                                    x: `calc(50vw + ${p.targetX}vw)`,
                                    y: `calc(50vh + ${p.targetY}vh)`,
                                    scale: [0, 2.5, 4],
                                    opacity: [0, 0.8, 0]
                                }}
                                transition={{ 
                                    duration: p.duration, 
                                    repeat: Infinity, 
                                    delay: p.delay,
                                    ease: "easeIn"
                                }}
                                style={{
                                    position: "absolute",
                                    width: p.size,
                                    height: p.size,
                                    borderRadius: "50%",
                                    background: p.color,
                                    boxShadow: `0 0 10px ${p.color}`,
                                    willChange: "transform, opacity",
                                }}
                            />
                        ))}
                    </div>

                    {/* Central Logo (Immediate Entry) */}
                    <div style={{ position: "relative", zIndex: 10 }}>
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0, filter: "blur(10px)" }}
                            animate={{ scale: 1, opacity: 1, filter: "blur(0px)" }}
                            transition={{ 
                                duration: 1.5, 
                                ease: [0.34, 1.56, 0.64, 1] // Bouncy soft entry
                            }}
                            style={{ 
                                width: "clamp(220px, 65vw, 320px)", 
                                height: "auto"
                            }}
                        >
                            <Image
                                src="/images/logos/enfycon-white.png"
                                alt="Enfycon Logo"
                                width={320}
                                height={80}
                                priority
                                style={{ 
                                    width: "100%",
                                    height: "auto",
                                    objectFit: "contain",
                                    filter: "drop-shadow(0 0 40px rgba(0, 180, 216, 0.6))"
                                }}
                            />
                        </motion.div>

                        {/* Core Aura Pulse */}
                        <motion.div
                            animate={{ 
                                scale: [1, 1.2, 1],
                                opacity: [0.2, 0.5, 0.2]
                            }}
                            transition={{ 
                                duration: 4,
                                repeat: Infinity,
                                ease: "easeInOut"
                            }}
                            style={{
                                position: "absolute",
                                left: "50%",
                                top: "50%",
                                transform: "translate(-50%, -50%)",
                                width: "350px",
                                height: "350px",
                                background: "radial-gradient(circle, rgba(0, 180, 216, 0.3) 0%, transparent 70%)",
                                borderRadius: "50%",
                                pointerEvents: "none",
                                zIndex: -1
                            }}
                        />
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default CinematicIntro;
