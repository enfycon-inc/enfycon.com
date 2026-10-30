"use client";
import sliceText from "@/libs/sliceText";
import Link from "next/link";
import React from "react";

const HeroInner = ({ title, text, breadcrums = [], image, children, hideBreadcrumbs = false, ctaText, ctaLink }) => {
	const handleScroll = (e) => {
		if (ctaLink && ctaLink.startsWith("#")) {
			e.preventDefault();
			const element = document.getElementById(ctaLink.replace("#", ""));
			if (element) {
				const headerOffset = 120; // Ensure header doesn't cover the top
				const elementPosition = element.getBoundingClientRect().top;
				const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
	  
				window.scrollTo({
					 top: offsetPosition,
					 behavior: "smooth"
				});
			}
		}
	};
	
	return (
		<section
			className="tj-page-header"
			style={{
				backgroundImage: `url('${image ? image : "/images/bg/service-banner.jpg"}')`,
			}}
		>
			<div className="container">
				<div className="row">
					<div className="col-lg-12">
						<div className="tj-page-header-content text-center">
							{title && <h1 className={`tj-page-title`}>{title}</h1>}
							
							{text && (
								<p className="tj-page-desc mt-3" style={{ 
									color: 'rgba(255,255,255,0.8)', 
									fontSize: '20px', 
									maxWidth: '800px', 
									margin: '15px auto 0' 
								}}>
									{text}
								</p>
							)}

							{!hideBreadcrumbs && (
								<div className="tj-page-link">
									<span>
										<i className="tji-home"></i>
									</span>
									<span>
										<Link href="/">Home</Link>
									</span>
									{breadcrums && breadcrums.length > 0 ? (
										breadcrums.map((crumb, idx) => (
											<React.Fragment key={idx}>
												<span>
													<i className="tji-arrow-right"></i>
												</span>
												<span>
													{crumb.path ? <Link href={crumb.path}>{crumb.name}</Link> : <span>{crumb.name}</span>}
												</span>
											</React.Fragment>
										))
									) : title && (
										<>
											<span>
												<i className="tji-arrow-right"></i>
											</span>
											<span>
												<span>{title}</span>
											</span>
										</>
									)}
								</div>
							)}
							
							{ctaText && ctaLink && (
								<div className="mt-5" style={{ display: 'flex', justifyContent: 'center' }}>
									<button type="button" onClick={handleScroll} className="tj-primary-btn" style={{ border: 'none', cursor: 'pointer', background: 'transparent' }}>
										<span className="btn-text">
											<span>{ctaText}</span>
										</span>
										<span className="btn-icon">
											<i className="fa-regular fa-arrow-down"></i>
										</span>
									</button>
								</div>
							)}
							
							{/* Allow for custom content/headers below the standard breadcrumbs */}
							{children && (
								<div className="tj-hero-custom-content mt-4">
									{children}
								</div>
							)}
						</div>
					</div>
				</div>
			</div>
			<div
				className="page-header-overlay"
				style={{ backgroundImage: `url('/images/shape/pheader-overlay.webp')` }}
			></div>
		</section>
	);
};

export default HeroInner;

