"use client";

import { useState } from "react";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import ButtonPrimary from "@/components/shared/buttons/ButtonPrimary";
import EmailAutocomplete from "@/components/shared/form/EmailAutocomplete";
import TurnstileWidget from "@/components/shared/form/TurnstileWidget";
import Link from "next/link";
import Swal from "sweetalert2";

const GCCContactSection = () => {
    const [phone, setPhone] = useState("");
    const [formattedPhone, setFormattedPhone] = useState("");
    const [email, setEmail] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

    const handleSubmit = async (event) => {
        event.preventDefault();
        setIsSubmitting(true);

        try {
            const form = event.currentTarget;
            const formData = new FormData(form);
            const turnstileToken = formData.get("cf-turnstile-response");

            if (!turnstileSiteKey) {
                throw new Error("Turnstile is not configured.");
            }

            if (!turnstileToken) {
                throw new Error("Please complete the verification.");
            }

            const data = {
                firstName: formData.get("cfName2"),
                lastName: "",
                email,
                mobile: formattedPhone || phone,
                subject: `GCC Inquiry - ${formData.get("cfRequirement2") || "GCC Setup"}`,
                message: [
                    `Company Name: ${formData.get("cfCompany2") || "-"}`,
                    `Requirement: ${formData.get("cfRequirement2") || "GCC Setup"}`,
                    `Phone: ${formattedPhone || phone || "-"}`,
                    "Source: GCC Contact Section",
                ].join("\n"),
                turnstileToken,
            };

            const response = await fetch("/api/gcc-contact", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(data),
            });

            const result = await response.json();

            if (result.success) {
                Swal.fire({
                    icon: "success",
                    title: "Message Sent!",
                    text: result.message,
                    confirmButtonColor: "var(--tj-color-theme-primary)",
                    heightAuto: false,
                    scrollbarPadding: false,
                });
                form.reset();
                setPhone("");
                setFormattedPhone("");
                setEmail("");
            } else {
                throw new Error(result.error || "Something went wrong");
            }
        } catch (error) {
                Swal.fire({
                    icon: "error",
                    title: "Oops...",
                    text: error.message,
                    confirmButtonColor: "var(--tj-color-theme-primary)",
                    heightAuto: false,
                    scrollbarPadding: false,
                });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section id="gcc-contact" className="tj-contact-section section-gap contact-blue">
            <div className="container">
                <div className="row align-items-start">
                    <div className="col-lg-5">
                        <div className="gcc-contact-left wow fadeInUp" data-wow-delay=".3s">
                            <div className="sec-heading">
                                {/* <span className="sub-title text-white">
                                    <i className="tji-box"></i>Contact Us
                                </span> */}
                                <h4 style={{ color: 'var(--tj-color-theme-primary)', fontSize: '14px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <i className="tji-box"></i> Contact Us
                                </h4>
                                <h2 className="sec-title title-anim">Let's discuss how we can help you set up or scale your GCC.</h2>
                            </div>
                            <div className="gcc-address-section mt-4">
                                <h4 style={{ color: '#ffffff', fontSize: '24px', fontWeight: '700', marginBottom: '30px', position: 'relative', display: 'inline-block' }}>
                                    Our Address
                                    <span style={{ position: 'absolute', bottom: '-8px', left: '0', width: '40px', height: '3px', background: 'var(--tj-color-theme-primary)', borderRadius: '2px' }}></span>
                                </h4>
                                
                                <div className="gcc-contact-cards" style={{ display: 'grid', gap: '20px', marginTop: '10px' }}>
                                    {/* Phone Card */}
                                    <div className="contact-card" style={{ 
                                        background: 'rgba(255, 255, 255, 0.05)', 
                                        backdropFilter: 'blur(12px)', 
                                        border: '1px solid rgba(255, 255, 255, 0.1)', 
                                        borderRadius: '16px', 
                                        padding: '20px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '20px',
                                        transition: 'all 0.3s ease'
                                    }}>
                                        <div style={{ 
                                            width: '48px', 
                                            height: '48px', 
                                            borderRadius: '50%', 
                                            background: 'rgba(59, 130, 246, 0.15)', 
                                            display: 'flex', 
                                            alignItems: 'center', 
                                            justifyContent: 'center',
                                            flexShrink: 0
                                        }}>
                                            <i className="tji-phone" style={{ color: '#60a5fa', fontSize: '20px' }}></i>
                                        </div>
                                        <div>
                                            <span style={{ color: 'rgba(255, 255, 255, 0.5)', fontSize: '11px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1px', display: 'block', marginBottom: '4px' }}>Phone</span>
                                            <Link href="tel:+916743513070" style={{ color: '#ffffff', fontSize: '17px', fontWeight: '600', textDecoration: 'none' }}>
                                                +91 674 351 3070
                                            </Link>
                                        </div>
                                    </div>

                                    {/* Email Card */}
                                    <div className="contact-card" style={{ 
                                        background: 'rgba(255, 255, 255, 0.05)', 
                                        backdropFilter: 'blur(12px)', 
                                        border: '1px solid rgba(255, 255, 255, 0.1)', 
                                        borderRadius: '16px', 
                                        padding: '20px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '20px',
                                        transition: 'all 0.3s ease'
                                    }}>
                                        <div style={{ 
                                            width: '48px', 
                                            height: '48px', 
                                            borderRadius: '50%', 
                                            background: 'rgba(168, 85, 247, 0.15)', 
                                            display: 'flex', 
                                            alignItems: 'center', 
                                            justifyContent: 'center',
                                            flexShrink: 0
                                        }}>
                                            <i className="tji-envelop" style={{ color: '#c084fc', fontSize: '20px' }}></i>
                                        </div>
                                        <div>
                                            <span style={{ color: 'rgba(255, 255, 255, 0.5)', fontSize: '11px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1px', display: 'block', marginBottom: '4px' }}>Email</span>
                                            <Link href="mailto:gcc@enfycon.com" style={{ color: '#ffffff', fontSize: '17px', fontWeight: '600', textDecoration: 'none' }}>
                                                gcc@enfycon.com
                                            </Link>
                                        </div>
                                    </div>

                                    {/* Office Card */}
                                    <div className="contact-card" style={{ 
                                        background: 'rgba(255, 255, 255, 0.05)', 
                                        backdropFilter: 'blur(12px)', 
                                        border: '1px solid rgba(255, 255, 255, 0.1)', 
                                        borderRadius: '16px', 
                                        padding: '24px 20px',
                                        display: 'flex',
                                        alignItems: 'flex-start',
                                        gap: '20px',
                                        transition: 'all 0.3s ease'
                                    }}>
                                        <div style={{ 
                                            width: '48px', 
                                            height: '48px', 
                                            borderRadius: '50%', 
                                            background: 'rgba(16, 185, 129, 0.15)', 
                                            display: 'flex', 
                                            alignItems: 'center', 
                                            justifyContent: 'center',
                                            flexShrink: 0
                                        }}>
                                            <i className="tji-location-3" style={{ color: '#34d399', fontSize: '20px' }}></i>
                                        </div>
                                        <div>
                                            <span style={{ color: 'rgba(255, 255, 255, 0.5)', fontSize: '11px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1px', display: 'block', marginBottom: '8px' }}>Bhubaneswar Office</span>
                                            <p style={{ color: 'rgba(255, 255, 255, 0.85)', fontSize: '15px', lineHeight: '1.6', margin: '0' }}>
                                                N4/345, Block N4, IRC Village,<br />
                                                Bhubaneswar, Odisha 751015, India.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="col-lg-7">
                        <div className="contact-form style-2 wow fadeInUp" data-wow-delay=".4s">
                            <div className="sec-heading">
                                {/* <span className="sub-title text-white">
                                    <i className="tji-box"></i>GCC Contact
                                </span> */}
                                <h2 className="sec-title title-anim">
                                    Start Your <span>GCC Journey.</span>
                                </h2>
                            </div>

                            <form id="contact-form-gcc" onSubmit={handleSubmit}>
                                <div className="row wow fadeInUp" data-wow-delay=".5s">
                                    <div className="col-sm-6">
                                        <div className="form-input">
                                            <input type="text" name="cfName2" placeholder="Name *" required />
                                        </div>
                                    </div>

                                    <div className="col-sm-6">
                                        <div className="form-input">
                                            <input type="text" name="cfCompany2" placeholder="Company Name *" required />
                                        </div>
                                    </div>

                                    <div className="col-sm-6">
                                        <div className="form-input">
                                            <EmailAutocomplete
                                                name="cfEmail2"
                                                placeholder="Work Email *"
                                                required={true}
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                            />
                                        </div>
                                    </div>

                                    <div className="col-sm-6">
                                        <div className="form-input custom-phone-input contact2-phone">
                                            <PhoneInput
                                                country={"in"}
                                                value={phone}
                                                onChange={(rawPhone, country, event, formattedValue) => {
                                                    setPhone(rawPhone);
                                                    setFormattedPhone(formattedValue);
                                                }}
                                                enableSearch={true}
                                                searchPlaceholder="Search country..."
                                                searchNotFound="No country found"
                                                inputProps={{
                                                    name: "cfPhone2",
                                                    required: true,
                                                    autoFocus: false,
                                                }}
                                                containerClass="phone-container"
                                                inputClass="phone-input-field"
                                                buttonClass="phone-dropdown-button"
                                            />
                                        </div>
                                    </div>

                                    <div className="col-sm-6">
                                        <div className="form-input">
                                            <select name="cfRequirement2" className="gcc-contact-select" defaultValue="GCC Setup" required>
                                                <option value="Staffing">Requirement: Staffing</option>
                                                <option value="Non-IT">Requirement: Non-IT</option>
                                                <option value="GCC Setup">Requirement: GCC Setup</option>
                                            </select>
                                        </div>
                                    </div>

                                    {turnstileSiteKey ? (
                                        <div className="col-sm-12">
                                            <TurnstileWidget siteKey={turnstileSiteKey} theme="dark" />
                                        </div>
                                    ) : null}

                                    <div className="submit-btn">
                                        <ButtonPrimary
                                            text={isSubmitting ? "Sending..." : "Send Message"}
                                            type={"submit"}
                                            disabled={isSubmitting}
                                        />
                                    </div>

                                    <p className="recaptcha-note text-white mt-3">
                                        This site is protected by Cloudflare Turnstile.
                                    </p>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-shape-1">
                <img src="/images/shape/pattern-2.svg" alt="" />
            </div>
            <div className="bg-shape-2">
                <img src="/images/shape/pattern-3.svg" alt="" />
            </div>
        </section>
    );
};

export default GCCContactSection;
