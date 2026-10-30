"use client";
import { useState } from "react";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import ButtonPrimary from "@/components/shared/buttons/ButtonPrimary";
import TurnstileWidget from "@/components/shared/form/TurnstileWidget";
import Swal from "sweetalert2";

const TenderlinkedSubscriptionForm = () => {
    const [phone, setPhone] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            const formData = new FormData(e.target);
            const turnstileToken = formData.get("cf-turnstile-response");

            if (!turnstileSiteKey) {
                throw new Error("Turnstile is not configured.");
            }

            if (!turnstileToken) {
                throw new Error("Please complete the verification.");
            }

            // Collect selected alert preferences
            const alertPrefs = formData.getAll("alertPrefs");

            const fullName = formData.get("fullName") || "";
            const [firstName, ...lastNameParts] = fullName.split(" ");
            const lastName = lastNameParts.join(" ") || "-";

            const messageBody = `
Product: TenderLinked (Subscription & Demo Request)
Company Name: ${formData.get("companyName")}
Industry Sector: ${formData.get("industrySector")}
Annual Tender Volume: ${formData.get("tenderVolume")}
Interested Subscription Plan: ${formData.get("planTier")}
Alert Channels Preferred: ${alertPrefs.join(", ") || "Email"}

Specific Procurement / Keyword Requirements:
${formData.get("notes") || "None specified"}
            `.trim();

            const data = {
                firstName: firstName || "Unknown",
                lastName: lastName,
                email: formData.get("workEmail"),
                mobile: phone,
                subject: "TenderLinked Subscription & Platform Demo Request",
                message: messageBody,
                turnstileToken,
            };

            const response = await fetch("/api/contact", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(data),
            });

            const result = await response.json();

            if (response.ok) {
                Swal.fire({
                    icon: "success",
                    title: "Subscription Request Received!",
                    text: "Our procurement intelligence team will contact you shortly with platform access and tailored subscription details.",
                    confirmButtonColor: "var(--tj-color-theme-primary)",
                    heightAuto: false,
                    scrollbarPadding: false,
                });
                e.target.reset();
                setPhone("");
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
        <section id="demo-form" className="tj-contact-form-section section-gap-bottom mt-5">
            <div className="container">
                <div className="row">
                    <div className="col-12">
                        <div className="contact-form-wrapper p-4 p-md-5 wow fadeInUp bg-white shadow-lg rounded-4" style={{ border: '1px solid rgba(0,0,0,0.06)' }} data-wow-delay=".1s">
                            <div className="text-center mb-5">
                                <span className="sub-title d-inline-block mb-2 text-primary text-uppercase fw-bold" style={{ fontSize: '13px', letterSpacing: '1px' }}>
                                    <i className="fa-regular fa-file-contract me-2"></i> Subscription &amp; Demo Access
                                </span>
                                <h3 className="section-title text-primary mb-3 text-3xl">Get Started with TenderLinked</h3>
                                <p className="text-muted" style={{ fontSize: '1.05rem', maxWidth: '820px', margin: '0 auto' }}>
                                    Unlock daily high-value tender intelligence, instant BOQ document extraction, and competitor bid analytics tailored to your industry.
                                </p>
                            </div>

                            <form onSubmit={handleSubmit} className="contact-form">
                                {/* 1. Contact Information */}
                                <div className="form-section mb-5">
                                    <h4 className="mb-4 d-flex align-items-center" style={{ fontWeight: '600' }}>
                                        <i className="fa-regular fa-id-card text-primary me-2"></i> Company &amp; Contact Details
                                    </h4>
                                    <div className="row">
                                        <div className="col-md-6 mb-4">
                                            <div className="form-input position-relative">
                                                <i className="fa-regular fa-user position-absolute text-primary" style={{ top: '50%', transform: 'translateY(-50%)', left: '20px', fontSize: '18px' }}></i>
                                                <input
                                                    type="text"
                                                    name="fullName"
                                                    placeholder="Full Name*"
                                                    className="form-control stylish-input"
                                                    style={{ height: '56px', borderRadius: '12px', border: '1px solid rgba(0,0,0,0.08)', backgroundColor: '#fff', padding: '0 20px 0 50px', fontSize: '16px', boxShadow: '0 4px 12px rgba(0,0,0,0.03)', transition: 'all 0.3s ease' }}
                                                    required
                                                />
                                            </div>
                                        </div>
                                        <div className="col-md-6 mb-4">
                                            <div className="form-input position-relative">
                                                <i className="fa-regular fa-building position-absolute text-primary" style={{ top: '50%', transform: 'translateY(-50%)', left: '20px', fontSize: '18px' }}></i>
                                                <input
                                                    type="text"
                                                    name="companyName"
                                                    placeholder="Company Name*"
                                                    className="form-control stylish-input"
                                                    style={{ height: '56px', borderRadius: '12px', border: '1px solid rgba(0,0,0,0.08)', backgroundColor: '#fff', padding: '0 20px 0 50px', fontSize: '16px', boxShadow: '0 4px 12px rgba(0,0,0,0.03)', transition: 'all 0.3s ease' }}
                                                    required
                                                />
                                            </div>
                                        </div>
                                        <div className="col-md-6 mb-4">
                                            <div className="form-input position-relative">
                                                <i className="fa-regular fa-envelope position-absolute text-primary" style={{ top: '50%', transform: 'translateY(-50%)', left: '20px', fontSize: '18px' }}></i>
                                                <input
                                                    type="email"
                                                    name="workEmail"
                                                    placeholder="Official Work Email*"
                                                    className="form-control stylish-input"
                                                    style={{ height: '56px', borderRadius: '12px', border: '1px solid rgba(0,0,0,0.08)', backgroundColor: '#fff', padding: '0 20px 0 50px', fontSize: '16px', boxShadow: '0 4px 12px rgba(0,0,0,0.03)', transition: 'all 0.3s ease' }}
                                                    required
                                                />
                                            </div>
                                        </div>
                                        <div className="col-md-6 mb-4">
                                            <div className="form-input position-relative">
                                                <PhoneInput
                                                    country={"in"}
                                                    enableSearch={true}
                                                    value={phone}
                                                    onChange={(phone) => setPhone(phone)}
                                                    inputProps={{
                                                        name: "phone",
                                                        required: true,
                                                        autoFocus: false,
                                                    }}
                                                    containerStyle={{
                                                        width: "100%",
                                                    }}
                                                    inputStyle={{
                                                        width: "100%",
                                                        height: "56px",
                                                        borderRadius: "12px",
                                                        border: "1px solid rgba(0,0,0,0.08)",
                                                        backgroundColor: "#fff",
                                                        fontSize: "16px",
                                                        paddingLeft: "48px",
                                                        boxShadow: "0 4px 12px rgba(0,0,0,0.03)",
                                                    }}
                                                    buttonStyle={{
                                                        borderRadius: "12px 0 0 12px",
                                                        border: "1px solid rgba(0,0,0,0.08)",
                                                        backgroundColor: "#f8f9fa",
                                                    }}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* 2. Bidding Scope & Industry Preferences */}
                                <div className="form-section mb-5">
                                    <h4 className="mb-4 d-flex align-items-center" style={{ fontWeight: '600' }}>
                                        <i className="fa-regular fa-briefcase text-primary me-2"></i> Industry &amp; Bidding Scope
                                    </h4>
                                    <div className="row">
                                        <div className="col-md-6 mb-4">
                                            <div className="form-input position-relative">
                                                <select
                                                    name="industrySector"
                                                    className="form-control stylish-input form-select"
                                                    style={{ height: '56px', borderRadius: '12px', border: '1px solid rgba(0,0,0,0.08)', backgroundColor: '#fff', padding: '0 20px', fontSize: '15px', boxShadow: '0 4px 12px rgba(0,0,0,0.03)' }}
                                                    required
                                                    defaultValue=""
                                                >
                                                    <option value="" disabled>Select Target Industry Sector*</option>
                                                    <option value="Infrastructure & EPC Construction">Infrastructure, Highways &amp; Civil Works</option>
                                                    <option value="IT, Software & Digital Transformation">IT Hardware, Software &amp; Telecom</option>
                                                    <option value="Healthcare, Pharma & Medical Devices">Healthcare, Medical Devices &amp; Pharma</option>
                                                    <option value="Power, Energy, Oil & Gas">Power, Solar, Oil &amp; Gas (PSUs)</option>
                                                    <option value="Defense, Aerospace & Heavy Engineering">Defense, Aviation &amp; Heavy Engineering</option>
                                                    <option value="Facility, Security & Facility Management">Facility Management &amp; Security Services</option>
                                                    <option value="General Corporate Procurement">Other Commercial / Industrial Procurement</option>
                                                </select>
                                            </div>
                                        </div>
                                        <div className="col-md-6 mb-4">
                                            <div className="form-input position-relative">
                                                <select
                                                    name="tenderVolume"
                                                    className="form-control stylish-input form-select"
                                                    style={{ height: '56px', borderRadius: '12px', border: '1px solid rgba(0,0,0,0.08)', backgroundColor: '#fff', padding: '0 20px', fontSize: '15px', boxShadow: '0 4px 12px rgba(0,0,0,0.03)' }}
                                                    required
                                                    defaultValue=""
                                                >
                                                    <option value="" disabled>Target Tender Value / Bidding Volume*</option>
                                                    <option value="Under $500K / Under ₹5 Cr">Under $500K / Under ₹5 Cr</option>
                                                    <option value="$500K - $5M / ₹5 Cr - ₹50 Cr">$500K - $5M / ₹5 Cr - ₹50 Cr</option>
                                                    <option value="$5M - $25M / ₹50 Cr - ₹200 Cr">$5M - $25M / ₹50 Cr - ₹200 Cr</option>
                                                    <option value="Mega Tenders > $25M / > ₹200 Cr">Mega Projects (&gt; $25M / &gt; ₹200 Cr)</option>
                                                </select>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* 3. Plan Tier & Preferred Alerts */}
                                <div className="form-section mb-5">
                                    <h4 className="mb-4 d-flex align-items-center" style={{ fontWeight: '600' }}>
                                        <i className="fa-regular fa-sliders text-primary me-2"></i> Subscription Plan &amp; Alerts
                                    </h4>
                                    <div className="row">
                                        <div className="col-md-6 mb-4">
                                            <div className="form-input position-relative">
                                                <select
                                                    name="planTier"
                                                    className="form-control stylish-input form-select"
                                                    style={{ height: '56px', borderRadius: '12px', border: '1px solid rgba(0,0,0,0.08)', backgroundColor: '#fff', padding: '0 20px', fontSize: '15px', boxShadow: '0 4px 12px rgba(0,0,0,0.03)' }}
                                                    required
                                                    defaultValue=""
                                                >
                                                    <option value="" disabled>Select Subscription Plan Interest*</option>
                                                    <option value="Professional (Regional State Coverage)">Professional Tier (Single State / Sector Coverage)</option>
                                                    <option value="Enterprise (National Pan-India / Global Coverage)">Enterprise Tier (Pan-India &amp; Global Tenders + BOQ Parser)</option>
                                                    <option value="Custom Enterprise Multi-Seat (With Bid Intelligence)">Custom Enterprise (Multi-User + Competitor Win Analytics)</option>
                                                </select>
                                            </div>
                                        </div>

                                        <div className="col-md-6 mb-4 d-flex align-items-center">
                                            <div className="d-flex flex-wrap gap-3">
                                                <span className="me-2 text-muted fw-semibold" style={{ fontSize: '14px' }}>Notification Channels:</span>
                                                <div className="form-check">
                                                    <input className="form-check-input" type="checkbox" name="alertPrefs" value="WhatsApp Alerts" id="prefWA" defaultChecked />
                                                    <label className="form-check-label" htmlFor="prefWA" style={{ fontSize: '14px' }}>WhatsApp</label>
                                                </div>
                                                <div className="form-check">
                                                    <input className="form-check-input" type="checkbox" name="alertPrefs" value="Email Digest" id="prefEmail" defaultChecked />
                                                    <label className="form-check-label" htmlFor="prefEmail" style={{ fontSize: '14px' }}>Email Digest</label>
                                                </div>
                                                <div className="form-check">
                                                    <input className="form-check-input" type="checkbox" name="alertPrefs" value="SMS Instant" id="prefSMS" />
                                                    <label className="form-check-label" htmlFor="prefSMS" style={{ fontSize: '14px' }}>SMS Alerts</label>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="col-12 mb-4">
                                            <div className="form-input position-relative">
                                                <textarea
                                                    name="notes"
                                                    rows="3"
                                                    placeholder="Specify particular tender keywords, authorities, or procurement goals (optional)..."
                                                    className="form-control stylish-input"
                                                    style={{ borderRadius: '12px', border: '1px solid rgba(0,0,0,0.08)', backgroundColor: '#fff', padding: '15px 20px', fontSize: '15px', boxShadow: '0 4px 12px rgba(0,0,0,0.03)' }}
                                                ></textarea>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Security Verification */}
                                <div className="mb-4">
                                    <TurnstileWidget siteKey={turnstileSiteKey} />
                                </div>

                                {/* Submit Button */}
                                <div className="text-center">
                                    <ButtonPrimary
                                        text={isSubmitting ? "Submitting Request..." : "Request Platform Access & Quote"}
                                        type="submit"
                                        disabled={isSubmitting}
                                    />
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default TenderlinkedSubscriptionForm;
