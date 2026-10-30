"use client";
import { useState } from "react";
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
        capabilities: "Technology Workforce | Professional Workforce | Industrial Workforce | Healthcare Workforce",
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

const LocationSectionV2 = ({ id }) => {
    const [activeRegion, setActiveRegion] = useState("all");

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

                {/* Filter Tabs (Nisum Style) */}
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

                {/* Location Cards Grid: 4 cards in Row 1, 3 centered cards in Row 2 */}
                <div className="row row-gap-4 justify-content-center">
                    {filteredLocations.map((loc, index) => (
                        <div key={loc.id} className="col-xl-3 col-lg-3 col-md-6 col-sm-6">
                            <div className="location-card h-100 wow fadeInUp" data-wow-delay={`${0.1 * (index + 1)}s`}>
                                <div className="location-image" style={{ height: "190px", overflow: "hidden" }}>
                                    <Image
                                        src={loc.image}
                                        alt={loc.title}
                                        width={500}
                                        height={300}
                                        className="img-fluid w-100 h-100"
                                        style={{ objectFit: "cover" }}
                                    />
                                </div>
                                <div className="location-content p-3 p-xl-4 d-flex flex-column justify-content-between">
                                    <div>
                                        <h3 className="location-title mb-3" style={{ fontSize: "1.15rem", fontWeight: "700" }}>{loc.title}</h3>
                                        <div className="location-info">
                                            <p className="address mb-3 text-muted" style={{ fontSize: "0.88rem", lineHeight: "1.5" }}>
                                                <i className="tji-location-3 me-2 text-primary"></i> {loc.address}
                                            </p>
                                            {loc.phone && (
                                                <p className="contact-link mb-2" style={{ fontSize: "0.88rem" }}>
                                                    <i className="tji-phone me-2 text-primary"></i>
                                                    <Link href={`tel:${loc.phone.replace(/\s+/g, '')}`} className="text-dark text-decoration-none font-weight-semibold">{loc.phone}</Link>
                                                </p>
                                            )}
                                            <p className="contact-link mb-0" style={{ fontSize: "0.88rem" }}>
                                                <i className="tji-envelop me-2 text-primary"></i>
                                                <Link href={`mailto:${loc.email}`} className="text-dark text-decoration-none font-weight-semibold">{loc.email}</Link>
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default LocationSectionV2;
