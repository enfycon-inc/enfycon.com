"use client";
import { useState } from "react";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import ButtonPrimary from "@/components/shared/buttons/ButtonPrimary";
import TurnstileWidget from "@/components/shared/form/TurnstileWidget";
import Swal from "sweetalert2";

const IvaakDemoForm = () => {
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

            // Collect checkboxes
            const interests = formData.getAll("interests");

            const fullName = formData.get("fullName") || "";
            const [firstName, ...lastNameParts] = fullName.split(" ");
            const lastName = lastNameParts.join(" ") || "-";

            const messageBody = `
Company Name: ${formData.get("companyName")}
Key Interest Areas: ${interests.join(", ")}
Estimated Monthly Call Volume: ${formData.get("callVolume")}
Preferred Demo Mode: ${formData.get("demoMode")}

Additional Voice Automation Requirements / Notes:
${formData.get("notes")}
            `.trim();

            const data = {
                firstName: firstName || "Unknown",
                lastName: lastName,
                email: formData.get("workEmail"),
                mobile: phone,
                subject: "Request an iVaak.ai Demo",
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

            if (result.success) {
                Swal.fire({
                    icon: "success",
                    title: "Request Submitted!",
                    text: "We will get back to you shortly to schedule your personalized iVaak.ai voice agent demo.",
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
                <div className="row justify-content-center">
                    <div className="col-lg-10">
                        <div className="contact-form-wrapper p-4 p-md-5 wow fadeInUp bg-white shadow-lg rounded-4" style={{ border: '1px solid rgba(0,0,0,0.05)' }} data-wow-delay=".1s">
                            <div className="text-center mb-5">
                                <h3 className="section-title text-primary mb-3 text-3xl">Request an iVaak.ai Demo</h3>
                                <p className="text-muted" style={{ fontSize: '1.1rem', maxWidth: '800px', margin: '0 auto' }}>
                                    Experience iVaak's AI Voice Agents in action. See how we can automate call operations, handle peak traffic, and sync with your CRMs seamlessly.
                                </p>
                            </div>

                            <form onSubmit={handleSubmit} className="contact-form">
                                {/* Contact Information */}
                                <div className="form-section mb-5">
                                    <h4 className="mb-4 d-flex align-items-center" style={{ fontWeight: '600' }}>
                                        <i className="fa-regular fa-id-card text-primary me-2"></i> Contact Information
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
                                                    placeholder="Work Email*"
                                                    className="form-control stylish-input"
                                                    style={{ height: '56px', borderRadius: '12px', border: '1px solid rgba(0,0,0,0.08)', backgroundColor: '#fff', padding: '0 20px 0 50px', fontSize: '16px', boxShadow: '0 4px 12px rgba(0,0,0,0.03)', transition: 'all 0.3s ease' }}
                                                    required
                                                />
                                            </div>
                                        </div>
                                        <div className="col-md-6 mb-4">
                                            <div className="form-input custom-phone-input" style={{ borderRadius: '12px', border: '1px solid rgba(0,0,0,0.08)', backgroundColor: '#fff', boxShadow: '0 4px 12px rgba(0,0,0,0.03)' }}>
                                                <PhoneInput
                                                    country={"us"}
                                                    value={phone}
                                                    onChange={(phone) => setPhone(phone)}
                                                    enableSearch={true}
                                                    searchPlaceholder="Search country..."
                                                    searchNotFound="No country found"
                                                    inputProps={{
                                                        name: 'phone',
                                                        required: true,
                                                        autoFocus: false
                                                    }}
                                                    containerClass="phone-container"
                                                    inputClass="phone-input-field"
                                                    buttonClass="phone-dropdown-button"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <hr className="my-5 text-muted opacity-25" />

                                {/* Requirements Section */}
                                <div className="row mb-5">
                                    {/* Key Interest Areas */}
                                    <div className="col-md-6 mb-4 mb-md-0">
                                        <h5 className="mb-4 d-flex align-items-center" style={{ fontWeight: '600' }}>
                                            <i className="fa-regular fa-clipboard-list-check text-primary me-2"></i> Voice Automation Interests
                                        </h5>
                                        <div className="d-flex flex-column gap-2">
                                            {[
                                                "Inbound support / FAQ handling",
                                                "Outbound notification & reminder campaigns",
                                                "CRM / Operations system integrations",
                                                "Multilingual mid-call language switching",
                                                "Urgent case routing / human escalation"
                                            ].map((interest, idx) => (
                                                <div key={idx} className="w-100">
                                                    <input type="checkbox" className="btn-check" name="interests" value={interest} id={`interest${idx}`} autoComplete="off" />
                                                    <label className="btn btn-outline-primary w-100 text-start rounded-3 py-2 px-3 d-flex align-items-center" htmlFor={`interest${idx}`}>
                                                        <i className="fa-regular fa-check-circle me-2 check-icon"></i> {interest}
                                                    </label>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Estimated Monthly Call Volume */}
                                    <div className="col-md-6">
                                        <h5 className="mb-4 d-flex align-items-center" style={{ fontWeight: '600' }}>
                                            <i className="fa-regular fa-phone-volume text-primary me-2"></i> Monthly Call Volume
                                        </h5>
                                        <div className="row g-2">
                                            {["Under 5,000", "5,000 – 25,000", "25,000 – 100,000", "100,000+"].map((volume, idx) => (
                                                <div className="col-6" key={idx}>
                                                    <input type="radio" className="btn-check" name="callVolume" value={volume} id={`volume${idx}`} required autoComplete="off" />
                                                    <label className="btn btn-outline-primary w-100 rounded-3 py-2" htmlFor={`volume${idx}`}>
                                                        {volume}
                                                    </label>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <hr className="my-5 text-muted opacity-25" />

                                {/* Demo Mode & Notes */}
                                <div className="row mb-5">
                                    <div className="col-md-12 mb-4">
                                        <h5 className="mb-4 d-flex align-items-center" style={{ fontWeight: '600' }}>
                                            <i className="fa-regular fa-video text-primary me-2"></i> Preferred Demo Mode
                                        </h5>
                                        <div className="d-flex flex-column flex-md-row gap-3">
                                            {[
                                                { name: "Zoom", iconClass: "fa-solid fa-video" },
                                                { name: "Google Meet", iconClass: "fa-brands fa-google" },
                                                { name: "Microsoft Teams", iconClass: "fa-brands fa-microsoft" }
                                            ].map((mode, idx) => (
                                                <div key={idx} className="flex-grow-1">
                                                    <input type="radio" className="btn-check" name="demoMode" value={mode.name} id={`mode${idx}`} required autoComplete="off" />
                                                    <label className="btn btn-outline-primary w-100 rounded-3 py-3 d-flex flex-column align-items-center justify-content-center" htmlFor={`mode${idx}`}>
                                                        <i className={`${mode.iconClass} mb-2 fs-4`}></i>
                                                        <span style={{ fontWeight: '500' }}>{mode.name}</span>
                                                    </label>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="col-md-12">
                                        <div className="form-input position-relative">
                                            <i className="fa-regular fa-comment-dots position-absolute text-primary" style={{ top: '22px', left: '20px', fontSize: '18px' }}></i>
                                            <textarea
                                                name="notes"
                                                placeholder="Tell us more about your telephony requirements, platforms to integrate (e.g. Twilio, RingCentral), or custom script needs..."
                                                className="form-control stylish-input"
                                                style={{ borderRadius: '12px', border: '1px solid rgba(0,0,0,0.08)', backgroundColor: '#fff', padding: '20px 20px 20px 50px', fontSize: '16px', boxShadow: '0 4px 12px rgba(0,0,0,0.03)', transition: 'all 0.3s ease' }}
                                                rows="4"
                                            ></textarea>
                                        </div>
                                    </div>
                                </div>

                                {/* Submit Section */}
                                <div className="row">
                                    {turnstileSiteKey ? (
                                        <div className="col-12 text-center mb-4">
                                            <TurnstileWidget siteKey={turnstileSiteKey} theme="light" />
                                        </div>
                                    ) : null}
                                    <div className="col-12 text-center">
                                        <ButtonPrimary
                                            type={"submit"}
                                            text={isSubmitting ? "Submitting Request..." : "Request Call-Agent Demo"}
                                            disabled={isSubmitting}
                                            className="py-3 px-5 fs-5 rounded-pill shadow-sm"
                                        />
                                    </div>
                                    <div className="col-12 text-center mt-3">
                                        <p className="text-muted small">
                                            <i className="fa-solid fa-shield-check text-success me-1"></i> Your information is secure and will only be used to contact you regarding your iVaak AI voice inquiry.
                                        </p>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default IvaakDemoForm;
