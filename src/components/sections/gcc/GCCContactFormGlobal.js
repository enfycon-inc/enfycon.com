"use client";

import { useState } from "react";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import ButtonPrimary from "@/components/shared/buttons/ButtonPrimary";
import EmailAutocomplete from "@/components/shared/form/EmailAutocomplete";
import TurnstileWidget from "@/components/shared/form/TurnstileWidget";
import Swal from "sweetalert2";

const GCCContactFormGlobal = ({ source = "GCC Modal", onClose }) => {
    const [phone, setPhone] = useState("");
    const [formattedPhone, setFormattedPhone] = useState("");
    const [email, setEmail] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

    // ... (handleSubmit stays the same but maybe add success handling)
    const handleSubmit = async (event) => {
        event.preventDefault();
        setIsSubmitting(true);
        try {
            const form = event.currentTarget;
            const formData = new FormData(form);
            const turnstileToken = formData.get("cf-turnstile-response");
            if (!turnstileSiteKey) throw new Error("Turnstile is not configured.");
            if (!turnstileToken) throw new Error("Please complete the verification.");

            const data = {
                firstName: formData.get("cfName2"),
                lastName: "",
                email,
                mobile: formattedPhone || phone,
                subject: `GCC Inquiry - ${formData.get("cfRequirement2")}`,
                company: formData.get("cfCompany2"),
                requirement: formData.get("cfRequirement2"),
                message: `Source: ${source}`,
                turnstileToken,
            };

            const response = await fetch("/api/gcc-contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
            });

            const result = await response.json();
            if (result.success) {
                Swal.fire({
                    icon: "success",
                    title: "Message Sent!",
                    text: "Our GCC consultants will reach out within 24 hours.",
                    confirmButtonColor: "#4361ee",
                });
                form.reset();
                setPhone("");
                setFormattedPhone("");
                setEmail("");
                if (onClose) onClose();
            } else {
                throw new Error(result.error || "Something went wrong");
            }
        } catch (error) {
            Swal.fire({
                icon: "error",
                title: "Oops...",
                text: error.message,
                confirmButtonColor: "#4361ee",
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="gcc-form-refined">
            <style dangerouslySetInnerHTML={{
                __html: `
                .gcc-form-refined .sec-title {
                    font-size: 28px;
                    margin-bottom: 20px;
                    color: #fff;
                    font-weight: 700;
                }
                .gcc-form-refined .sec-title span {
                    color: #4361ee;
                }
                .gcc-form-refined .form-input {
                    margin-bottom: 25px;
                    position: relative;
                }
                .gcc-form-refined input:not(.phone-input-field), 
                .gcc-form-refined .email-autocomplete-input {
                    background: transparent !important;
                    border: none !important;
                    border-bottom: 1px solid rgba(255, 255, 255, 0.2) !important;
                    border-radius: 0 !important;
                    padding: 10px 0 !important;
                    color: #fff !important;
                    width: 100%;
                    font-size: 16px;
                    transition: all 0.3s ease;
                }
                .gcc-form-refined input:focus {
                    border-bottom-color: #4361ee !important;
                    outline: none;
                }
                .gcc-form-refined ::placeholder {
                    color: rgba(255, 255, 255, 0.4);
                }
                
                /* Phone Input Refinement */
                .gcc-form-refined .phone-container { border: none !important; }
                .gcc-form-refined .phone-input-field {
                    background: transparent !important;
                    border: none !important;
                    border-bottom: 1px solid rgba(255, 255, 255, 0.2) !important;
                    border-radius: 0 !important;
                    width: 100% !important;
                    color: #fff !important;
                    padding-left: 45px !important;
                    height: 44px !important;
                }
                .gcc-form-refined .phone-dropdown-button {
                    background: transparent !important;
                    border: none !important;
                    border-bottom: 1px solid rgba(255, 255, 255, 0.2) !important;
                    border-radius: 0 !important;
                }
                .gcc-form-refined .phone-dropdown-button .selected-flag {
                    background: transparent !important;
                }

                /* Select Refinement */
                .gcc-form-refined .gcc-select-wrapper {
                    position: relative;
                    display: flex;
                    align-items: center;
                }
                .gcc-form-refined .custom-select {
                    appearance: none;
                    background: transparent;
                    border: none;
                    border-bottom: 1px solid rgba(255, 255, 255, 0.2);
                    border-radius: 0;
                    color: #fff;
                    width: 100%;
                    padding: 10px 0;
                    font-size: 16px;
                    cursor: pointer;
                }
                .gcc-form-refined .gcc-select-icon {
                    position: absolute;
                    right: 0;
                    pointer-events: none;
                    color: #fff;
                    font-size: 12px;
                }
                
                /* Button Refinement */
                .gcc-form-refined .gcc-submit-btn {
                    background: #4361ee;
                    border: none;
                    border-radius: 50px;
                    padding: 12px 25px;
                    color: #fff;
                    font-weight: 600;
                    display: flex;
                    align-items: center;
                    gap: 15px;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    margin-top: 10px;
                }
                .gcc-form-refined .gcc-submit-btn:hover {
                    background: #3a56d4;
                    transform: translateY(-2px);
                }
                .gcc-form-refined .btn-icon-circle {
                    background: #111;
                    width: 32px;
                    height: 32px;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
                /* Phone Dropdown Refinement - Aggressive Overrides */
                .gcc-form-refined .phone-dropdown-custom {
                    background-color: #1a1a1a !important;
                    color: #e0d5d5f0 !important;
                    border: 1px solid rgba(255, 255, 255, 0.1) !important;
                    border-radius: 8px !important;
                    width: 300px !important;
                    box-shadow: 0 10px 30px rgba(0,0,0,0.8) !important;
                    z-index: 10001 !important;
                    padding: 0 !important;
                }
                .gcc-form-refined .phone-dropdown-custom .search {
                    background-color: #1a1a1a !important;
                    padding: 8px 12px !important;
                    position: sticky !important;
                    top: 0 !important;
                    z-index: 20 !important;
                    border-bottom: 1px solid rgba(255, 255, 255, 0.1) !important;
                }
                .gcc-form-refined .phone-dropdown-custom .search-emoji {
                    display: none !important;
                }
                .gcc-form-refined .phone-dropdown-custom .search-box {
                    background: #262626 url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='%23999' viewBox='0 0 16 16'%3E%3Cpath d='M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001c.03.04.062.078.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1.007 1.007 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0z'/%3E%3C/svg%3E") no-repeat 12px center !important;
                    border: 1px solid rgba(255, 255, 255, 0.15) !important;
                    color: #ffffff !important;
                    border-radius: 4px !important;
                    width: 100% !important;
                    padding: 8px 10px 8px 38px !important;
                    margin: 0 !important;
                    font-size: 14px !important;
                    outline: none !important;
                }
                .gcc-form-refined .phone-dropdown-custom .country-list {
                    background-color: #1a1a1a !important;
                    max-height: 220px !important;
                    margin: 0 !important;
                    padding: 0 !important;
                    overflow-y: auto !important;
                }
                /* Target every possible state to avoid white backgrounds */
                .gcc-form-refined .phone-dropdown-custom .country-list .country {
                    background-color: #1a1a1a !important;
                    color: #ffffff !important;
                    padding: 10px 15px !important;
                    display: flex !important;
                    align-items: center !important;
                }
                .gcc-form-refined .phone-dropdown-custom .country-list .country:hover,
                .gcc-form-refined .phone-dropdown-custom .country-list .country.highlight,
                .gcc-form-refined .phone-dropdown-custom .country-list .country.active,
                .gcc-form-refined .phone-dropdown-custom .country-list .country:active {
                    background-color: #2d2d2d !important; /* LIGHT DARK HIGHLIGHT MATCHING THEME */
                    color: #ffffff !important;
                    border-radius: 4px !important;
                }
                .gcc-form-refined .phone-dropdown-custom .country-list .country:hover *,
                .gcc-form-refined .phone-dropdown-custom .country-list .country.highlight *,
                .gcc-form-refined .phone-dropdown-custom .country-list .country.active *,
                .gcc-form-refined .phone-dropdown-custom .country-list .country:active * {
                    color: #ffffff !important;
                    background-color: transparent !important;
                }
                .gcc-form-refined .phone-dropdown-custom .country-list .country .dial-code {
                    color: rgba(255,255,255,0.5) !important;
                    margin-left: auto !important;
                }
                .gcc-form-refined .turnstile-container {
                    margin-top: 15px;
                    margin-bottom: 5px;
                    min-height: 65px;
                    display: flex;
                    align-items: center;
                }
            ` }} />

            <div className="sec-heading">
                <h2 className="sec-title">
                    Start Your <span>GCC Journey.</span>
                </h2>
            </div>

            <form onSubmit={handleSubmit}>
                <div className="row gy-3 gx-4">
                    <div className="col-md-6">
                        <div className="form-input">
                            <input type="text" name="cfName2" placeholder="Name *" required />
                        </div>
                    </div>

                    <div className="col-md-6">
                        <div className="form-input">
                            <input type="text" name="cfCompany2" placeholder="Company Name *" required />
                        </div>
                    </div>

                    <div className="col-md-6">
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

                    <div className="col-md-6">
                        <div className="form-input">
                            <PhoneInput
                                country={"in"}
                                preferredCountries={['in', 'us', 'gb', 'ae']}
                                value={phone}
                                onChange={(rawPhone, country, event, formattedValue) => {
                                    setPhone(rawPhone);
                                    setFormattedPhone(formattedValue);
                                }}
                                enableSearch={true}
                                searchPlaceholder="Search country..."
                                dropdownClass="phone-dropdown-custom"
                                inputProps={{
                                    name: "cfPhone2",
                                    required: true,
                                }}
                                containerClass="phone-container"
                                inputClass="phone-input-field"
                                buttonClass="phone-dropdown-button"
                            />
                        </div>
                    </div>

                    <div className="col-md-6">
                        <div className="form-input gcc-select-wrapper">
                            <select name="cfRequirement2" className="custom-select" defaultValue="GCC Setup" required>
                                <option value="GCC Setup">Requirement: GCC Setup</option>
                                <option value="Staffing">Requirement: Staffing</option>
                                <option value="Non-IT">Requirement: Non-IT</option>
                            </select>
                            <i className="fa-solid fa-chevron-down gcc-select-icon"></i>
                        </div>
                    </div>

                    <div className="col-12">
                        <div style={{ 
                            display: 'flex', 
                            flexDirection: 'column',
                            alignItems: 'flex-start', 
                            gap: '15px', 
                            marginTop: '20px',
                            borderTop: '1px solid rgba(255,255,255,0.05)',
                            paddingTop: '20px'
                        }}>
                            {turnstileSiteKey && (
                                <div className="turnstile-container" style={{ margin: '0 0 10px 0', minHeight: '65px' }}>
                                    <TurnstileWidget siteKey={turnstileSiteKey} theme="dark" size="normal" />
                                </div>
                            )}
                            <button type="submit" className="gcc-submit-btn" disabled={isSubmitting} style={{ marginTop: '0', marginBottom: '0' }}>
                                {isSubmitting ? "Sending..." : "Send Message"}
                                <div className="btn-icon-circle">
                                    <i className="fa-solid fa-arrow-right"></i>
                                </div>
                            </button>
                            <p style={{ 
                                margin: '10px 0 0 0', 
                                fontSize: '13px', 
                                color: 'rgba(255,255,255,0.6)',
                                fontStyle: 'italic'
                            }}>
                                This site is protected by Cloudflare Turnstile.
                            </p>
                        </div>
                    </div>
                </div>
            </form>
        </div>
    );
};

export default GCCContactFormGlobal;
