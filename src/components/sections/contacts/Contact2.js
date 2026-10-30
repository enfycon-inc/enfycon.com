"use client";
import { useState } from "react";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import ButtonPrimary from "@/components/shared/buttons/ButtonPrimary";
import EmailAutocomplete from "@/components/shared/form/EmailAutocomplete";
import TurnstileWidget from "@/components/shared/form/TurnstileWidget";

import Link from "next/link";
import Swal from "sweetalert2";

const Contact2 = ({ isH1 = false }) => {
	const [phone, setPhone] = useState("");
	const [formattedPhone, setFormattedPhone] = useState("");
	const [email, setEmail] = useState("");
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

			if (!phone) {
				throw new Error("Please enter your phone number.");
			}

			const data = {
				firstName: formData.get("cfName2"),
				lastName: "",
				email: email,
				mobile: formattedPhone || phone || "N/A",
				subject: `Inquiry: ${formData.get("cfRequirement2") || "Transformation"}`,
				message: `Company: ${formData.get("cfCompany2")}\nCountry: ${formData.get("cfCountry2")}\nPhone: ${formattedPhone || phone || "N/A"}\nRequirement: ${formData.get("cfRequirement2")}\n\nNotes:\n${formData.get("cfMessage2") || ""}`,
				company: formData.get("cfCompany2"),
				requirement: formData.get("cfRequirement2"),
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
					title: "Message Sent!",
					text: result.message,
					confirmButtonColor: "var(--tj-color-theme-primary)",
					heightAuto: false,
					scrollbarPadding: false,
				});
				e.target.reset();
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
		<section id="contact-section" className="tj-contact-section contact-blue" style={{ padding: "60px 0 70px" }}>
			<div className="container">
				<div className="row">
					<div className="col-lg-6">
						<div className="global-map wow fadeInUp" data-wow-delay=".3s">
							<div className="global-map-img">
								<img src="/images/bg/map.svg" alt="Image" />
								<div className="location-indicator loc-1">
									<div className="location-tooltip">
										<span>Head office:</span>
										<p>3921 Long Prairie Road, Building 5, Flower Mound, TX 75028, USA.</p>
										<Link href="tel:+12012017078">P: +1 (201) 201-7078</Link>
										<Link href="mailto:office@enfycon.com">
											M: office@enfycon.com
										</Link>
									</div>
									<span className="hq-text">HQ</span>
								</div>
								<div className="location-indicator loc-2">
									<div className="location-tooltip">
										<span>Regional office:</span>
										<p>N4/345, Block N4, IRC Village, Bhubaneswar, Odisha 751015, India.</p>
										<Link href="tel:+916743513070">P: +91 674 351 3070</Link>
										<Link href="mailto:odc@enfycon.com">
											M: odc@enfycon.com
										</Link>
									</div>
									<span className="odc-text">ODC</span>
								</div>
								<div className="location-indicator loc-3">
									<div className="location-tooltip">
										<span>Regional office:</span>
										<p>6500 Emerald Parkway, Suite 100 Dublin, Ohio 43016, USA.</p>
										<Link href="tel:+12168883007">P: +1 (216) 888-3007</Link>
										<Link href="mailto:ohio@enfycon.com">
											M: ohio@enfycon.com
										</Link>
									</div>
								</div>
								<div className="location-indicator loc-4">
									<div className="location-tooltip">
										<span>Regional office:</span>
										<p>112 Capitol Trail, Suite A33, Newark DE 19711, USA.</p>
										<Link href="tel:+13022731130">P: +1 (302) 273-1130</Link>
										<Link href="mailto:delaware@enfycon.com">
											M: delaware@enfycon.com
										</Link>
									</div>
								</div>
								<div className="location-indicator loc-5">
									<div className="location-tooltip">
										<span>Regional office:</span>
										<p>Unit No. 308 & 309, Jains Sadguru Image's Capital Park, Madhapur, Hyderabad 500084, India.</p>
										<Link href="tel:+916372770193">P: +91 6372770193</Link>
										<Link href="mailto:hyderabad@enfycon.com">
											M: hyderabad@enfycon.com
										</Link>
									</div>
								</div>
								<div className="location-indicator loc-6">
									<div className="location-tooltip">
										<span>Regional office:</span>
										<p>Dubai / Abu Dhabi, United Arab Emirates.</p>
										<Link href="tel:+12012017078">P: +1 (201) 201-7078</Link>
										<Link href="mailto:uae@enfycon.com">
											M: uae@enfycon.com
										</Link>
									</div>
									<span className="uae-text">UAE</span>
								</div>
								<div className="location-indicator loc-7">
									<div className="location-tooltip">
										<span>Regional office:</span>
										<p>Hill No 2, Plot C2, IT PARK Rushikonda, Visakhapatnam, AP 530048, India.</p>
										<Link href="tel:+916372770193">P: +91 6372770193</Link>
										<Link href="mailto:vizag@enfycon.com">
											M: vizag@enfycon.com
										</Link>
									</div>
								</div>
								<div className="location-indicator loc-8">
									<div className="location-tooltip">
										<span>Regional office:</span>
										<p>Tower D, IBC Knowledge Park, Bannerghatta Main Road, Bengaluru 560029, India.</p>
										<Link href="tel:+916372770193">P: +91 6372770193</Link>
										<Link href="mailto:bengaluru@enfycon.com">
											M: bengaluru@enfycon.com
										</Link>
									</div>
								</div>
							</div>
						</div>
					</div>
					<div className="col-lg-6">
						<div
							className="contact-form style-2 wow fadeInUp"
							data-wow-delay=".4s"
						>
							<div className="sec-heading">
								<span className="sub-title text-white">
									<i className="tji-box"></i>Contact Us
								</span>
								{isH1 ? (
									<h1 className="sec-title">
										Let's Build What's <span>Next.</span>
									</h1>
								) : (
									<h2 className="sec-title">
										Let's Build What's <span>Next.</span>
									</h2>
								)}
								<div className="my-3">
									<div className="row g-2 mb-3">
										<div className="col-sm-6">
											<div className="d-flex align-items-center text-white-50" style={{ fontSize: "13.5px" }}>
												<i className="fa-solid fa-check text-primary me-2" style={{ fontSize: "12px", minWidth: "14px" }}></i>
												<span>Have a transformation challenge?</span>
											</div>
										</div>
										<div className="col-sm-6">
											<div className="d-flex align-items-center text-white-50" style={{ fontSize: "13.5px" }}>
												<i className="fa-solid fa-check text-primary me-2" style={{ fontSize: "12px", minWidth: "14px" }}></i>
												<span>Need specialized talent?</span>
											</div>
										</div>
										<div className="col-sm-6">
											<div className="d-flex align-items-center text-white-50" style={{ fontSize: "13.5px" }}>
												<i className="fa-solid fa-check text-primary me-2" style={{ fontSize: "12px", minWidth: "14px" }}></i>
												<span>Scaling a production line?</span>
											</div>
										</div>
										<div className="col-sm-6">
											<div className="d-flex align-items-center text-white-50" style={{ fontSize: "13.5px" }}>
												<i className="fa-solid fa-check text-primary me-2" style={{ fontSize: "12px", minWidth: "14px" }}></i>
												<span>Building a technology team?</span>
											</div>
										</div>
									</div>
									<p className="text-white fw-bold mb-0" style={{ fontSize: "15.5px", letterSpacing: "0.2px" }}>
										Tell us what you're building.
									</p>
								</div>
							</div>
							<form id="contact-form-2" onSubmit={handleSubmit}>
								<div className="row wow fadeInUp" data-wow-delay=".5s">
									<div className="col-sm-6">
										<div className="form-input">
											<input
												type="text"
												name="cfName2"
												placeholder="Your Name *"
												required
											/>
										</div>
									</div>
									<div className="col-sm-6">
										<div className="form-input">
											<EmailAutocomplete
												name="cfEmail2"
												placeholder="Business Email *"
												required={true}
												value={email}
												onChange={(e) => setEmail(e.target.value)}
											/>
										</div>
									</div>
									<div className="col-sm-6">
										<div className="form-input contact2-phone">
											<PhoneInput
												country={"us"}
												preferredCountries={["us", "in", "gb", "ae"]}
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
													placeholder: "Phone Number *"
												}}
												containerClass="phone-container"
												inputClass="phone-input-field"
												buttonClass="phone-dropdown-button"
											/>
										</div>
									</div>
									<div className="col-sm-6">
										<div className="form-input">
											<input
												type="text"
												name="cfCompany2"
												placeholder="Company *"
												required
											/>
										</div>
									</div>
									<div className="col-sm-6">
										<div className="form-input">
											<input
												type="text"
												name="cfCountry2"
												placeholder="Country *"
												required
											/>
										</div>
									</div>
									<div className="col-sm-6">
										<div className="form-input mb-3">
											<select
												name="cfRequirement2"
												defaultValue=""
												className="form-select bg-dark text-white border-secondary"
												style={{ height: "55px", borderRadius: "8px", padding: "0 18px", fontSize: "15px" }}
												required
											>
												<option value="" disabled>What do you need? *</option>
												<option value="AI & Agentic Solutions">AI & Agentic Solutions</option>
												<option value="Digital Engineering">Digital Engineering</option>
												<option value="Data & Analytics">Data & Analytics</option>
												<option value="Cybersecurity">Cybersecurity</option>
												<option value="Digital Marketing">Digital Marketing</option>
												<option value="Global Tech Augmentation">Global Tech Augmentation</option>
												<option value="Global Non-Tech Augmentation">Global Non-Tech Augmentation</option>
												<option value="Healthcare Workforce">Healthcare Workforce</option>
												<option value="Manufacturing Workforce">Manufacturing Workforce</option>
												<option value="Logistics & Supply Chain">Logistics & Supply Chain</option>
												<option value="Industrial Workforce">Industrial Workforce</option>
												<option value="UAE Workforce">UAE Workforce</option>
												<option value="GCC Solutions">GCC Solutions</option>
												<option value="Other">Other</option>
											</select>
										</div>
									</div>
									<div className="col-sm-12">
										<div className="form-input message-input">
											<textarea
												name="cfMessage2"
												id="message"
												placeholder="Tell us what you're building"
											></textarea>
										</div>
									</div>
									{turnstileSiteKey ? (
										<div className="col-sm-12">
											<TurnstileWidget siteKey={turnstileSiteKey} theme="dark" />
										</div>
									) : null}
									<div className="submit-btn">
										<ButtonPrimary
											text={isSubmitting ? "Sending..." : "Start the Conversation →"}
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
		</section>
	);
};

export default Contact2;
