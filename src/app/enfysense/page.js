import React from "react";
import { Download, ShieldAlert } from "lucide-react";
import { constructMetadata } from "@/libs/seo";

export const metadata = constructMetadata({
  title: "EnfySense Download | enfycon",
  description: "Download EnfySense Desktop for employee productivity monitoring.",
  canonicalUrl: "https://www.enfycon.com/enfysense",
});

export default function EnfySensePage() {
  const downloadUrl = "https://github.com/imsahadeb/Sense-Desktop/releases/download/v1.2.9/EnfySense-win-Setup.exe";

  return (
    <div style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      padding: '20px',
      background: '#f1f5f9',
      fontFamily: 'sans-serif'
    }}>
      <div style={{ 
        maxWidth: '550px', 
        width: '100%', 
        background: '#ffffff', 
        padding: '50px 40px', 
        borderRadius: '24px', 
        boxShadow: '0 20px 50px rgba(0,0,0,0.08)',
        textAlign: 'center'
      }}>
        <div style={{ 
          display: 'inline-flex', 
          padding: '12px 24px', 
          background: 'rgba(67, 97, 238, 0.1)', 
          color: '#4361ee', 
          borderRadius: '100px',
          fontSize: '14px',
          fontWeight: 700,
          marginBottom: '24px',
          textTransform: 'uppercase',
          letterSpacing: '1px'
        }}>
          EnfySense Desktop
        </div>

        <h1 style={{ fontSize: '32px', fontWeight: 800, marginBottom: '16px', color: '#0f172a' }}>
          Productivity Monitoring
        </h1>
        
        <p style={{ color: '#64748b', fontSize: '18px', marginBottom: '40px', lineHeight: 1.6 }}>
          Please download and install the EnfySense desktop application on your workstation to enable professional productivity monitoring and gain insights into your daily performance.
        </p>

        <a 
          href={downloadUrl}
          style={{ 
            display: 'inline-flex',
            alignItems: 'center',
            gap: '12px',
            backgroundColor: '#4361ee',
            color: '#ffffff',
            padding: '18px 36px',
            borderRadius: '16px',
            fontSize: '18px',
            fontWeight: 600,
            textDecoration: 'none',
            boxShadow: '0 10px 20px rgba(67, 97, 238, 0.2)'
          }}
        >
          <Download size={22} />
          Download for Windows
        </a>

        <div style={{ 
          marginTop: '50px', 
          padding: '30px', 
          background: '#fffbeb', 
          borderRadius: '20px', 
          border: '1px solid #fef3c7',
          textAlign: 'left'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px', color: '#b45309' }}>
            <ShieldAlert size={20} />
            <strong style={{ fontSize: '16px', fontWeight: 700 }}>Employee Disclaimer</strong>
          </div>
          <p style={{ color: '#92400e', fontSize: '14px', lineHeight: 1.7, margin: 0 }}>
            This application is intended strictly for professional productivity monitoring. 
            Employees are advised <strong>not to store personal files or conduct personal activities</strong> on monitored systems, 
            as activity is tracked for organizational efficiency and performance assessment.
          </p>
        </div>
        
        <div style={{ marginTop: '40px', color: '#94a3b8', fontSize: '13px' }}>
          Version 1.2.9 | © {new Date().getFullYear()} Enfycon
        </div>
      </div>
    </div>
  );
}
