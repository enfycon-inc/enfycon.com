import Link from 'next/link';
import React from 'react';
import { ScrollSmoother } from '@/libs/gsap.config';
import Swal from 'sweetalert2';

const FullScreenHero = ({ title, text, breadcrums = [], image, id, ctaText, ctaLink, cta2Text, cta2Link, cta2Icon, isGated, trustPoints = [] }) => {
	const isAnchorCta = ctaLink?.startsWith('#');

	const handleCtaClick = (event) => {
		if (isAnchorCta) {
			event.preventDefault();
			const targetId = ctaLink.substring(1);
			const targetElement = document.getElementById(targetId);
			const smoother = ScrollSmoother.get();

			if (smoother && targetElement) {
				smoother.scrollTo(targetElement, true, 'top 100');
			} else if (targetElement) {
				targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
			}
		}
	};

	const handleGatedDownload = async (e) => {
		if (!isGated) return;
		e.preventDefault();

		const { value: formValues } = await Swal.fire({
			title: 'Download GCC Brochure',
			html:
				'<input id=\"swal-input1\" class=\"swal2-input\" placeholder=\"Full Name\">' +
				'<input id=\"swal-input2\" type=\"email\" class=\"swal2-input\" placeholder=\"Company Email\">' +
				'<input id=\"swal-input3\" type=\"tel\" class=\"swal2-input\" placeholder=\"Phone Number\">',
			focusConfirm: false,
			showCancelButton: true,
			confirmButtonText: 'Download Now',
			confirmButtonColor: '#2b5aed',
			preConfirm: () => {
				const name = document.getElementById('swal-input1').value;
				const email = document.getElementById('swal-input2').value;
				const phone = document.getElementById('swal-input3').value;
				if (!name || !email || !phone) {
					Swal.showValidationMessage('Please fill all fields');
					return false;
				}
				return { name, email, phone };
			},
		});

		if (formValues) {
			try {
				// Send lead to API
				await fetch('/api/gcc-contact', {
					method: 'POST',
					headers: { 'Content-Type': 'application/json' },
					body: JSON.stringify({
						firstName: formValues.name,
						email: formValues.email,
						mobile: formValues.phone,
						subject: 'Brochure Download',
						message: 'User downloaded the GCC brochure from Hero section.',
					}),
				});

				// Trigger download
				const link = document.createElement('a');
				link.href = cta2Link;
				link.download = 'enfycon-gcc-brochure.pdf';
				document.body.appendChild(link);
				link.click();
				document.body.removeChild(link);

				Swal.fire({
					icon: 'success',
					title: 'Thank you!',
					text: 'Your download should start automatically.',
					timer: 2000,
					showConfirmButton: false,
				});
			} catch (error) {
				console.error('Lead capture failed:', error);
				// Still allow download if API fails
				window.open(cta2Link, '_blank');
			}
		}
	};

	return (
		<section id={id} className=\"tj-industry-hero\">
			<div className=\"container\">
				<div className=\"row align-items-center\">
					<div className=\"col-lg-7\">
						<div className=\"tj-industry-hero-content\">
							{breadcrums.length > 0 && (
								<div className=\"tj-industry-hero-breadcrumb\">
									<ul>
										<li>
											<Link href=\"/\">
												<i className=\"fa-light fa-house\"></i> Home
											</Link>
										</li>
										{breadcrums.map((crumb) => (
											<li key={crumb.path}>
												<Link href={crumb.path}>{crumb.name}</Link>
											</li>
										))}
										<li>Overview</li>
									</ul>
								</div>
							)}
							<div className=\"tj-industry-hero-title\">
								<h1>{title}</h1>
								{text && <p>{text}</p>}
							</div>
							<div className=\"tj-industry-hero-button\" style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
								{ctaText && ctaLink ? (
									isAnchorCta ? (
										<button type=\"button\" className=\"tj-primary-btn\" onClick={handleCtaClick}>
											<span className=\"btn-text\">
												<span>{ctaText}</span>
											</span>
											<span className=\"btn-icon\">
												<i className=\"tji-arrow-right-long\"></i>
											</span>
										</button>
									) : (
										<Link href={ctaLink} className=\"tj-primary-btn\">
											<span className=\"btn-text\">
												<span>{ctaText}</span>
											</span>
											<span className=\"btn-icon\">
												<i className=\"tji-arrow-right-long\"></i>
											</span>
										</Link>
									)
								) : null}

								{cta2Text && cta2Link ? (
									<button
										onClick={isGated ? handleGatedDownload : undefined}
										className=\"tj-secondary-btn\"
										style={{ background: 'transparent', border: '1px solid #fff' }}
									>
										<span className=\"btn-text\">
											<span>{cta2Text}</span>
										</span>
										<span className=\"btn-icon\">
											<i className={cta2Icon || 'fa-regular fa-arrow-right'}></i>
										</span>
									</button>
								) : null}
							</div>
						</div>
					</div>
				</div>
			</div>
			{trustPoints?.length ? (
				<div className=\"tj-industry-hero-trust-strip\">
					<div className=\"container\">
						<div className=\"row g-3\">
							{trustPoints.map((point) => (
								<div className=\"col-lg-4 col-md-6\" key={point}>
									<div className=\"trust-item\">{point}</div>
								</div>
							))}
						</div>
					</div>
				</div>
			) : null}
		</section>
	);
};

export default FullScreenHero;
