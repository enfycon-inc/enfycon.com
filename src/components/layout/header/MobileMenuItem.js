"use client";

import Link from "next/link";
import { useState } from "react";

const MobileMenuItem = ({ children, text, url, submenuClass }) => {
	const [isOpen, setIsOpen] = useState(false);
	const handleClick = () => {
		setIsOpen(prevIsOpen => !prevIsOpen);
	};

	return (
		<li className={`has-dropdown ${isOpen ? "dropdown-opened" : ""}`}>
			<Link href={url ? url : "#"}>{text}</Link>
			<ul
				className={`sub-menu ${submenuClass ? submenuClass : ""}`}
				style={{ display: !isOpen ? "none" : "" }}
			>
				{children}
			</ul>
			<Link
				className={`mean-expand ${isOpen ? "mean-clicked" : ""}`}
				href="#"
				style={{ 
					fontSize: "18px", 
					display: "flex",
					alignItems: "center",
					justifyContent: "center"
				}}
				onClick={(e) => {
					e.preventDefault();
					handleClick();
				}}
			>
				<i className="fa-regular fa-chevron-down"></i>
			</Link>
		</li>
	);
};

export default MobileMenuItem;
