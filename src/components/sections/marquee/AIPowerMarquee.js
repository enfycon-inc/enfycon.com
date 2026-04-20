"use client";

import React from "react";
import { motion } from "framer-motion";

const AIPowerMarquee = () => {
  const slogan = "Empower Your Success with Enfycon AI Power";
  
  // Repeating the slogan to ensure seamless loop
  const items = Array(10).fill(slogan);

  return (
    <section className="ai-power-marquee-section" style={{ 
      overflow: 'hidden', 
      background: '#040b16', // Darker background to match Hero exactly
      padding: '50px 0',
      position: 'relative',
      borderBottom: '1px solid rgba(255,255,255,0.03)',
      borderTop: '1px solid rgba(255,255,255,0.03)'
    }}>
      {/* Background glow effect */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '100%',
        height: '100%',
        background: 'radial-gradient(ellipse at center, rgba(37, 99, 235, 0.15) 0%, transparent 70%)',
        zIndex: 0,
        filter: 'blur(40px)',
        pointerEvents: 'none'
      }} />

      <div style={{ position: 'relative', zIndex: 1 }}>
        <motion.div
          animate={{ x: [0, -1000] }}
          transition={{ 
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 25,
              ease: "linear",
            }
          }}
          style={{ 
            display: 'flex', 
            whiteSpace: 'nowrap',
            gap: '80px',
            alignItems: 'center'
          }}
        >
          {items.map((text, index) => (
            <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '80px' }}>
              <h2 style={{ 
                fontSize: 'clamp(2.5rem, 4vw, 4.5rem)', 
                fontWeight: 900, 
                margin: 0,
                letterSpacing: '0.02em',
                textTransform: 'uppercase',
                // Interleave solid gradient text with an outlined hollow style
                color: index % 2 !== 0 ? 'transparent' : 'rgba(255,255,255,0.02)',
                WebkitTextStroke: index % 2 === 0 ? '1.5px rgba(255,255,255,0.3)' : 'none',
                background: index % 2 !== 0 ? 'linear-gradient(135deg, #ffffff 0%, #60a5fa 50%, #2563eb 100%)' : 'none',
                WebkitBackgroundClip: index % 2 !== 0 ? 'text' : 'border-box',
                WebkitTextFillColor: index % 2 !== 0 ? 'transparent' : 'inherit',
              }}>
                {text}
              </h2>
              {/* Premium Four-Point Sparkle Icon */}
              <div style={{ 
                color: '#3b82f6',
                filter: 'drop-shadow(0 0 15px rgba(59, 130, 246, 0.8))',
                display: 'flex'
              }}>
                <svg width="42" height="42" viewBox="0 0 24 24" fill="currentColor">
                   <path d="M12 2L14.88 9.12L22 12L14.88 14.88L12 22L9.12 14.88L2 12L9.12 9.12L12 2Z" />
                </svg>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default AIPowerMarquee;
