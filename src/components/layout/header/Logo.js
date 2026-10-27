"use client";

import Image from "next/image";
import Link from "next/link";
const Logo = ({ headerType, isStickyHeader }) => {
	return (
		<div className="site_logo">
			<Link className="logo" href="/">
				<Image
					src={
						(headerType === 2 ||
							headerType === 5 ||
							headerType === 7 ||
							headerType === 9) &&
							!isStickyHeader

							? "/images/logos/logo-large.webp"
							: "/images/logos/logo-2.webp"
					}
					alt=""
					width={180}
					height={52}
					className="header-logo-img"
					style={{ width: "auto" }}
					priority={true}
				/>
			</Link>
		</div>
	);
};

export default Logo;
