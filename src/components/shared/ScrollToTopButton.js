"use client";
import React from "react";

export default function ScrollToTopButton({ text }) {
  return (
    <button 
      onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})} 
      style={{ 
        padding: '15px 30px', 
        background: '#2563eb', 
        color: '#fff', 
        border: 'none', 
        borderRadius: '100px', 
        fontWeight: 700, 
        fontSize: '16px', 
        cursor: 'pointer',
        display: 'inline-block'
      }}
    >
      {text}
    </button>
  );
}
