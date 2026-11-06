"use client";
import { memo, useState, useEffect } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ButtonPrimary from "@/components/shared/buttons/ButtonPrimary";
import useIsSticky from "@/hooks/useIsSticky";
import ContactMenu from "./ContactMenu";
import Logo from "./Logo";
import MobileMenu from "./MobileMenu";
import Navbar from "./Navbar";

const Search = dynamic(() => import("@/components/Search/Search"), { ssr: false });

const Header = ({ isStickyHeader = false }) => {
	const pathname = usePathname();
	const [isSearchOpen, setIsSearchOpen] = useState(false);
	const [isContactOpen, setIsContactOpen] = useState(false);
	const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
	const isSticky = useIsSticky(isStickyHeader);

	// Automatically close mobile menu and popups when navigating to a new route
	useEffect(() => {
		setIsMobileMenuOpen(false);
		setIsContactOpen(false);
		setIsSearchOpen(false);
	}, [pathname]);

	const handleContactTogglerClick = () => {
		setIsContactOpen(true);
	};

	const handleMobileTogglerClick = () => {
		setIsMobileMenuOpen(true);
	};

	return (
		<>
			{/* Offcanvas Contact Menu */}
			<ContactMenu
				isContactOpen={isContactOpen}
				setIsContactOpen={setIsContactOpen}
			/>

			{/* Offcanvas Mobile Menu */}
			<MobileMenu
				isMobileMenuOpen={isMobileMenuOpen}
				setIsMobileMenuOpen={setIsMobileMenuOpen}
			/>

			{/* Search Popup Overlay */}
			<div
				className={`search-popup-overlay ${isSearchOpen ? "search-popup-overlay-open" : ""
					}`}
				onClick={() => setIsSearchOpen(false)}
			></div>

			<header
				className={`header-area header-2 section-gap-x ${isStickyHeader
					? `header-duplicate header-sticky ${isSticky ? "sticky" : ""}`
					: "header-absolute"
					}`}
			>
				<div className="container-fluid">
					<div className="row">
						<div className="col-12">
							<div className="header-wrapper">
								{/* Site Logo */}
								<Logo headerType={2} isStickyHeader={isStickyHeader} />

								{/* Navigation */}
								<Navbar />

								{/* Header Right Info */}
								<div className="header-right-item d-none d-lg-inline-flex">
									{/* Search */}
									<div className="header-search">
										<button
											className={`search ${isSearchOpen ? "search-hide" : ""}`}
											onClick={() => setIsSearchOpen(true)}
										>
											<i className="tji-search"></i>
										</button>
										<button
											type="button"
											className={`search_close_btn ${isSearchOpen ? "close-show" : ""
												}`}
											onClick={() => setIsSearchOpen(false)}
										>
											<svg
												width="18"
												height="18"
												viewBox="0 0 18 18"
												fill="none"
												xmlns="http://www.w3.org/2000/svg"
											>
												<path
													d="M17 1L1 17"
													stroke="currentColor"
													strokeWidth="1.5"
													strokeLinecap="round"
													strokeLinejoin="round"
												/>
												<path
													d="M1 1L17 17"
													stroke="currentColor"
													strokeWidth="1.5"
													strokeLinecap="round"
													strokeLinejoin="round"
												/>
											</svg>
										</button>
									</div>

									{/* CTA Button */}
									<div className="header-button">
										<ButtonPrimary text={"Contact Us"} url={"/contact-us"} />
									</div>


									{/* Offcanvas Menu Toggle */}
									<div
										role="button"
										tabIndex={0}
										aria-label="Toggle contact sidebar menu"
										aria-expanded={isContactOpen}
										className="menu_bar menu_offcanvas d-none d-lg-inline-flex"
										onClick={handleContactTogglerClick}
										onKeyDown={(e) => {
											if (e.key === "Enter" || e.key === " ") {
												e.preventDefault();
												handleContactTogglerClick();
											}
										}}
									>
										<span></span>
										<span></span>
										<span></span>
									</div>
								</div>

								{/* Mobile Menu Bar */}
								<div
									role="button"
									tabIndex={0}
									aria-label="Open mobile navigation menu"
									aria-expanded={isMobileMenuOpen}
									className="menu_bar mobile_menu_bar d-lg-none"
									onClick={handleMobileTogglerClick}
									onKeyDown={(e) => {
										if (e.key === "Enter" || e.key === " ") {
											e.preventDefault();
											handleMobileTogglerClick();
										}
									}}
								>
									<span></span>
									<span></span>
									<span></span>
								</div>
							</div>
						</div>
					</div>
				</div>

				{/* Search Popup */}
				<div className={`search_popup ${isSearchOpen ? "search-opened" : ""}`}>
					<div className="container">
						<div className="row justify-content-center">
							<div className="col-12 col-lg-10">
								<div className="tj_search_wrapper">
									<div className="search_form">
										<Search active={isSearchOpen} />
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</header>
		</>
	);
};

export default memo(Header);
