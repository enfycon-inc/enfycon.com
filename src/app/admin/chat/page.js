"use client";

import React from 'react';

export default function AdminChatDashboard() {
  return (
    <div style={{ display: 'flex', height: '100vh', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f8fafc', color: '#475569', fontFamily: 'Inter, sans-serif' }}>
      <div style={{ textAlign: 'center' }}>
        <i className="fa-solid fa-robot" style={{ fontSize: '48px', color: '#6366f1', marginBottom: '16px' }}></i>
        <h1 style={{ fontSize: '24px', fontWeight: 'bold', margin: '0 0 8px 0' }}>Admin Chat Disabled</h1>
        <p style={{ margin: 0 }}>The chatbot is currently running in fully automated AI mode.<br/>No human-in-the-loop features are active.</p>
      </div>
    </div>
  );
}
