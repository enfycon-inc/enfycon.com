import React, { useState } from 'react';
import { Colors } from './Constants';

const GccContactForm = () => {
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <section id="contact" style={{ padding: "120px 0", background: Colors.navy, overflow: "hidden", position: "relative" }}>
      <div style={{ position: "absolute", bottom: "-10%", left: "-5%", width: "500px", height: "500px", background: `${Colors.blue}10`, borderRadius: "50%", filter: "blur(120px)" }}></div>
      
      <div className="container" style={{ position: "relative", zIndex: 2 }}>
        <div style={{ maxWidth: "1000px", margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: "5rem", background: Colors.white, borderRadius: "32px", overflow: "hidden", boxShadow: "0 50px 100px rgba(0,0,0,0.3)" }}>
          
          {/* Contact Info Side */}
          <div style={{ background: Colors.blue, color: Colors.white, padding: "5rem 4rem", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div>
              <h4 style={{ fontSize: "2.2rem", fontWeight: 900, marginBottom: "1.5rem" }}>Let's Build Your <span style={{ color: Colors.blueLight }}>India Hub</span></h4>
              <p style={{ opacity: 0.8, lineHeight: 1.6, fontSize: "1rem" }}>
                Our strategic facility experts are ready to help you navigate the India GCC landscape. From discovery to deployment, Enfycon is your partner in growth.
              </p>
            </div>
            
            <div style={{ display: "grid", gap: "2rem" }}>
              <div style={{ display: "flex", gap: "1.5rem", alignItems: "center" }}>
                <div style={{ fontSize: "1.5rem" }}>📍</div>
                <div>
                  <div style={{ fontSize: "0.8rem", textTransform: "uppercase", opacity: 0.7, fontWeight: 800 }}>Visit Us</div>
                  <div style={{ fontWeight: 600 }}>C-56/30, Sector 62, Noida, India</div>
                </div>
              </div>
              <div style={{ display: "flex", gap: "1.5rem", alignItems: "center" }}>
                <div style={{ fontSize: "1.5rem" }}>📧</div>
                <div>
                  <div style={{ fontSize: "0.8rem", textTransform: "uppercase", opacity: 0.7, fontWeight: 800 }}>Direct Email</div>
                  <div style={{ fontWeight: 600 }}>info@enfycon.com</div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Form Side */}
          <div style={{ padding: "5rem" }}>
            {formSubmitted ? (
               <div style={{ textAlign: "center", padding: "3rem 0" }}>
                 <div style={{ fontSize: "4rem", marginBottom: "1.5rem" }}>✅</div>
                 <h4 style={{ fontSize: "1.8rem", fontWeight: 900, color: Colors.navy }}>Strategic Request Received</h4>
                 <p style={{ color: Colors.gray, marginTop: "1rem" }}>Our GCC consultants will reach out within 24 hours to schedule your discovery call.</p>
               </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: "grid", gap: "2rem" }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
                  <div>
                    <label style={{ display: "block", marginBottom: "0.8rem", fontSize: "0.85rem", fontWeight: 800, color: Colors.navy }}>Your Name</label>
                    <input type="text" required style={{ width: "100%", padding: "1rem", borderRadius: "8px", border: `1px solid ${Colors.border}`, background: "#f8fafc", fontSize: "0.95rem" }} placeholder="John Doe" />
                  </div>
                  <div>
                    <label style={{ display: "block", marginBottom: "0.8rem", fontSize: "0.85rem", fontWeight: 800, color: Colors.navy }}>Business Email</label>
                    <input type="email" required style={{ width: "100%", padding: "1rem", borderRadius: "8px", border: `1px solid ${Colors.border}`, background: "#f8fafc", fontSize: "0.95rem" }} placeholder="john@company.com" />
                  </div>
                </div>
                <div>
                  <label style={{ display: "block", marginBottom: "0.8rem", fontSize: "0.85rem", fontWeight: 800, color: Colors.navy }}>Engagement Model</label>
                  <select style={{ width: "100%", padding: "1rem", borderRadius: "8px", border: `1px solid ${Colors.border}`, background: "#f8fafc", fontSize: "0.95rem" }}>
                    <option>Dedicated GCC Setup</option>
                    <option>Shared Facility Model</option>
                    <option>Hybrid Engagement</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: "block", marginBottom: "0.8rem", fontSize: "0.85rem", fontWeight: 800, color: Colors.navy }}>Project Scope</label>
                  <textarea rows="4" style={{ width: "100%", padding: "1rem", borderRadius: "8px", border: `1px solid ${Colors.border}`, background: "#f8fafc", fontSize: "0.95rem" }} placeholder="Tell us about your team size and functional focus (e.g., IT, Shared Services)..."></textarea>
                </div>
                <div style={{ gridColumn: "span 2", marginTop: "1rem" }}>
                   <button type="submit" style={{ width: "100%", padding: "1.2rem", borderRadius: "8px", background: Colors.blue, color: Colors.white, fontWeight: 800, fontSize: "1rem", border: "none", cursor: "pointer", transition: "all 0.3s ease" }} className="form-submit-btn">
                      Request Strategic Consultation
                   </button>
                   <p style={{ textAlign: "center", marginTop: "1.5rem", fontSize: "0.85rem", color: Colors.gray }}>
                      Or reach out directly at <a href="mailto:info@enfycon.com" style={{ color: Colors.blue, fontWeight: 700, textDecoration: "none" }}>info@enfycon.com</a>
                   </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default GccContactForm;
