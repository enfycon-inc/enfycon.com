import ButtonPrimary from "@/components/shared/buttons/ButtonPrimary";
import getNavItems from "@/libs/getNavItems";
import Image from "next/image";
import Link from "next/link";
import MobileMenuItem from "./MobileMenuItem";

const MobileNavbar = () => {
	const navItems = getNavItems();
	const getNavByName = (name) => navItems.find((item) => item?.name === name);
	const homeNav = getNavByName("Home");
	const pagesNav = getNavByName("About us");
	const serviceNav = getNavByName("Services");
	const industriesNav = getNavByName("Industries");
	const productsNav = getNavByName("Products");
	const gccNav = getNavByName("GCC Solutions");
	const companyNav = getNavByName("Company");
	const careerNav = getNavByName("Career");
	const blogsNav = getNavByName("Blogs");
	return (
		<div className="hamburger_menu">
			<div className="mobile_menu mean-container">
				<div className="mean-bar">
					<Link
						href="#nav"
						className="meanmenu-reveal"
						style={{ right: 0, left: "auto" }}
					>
						<span>
							<span>
								<span></span>
							</span>
						</span>
					</Link>
					<nav className="mean-nav">
						<ul>
							<li>
								<Link href="/">
									{homeNav?.name}
								</Link>
							</li>
							<li>
								<Link href={pagesNav?.path ? pagesNav?.path : "#"}>
									{pagesNav?.name}
								</Link>
							</li>
							<MobileMenuItem
								text={serviceNav?.name}
								url={serviceNav?.path ? serviceNav?.path : "#"}
								submenuClass={"mega-menu-service"}
							>
								{serviceNav?.submenu?.length
									? serviceNav?.submenu?.map((item, idx) => (
											<li key={idx}>
												<Link
													className="mega-menu-service-single"
													href={item?.path ? item?.path : "/"}
												>
													<span className="mega-menu-service-title">
														{item?.name ? item?.name : "Business process optimization"}
													</span>{" "}
												</Link>
											</li>
										))
									: ""}
							</MobileMenuItem>
							<MobileMenuItem
								text={industriesNav?.name}
								url={industriesNav?.path ? industriesNav?.path : "#"}
								submenuClass={"mega-menu-service"}
							>
								{industriesNav?.submenu?.length
									? industriesNav?.submenu?.map((item, idx) => (
											<li key={idx}>
												<Link
													className="mega-menu-service-single"
													href={item?.path ? item?.path : "/"}
												>
													<span className="mega-menu-service-title">
														{item?.name ? item?.name : "Industry"}
													</span>{" "}
												</Link>
											</li>
										))
									: ""}
							</MobileMenuItem>
							<MobileMenuItem
								text={productsNav?.name}
								url={productsNav?.path ? productsNav?.path : "#"}
								submenuClass={"mega-menu-service"}
							>
								{productsNav?.submenu?.length
									? productsNav?.submenu?.map((item, idx) => (
											<li key={idx}>
												<Link
													className="mega-menu-service-single"
													href={item?.path ? item?.path : "/"}
												>
													<span className="mega-menu-service-title">
														{item?.name}
													</span>{" "}
												</Link>
											</li>
										))
									: ""}
							</MobileMenuItem>
							<MobileMenuItem
								text={gccNav?.name}
								url={gccNav?.path ? gccNav?.path : "#"}
								submenuClass={"mega-menu-service"}
							>
								{gccNav?.submenu?.length
									? gccNav?.submenu?.map((section) => 
										section?.items?.map((item, idx) => (
											<li key={idx}>
												<Link
													className="mega-menu-service-single"
													href={item?.path ? item?.path : "/"}
												>
													<span className="mega-menu-service-title">
														{item?.name}
													</span>{" "}
												</Link>
											</li>
										))
									)
									: ""}
							</MobileMenuItem>
							<MobileMenuItem
								text={companyNav?.name}
								url={companyNav?.path ? companyNav?.path : "#"}
								submenuClass={"mega-menu-service"}
							>
								{companyNav?.submenu?.length
									? companyNav?.submenu?.map((item, idx) => (
											<li key={idx}>
												<Link
													className="mega-menu-service-single"
													href={item?.path ? item?.path : "/"}
												>
													<span className="mega-menu-service-title">
														{item?.name}
													</span>{" "}
												</Link>
											</li>
										))
									: ""}
							</MobileMenuItem>
							<li>
								<Link href={blogsNav?.path ? blogsNav?.path : "/blogs"}>
									{blogsNav?.name ? blogsNav?.name : "Blogs"}
								</Link>
							</li>
							<MobileMenuItem
								text={
									<>{careerNav?.name ? careerNav?.name : "Career"} <span style={{ 
										backgroundColor: '#ef4444', 
										color: '#fff', 
										fontSize: '10px', 
										fontWeight: '700', 
										padding: '4px 8px', 
										borderRadius: '999px',
										lineHeight: '1',
										letterSpacing: '0.02em',
										boxShadow: '0 2px 4px rgba(239, 68, 68, 0.3)',
										marginLeft: '6px',
										verticalAlign: 'text-top',
										position: 'relative',
										top: '-6px',
										whiteSpace: 'nowrap'
									}}>Ongoing Hiring</span></>
								}
								url={careerNav?.path ? careerNav?.path : "/career"}
								submenuClass={"mega-menu-service"}
							>
								{careerNav?.submenu?.length
									? careerNav?.submenu?.map((section) => 
										section?.items?.map((item, idx) => (
											<li key={idx}>
												<Link
													className="mega-menu-service-single"
													href={item?.path ? item?.path : "/"}
												>
													<span className="mega-menu-service-title">
														{item?.name}
													</span>{" "}
												</Link>
											</li>
										))
									)
									: ""}
							</MobileMenuItem>

						</ul>
					</nav>
				</div>
			</div>
		</div>
	);
};

export default MobileNavbar;
