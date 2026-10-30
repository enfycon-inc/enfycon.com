"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

const locations = [
    {
        id: 1,
        title: "Texas(HQ), USA",
        region: "usa",
        regionName: "USA (North America)",
        address: "3921 Long Prairie Road, Building 5, Flower Mound, TX 75208",
        phone: "+1 201.201.7878",
        email: "texas@enfycon.com",
        image: "/images/locations/texas.png",
    },
    {
        id: 2,
        title: "Ohio, USA",
        region: "usa",
        regionName: "USA (North America)",
        address: "6500 Emerald Parkway, Suite 100 Dublin, Ohio 43016",
        phone: "+1 216.888.3007",
        email: "ohio@enfycon.com",
        image: "/images/locations/ohio.png",
    },
    {
        id: 3,
        title: "Delaware, USA",
        region: "usa",
        regionName: "USA (North America)",
        address: "112 Capitol Trail, Suite A33, Newark DE 19711",
        phone: "+1 302.273.1130",
        email: "delaware@enfycon.com",
        image: "/images/locations/delaware.png",
    },
    {
        id: 7,
        title: "Dubai, UAE",
        region: "uae",
        regionName: "UAE (Middle East)",
        address: "Dubai / Abu Dhabi, United Arab Emirates",
        phone: "+1 201.201.7078",
        email: "uae@enfycon.com",
        image: "/images/locations/dubai.jpg",
    },
    {
        id: 8,
        title: "Bengaluru, India",
        region: "india",
        regionName: "India",
        address: "Tower D, IBC Knowledge Park, Bannerghatta Main Road, Bengaluru, Karnataka 560029",
        phone: "+91 6372770193",
        email: "bengaluru@enfycon.com",
        image: "/images/locations/bengaluru-office.jpg",
    },
    {
        id: 5,
        title: "Visakhapatnam, India",
        region: "india",
        regionName: "India",
        address: "Hill No 2, Plot C2, IT PARK Rushikonda, Visakhapatnam, Andhra Pradesh 530048",
        phone: "+91 6372770193",
        email: "vizag@enfycon.com",
        image: "/images/locations/visakhapatnam.jpg",
    },
    {
        id: 4,
        title: "Bhubaneswar, India",
        region: "india",
        regionName: "India",
        address: "N4/345, Block N4, IRC Village, Bhubaneswar, Odisha 751015",
        phone: "+91 6372770193",
        email: "odc@enfycon.com",
        image: "/images/locations/bhubaneswar.jpg",
    },
    {
        id: 6,
        title: "Hyderabad, India",
        region: "india",
        regionName: "India",
        address: "Unit No. 308 & 309, Jains Sadguru Image's Capital Park, Image Gardens Road, Madhapur, Hyderabad, Telangana 500084",
        phone: "+91 6372770193",
        email: "hyderabad@enfycon.com",
        image: "/images/locations/hyderabad.jpg",
    },
];

const LocationSection = ({ id }) => {
    const [activeRegion, setActiveRegion] = useState("all");

    useEffect(() => {
        const handleHash = () => {
            const hash = typeof window !== "undefined" ? window.location.hash : "";
            if (!hash) return;

            if (hash.includes("usa")) {
                setActiveRegion("usa");
            } else if (hash.includes("india")) {
                setActiveRegion("india");
            } else if (hash.includes("uae")) {
                setActiveRegion("uae");
            } else if (hash.includes("locations")) {
                setActiveRegion("all");
            }

            if (hash.startsWith("#locations")) {
                const target = document.getElementById(id || "locations");
                if (target) {
                    const scrollHandler = () => {
                        const smoother = window.ScrollSmoother ? window.ScrollSmoother.get() : null;
                        if (smoother) {
                            smoother.scrollTo(target, true, "top 80");
                        } else {
                            target.scrollIntoView({ behavior: "smooth", block: "start" });
                        }
                    };
                    setTimeout(scrollHandler, 150);
                    setTimeout(scrollHandler, 500);
                }
            }
        };

        handleHash();
        window.addEventListener("hashchange", handleHash);
        return () => window.removeEventListener("hashchange", handleHash);
    }, [id]);

    const filteredLocations = activeRegion === "all"
        ? locations
        : locations.filter(loc => loc.region === activeRegion);

    return (
        <section id={id} className="tj-location-section section-gap">
            <div className="container">
                {/* Header */}
                <div className="row mb-4">
                    <div className="col-12 text-center">
                        <span className="sub-title mb-2 d-inline-block">
                            <i className="tji-location-3"></i> Our Global Footprint
                        </span>
                        <h2 className="sec-title">Global Offices</h2>
                    </div>
                </div>

                {/* Filter Tabs */}
                <div className="row mb-5">
                    <div className="col-12 d-flex justify-content-center">
                        <div className="location-filter-tabs d-inline-flex gap-2 p-1 rounded-pill" style={{ background: "#f0f4fc", border: "1px solid #e0e8f9" }}>
                            <button
                                className={`btn px-4 py-2 rounded-pill font-weight-bold transition-all ${activeRegion === "all" ? "btn-primary text-white shadow-sm" : "btn-link text-dark text-decoration-none"}`}
                                onClick={() => setActiveRegion("all")}
                                style={{ fontSize: "0.95rem" }}
                            >
                                All Locations
                            </button>
                            <button
                                className={`btn px-4 py-2 rounded-pill font-weight-bold transition-all ${activeRegion === "usa" ? "btn-primary text-white shadow-sm" : "btn-link text-dark text-decoration-none"}`}
                                onClick={() => setActiveRegion("usa")}
                                style={{ fontSize: "0.95rem" }}
                            >
                                USA
                            </button>
                            <button
                                className={`btn px-4 py-2 rounded-pill font-weight-bold transition-all ${activeRegion === "india" ? "btn-primary text-white shadow-sm" : "btn-link text-dark text-decoration-none"}`}
                                onClick={() => setActiveRegion("india")}
                                style={{ fontSize: "0.95rem" }}
                            >
                                India
                            </button>
                            <button
                                className={`btn px-4 py-2 rounded-pill font-weight-bold transition-all ${activeRegion === "uae" ? "btn-primary text-white shadow-sm" : "btn-link text-dark text-decoration-none"}`}
                                onClick={() => setActiveRegion("uae")}
                                style={{ fontSize: "0.95rem" }}
                            >
                                UAE
                            </button>
                        </div>
                    </div>
                </div>

                {/* Location Cards Grid (4 on row 1, 4 on row 2) */}
                <div className="row row-gap-4 justify-content-center">
                    {filteredLocations.map((loc, index) => {
                        const colClass = filteredLocations.length === 1
                            ? "col-xl-5 col-lg-6 col-md-8"
                            : (filteredLocations.length === 3
                                ? "col-xl-4 col-lg-4 col-md-6"
                                : "col-xl-3 col-lg-3 col-md-6");

                        return (
                            <div key={loc.id} className={colClass}>
                                <div className="location-card h-100 wow fadeInUp" data-wow-delay={`${0.1 * (index + 1)}s`}>
                                <div className="location-image">
                                    <Image
                                        src={loc.image}
                                        alt={loc.title}
                                        width={500}
                                        height={300}
                                        className="img-fluid w-100 h-100"
                                        style={{ objectFit: "cover" }}
                                    />
                                </div>
                                <div className="location-content p-4 d-flex flex-column justify-content-between">
                                    <div>
                                        <h3 className="location-title mb-3">{loc.title}</h3>
                                        <div className="location-info">
                                            <p className="address">
                                                <i className="tji-location-3"></i>
                                                <span>{loc.address}</span>
                                            </p>
                                            {loc.phone && (
                                                <p className="contact-link">
                                                    <i className="tji-phone"></i>
                                                    <Link href={`tel:${loc.phone.replace(/\s+/g, '')}`}>{loc.phone}</Link>
                                                </p>
                                            )}
                                            <p className="contact-link">
                                                <i className="tji-envelop"></i>
                                                <Link href={`mailto:${loc.email}`}>{loc.email}</Link>
                                            </p>
                                        </div>
                                    </div>
                                </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default LocationSection;
