import sliceText from "@/libs/sliceText";
import Link from "next/link";
import React from "react";
const HeroInner = ({ title, text, breadcrums = [], image, children, hideBreadcrumbs = false }) => {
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
							
							{!hideBreadcrumbs && (
								<div className="tj-page-link">
									<span>
										<i className="tji-home"></i>
									</span>
									<span>
										<Link href="/">Home</Link>
									</span>
									{text && (
										<>
											<span>
												<i className="tji-arrow-right"></i>
											</span>
											<span>
												<span>{sliceText(text, 28, true)}</span>
											</span>
										</>
									)}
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
