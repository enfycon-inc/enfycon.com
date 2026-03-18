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
                <div className="row">
                    <div className="col-lg-5">
                        <div className="gcc-contact-left wow fadeInUp" data-wow-delay=".3s">
                            <div className="sec-heading">
                                <span className="sub-title text-white">
                                    <i className="tji-box"></i>Contact Us
                                </span>
                                <h2 className="sec-title title-anim">Let's discuss how we can help you set up or scale your GCC.</h2>
                            </div>
                            <div className="global-map gcc-contact-map">
                                <div className="global-map-img">
                                    <img src="/images/bg/map.svg" alt="Global map" />
                                    <div className="location-indicator loc-2">
                                        <div className="location-tooltip">
                                            <span>Regional office:</span>
                                            <p>N4/345, Block N4, IRC Village, Bhubaneswar, Odisha 751015, India.</p>
                                            <Link href="tel:+916743513070">P: +91 674 351 3070</Link>
                                            <Link href="mailto:gcc@enfycon.com">M: gcc@enfycon.com</Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="gcc-address-header mt-5 mb-4">
                                <h4 className="text-white">Our Address</h4>
                            </div>
                            <ul className="gcc-contact-points">
                                <li>
                                    <i className="point-icon tji-phone"></i>
                                    <span>Phone: <Link href="tel:+916743513070">+91 674 351 3070</Link></span>
                                </li>
                                <li>
                                    <i className="point-icon tji-envelop"></i>
                                    <span>Email: <Link href="mailto:gcc@enfycon.com">gcc@enfycon.com</Link></span>
                                </li>
                                <li>
                                    <i className="point-icon tji-location-3"></i>
                                    <span>Bhubaneswar Office: N4/345, Block N4, IRC Village, Bhubaneswar, Odisha 751015, India.</span>
                                </li>
                            </ul>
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
