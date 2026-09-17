"use client";
import React, { useState, useEffect, useTransition, useMemo } from "react";
import Image from "next/image";
import Header from "@/components/layout/header/Header";
import Footer2 from "@/components/layout/footer/Footer2";
import BackToTop from "@/components/shared/others/BackToTop";
import HeaderSpace from "@/components/shared/others/HeaderSpace";
import ClientWrapper from "@/components/shared/wrappers/ClientWrapper";
import SchemaMarkup from "@/components/shared/SchemaMarkup";
import { CAREER_PAGE_SCHEMA, getUnifiedSchema } from "@/data/schema";
import JobDetailView from "@/components/sections/careers/JobDetailView";
import CeipalApplyModal from "@/components/sections/careers/CeipalApplyModal";

const SORT_OPTIONS = [
  { value: "recent", label: "Most Recent (Newest First)" },
  { value: "a-z", label: "Title: A to Z" },
  { value: "z-a", label: "Title: Z to A" },
  { value: "oldest", label: "Oldest First" },
  { value: "code-desc", label: "Job Code (High to Low)" },
  { value: "contract", label: "Contract Roles First" },
  { value: "fulltime", label: "Full-Time Roles First" },
];

const APPLICATION_STEPS = [
  {
    step: "01",
    icon: "📝",
    title: "Application Submission",
    desc: "Submit your resume directly to our talent acquisition portal for instant review.",
    color: "#3b82f6",
    bg: "rgba(59,130,246,0.12)",
  },
  {
    step: "02",
    icon: "🔍",
    title: "AI Skill Matching",
    desc: "Our automated talent pipeline maps your background to live client openings.",
    color: "#06b6d4",
    bg: "rgba(6,182,212,0.1)",
  },
  {
    step: "03",
    icon: "📞",
    title: "Talent Specialist Call",
    desc: "Quick 20-min discussion on your career trajectory, compensation, and role fit.",
    color: "#8b5cf6",
    bg: "rgba(139,92,246,0.1)",
  },
  {
    step: "04",
    icon: "💻",
    title: "Technical & Client Round",
    desc: "Hands-on evaluation with engineering leaders or direct US enterprise clients.",
    color: "#ec4899",
    bg: "rgba(236,72,153,0.09)",
  },
  {
    step: "05",
    icon: "🎉",
    title: "Formal Offer & Start",
    desc: "Congratulations! Seamless onboarding, remote setup, and project kickoff.",
    color: "#10b981",
    bg: "rgba(16,185,129,0.1)",
  },
];

const PERKS = [
  {
    icon: "🌐",
    title: "Global Enterprise Clients",
    desc: "Work on mission-critical solutions for Fortune 500 firms across the US, UK, and APAC.",
  },
  {
    icon: "⚡",
    title: "Active Candidate Tracking",
    desc: "Real-time candidate transparency with automated status updates at every stage.",
  },
  {
    icon: "📈",
    title: "Merit-Driven Growth",
    desc: "Clear progression frameworks, certification sponsorships, and performance incentives.",
  },
  {
    icon: "🤝",
    title: "Inclusive & Flexible Culture",
    desc: "Remote-first workflows, global team collaboration, and comprehensive health benefits.",
  },
];

import fallbackData from "@/data/fallbackCeipalJobs.json";

const sanitizeLocations = (locList) => {
  if (!Array.isArray(locList)) return ["All Locations"];
  return locList.filter(
    (loc) => typeof loc === "string" && !loc.toLowerCase().includes("remote job")
  );
};

export default function CareerPage() {
  const initialJobs = Array.isArray(fallbackData?.jobs) ? fallbackData.jobs : [];
  const initialLocations = sanitizeLocations(fallbackData?.locations);

  const [allJobs, setAllJobs] = useState(initialJobs);
  const [locations, setLocations] = useState(initialLocations);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedLocation, setSelectedLocation] = useState("All Locations");
  const [selectedSort, setSelectedSort] = useState("recent");
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(initialJobs.length === 0);
  const [loadError, setLoadError] = useState(false);

  // Modal & Application States
  const [selectedJob, setSelectedJob] = useState(null);
  const [showApplyModal, setShowApplyModal] = useState(false);

  const loadAllJobs = async (retries = 2) => {
    if (allJobs.length === 0) {
      setIsLoading(true);
    }
    setLoadError(false);
    try {
      const res = await fetch("/api/career/jobs?all=true");
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      if (data.success && Array.isArray(data.jobs) && data.jobs.length > 0) {
        setAllJobs(data.jobs);
        if (Array.isArray(data.locations) && data.locations.length > 0) {
          setLocations(sanitizeLocations(data.locations));
        }
      }
    } catch (err) {
      console.warn("[Career] Failed to fetch openings:", err.message);
      if (retries > 0) {
        setTimeout(() => loadAllJobs(retries - 1), 1000);
        return;
      }
      if (allJobs.length === 0) {
        setLoadError(true);
      }
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadAllJobs(2);
  }, []);

  // Filter & Sort All Jobs Instantly (0ms latency, safe null handling)
  const filteredJobs = useMemo(() => {
    if (!Array.isArray(allJobs)) return [];
    let result = [...allJobs];

    // 1. Location filter
    if (selectedLocation && selectedLocation !== "All Locations") {
      if (selectedLocation === "Remote") {
        result = result.filter(
          (j) => j?.isRemote || (j?.location || "").toLowerCase().includes("remote")
        );
      } else {
        const locLower = selectedLocation.toLowerCase();
        result = result.filter((j) => (j?.location || "").toLowerCase().includes(locLower));
      }
    }

    // 2. Search query filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (j) =>
          (j?.title || "").toLowerCase().includes(q) ||
          (j?.jobCode || "").toLowerCase().includes(q) ||
          (j?.summary || "").toLowerCase().includes(q) ||
          (j?.location || "").toLowerCase().includes(q) ||
          (Array.isArray(j?.skills) && j.skills.some((s) => String(s).toLowerCase().includes(q)))
      );
    }

    // 3. Sorting
    if (selectedSort === "recent") {
      result.sort((a, b) => {
        const timeA = Number(a?.dateTimestamp) || 0;
        const timeB = Number(b?.dateTimestamp) || 0;
        if (timeB !== timeA) return timeB - timeA;
        const codeA = parseInt(String(a?.jobCode || "").replace(/\D/g, "") || "0", 10);
        const codeB = parseInt(String(b?.jobCode || "").replace(/\D/g, "") || "0", 10);
        return codeB - codeA;
      });
    } else if (selectedSort === "oldest") {
      result.sort((a, b) => {
        const timeA = Number(a?.dateTimestamp) || 0;
        const timeB = Number(b?.dateTimestamp) || 0;
        if (timeA !== timeB) return timeA - timeB;
        const codeA = parseInt(String(a?.jobCode || "").replace(/\D/g, "") || "0", 10);
        const codeB = parseInt(String(b?.jobCode || "").replace(/\D/g, "") || "0", 10);
        return codeA - codeB;
      });
    } else if (selectedSort === "a-z") {
      result.sort((a, b) => String(a?.title || "").localeCompare(String(b?.title || "")));
    } else if (selectedSort === "z-a") {
      result.sort((a, b) => String(b?.title || "").localeCompare(String(a?.title || "")));
    } else if (selectedSort === "code-desc") {
      result.sort((a, b) => {
        const codeA = parseInt(String(a?.jobCode || "").replace(/\D/g, "") || "0", 10);
        const codeB = parseInt(String(b?.jobCode || "").replace(/\D/g, "") || "0", 10);
        return codeB - codeA;
      });
    } else if (selectedSort === "code-asc") {
      result.sort((a, b) => {
        const codeA = parseInt(String(a?.jobCode || "").replace(/\D/g, "") || "0", 10);
        const codeB = parseInt(String(b?.jobCode || "").replace(/\D/g, "") || "0", 10);
        return codeA - codeB;
      });
    } else if (selectedSort === "contract") {
      result.sort((a, b) => {
        const aC = (a?.jobType || "").toLowerCase().includes("contract") ? 1 : 0;
        const bC = (b?.jobType || "").toLowerCase().includes("contract") ? 1 : 0;
        return bC - aC;
      });
    } else if (selectedSort === "fulltime") {
      result.sort((a, b) => {
        const aF = (a?.jobType || "").toLowerCase().includes("full") ? 1 : 0;
        const bF = (b?.jobType || "").toLowerCase().includes("full") ? 1 : 0;
        return bF - aF;
      });
    }

    return result;
  }, [allJobs, selectedLocation, searchQuery, selectedSort]);

  const PAGE_SIZE = 15;
  const totalMatched = filteredJobs.length;
  const totalPages = Math.max(1, Math.ceil(totalMatched / PAGE_SIZE));
  const jobs = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return filteredJobs.slice(start, start + PAGE_SIZE);
  }, [filteredJobs, currentPage]);

  // Handle incoming hash anchor to smoothly scroll and highlight the exact job card
  useEffect(() => {
    if (typeof window === "undefined" || !filteredJobs.length) return;
    const hash = window.location.hash;
    if (hash && (hash.startsWith("#job-") || hash.startsWith("#JPC-"))) {
      const targetCode = hash
        .replace("#job-", "")
        .replace("#", "")
        .toLowerCase()
        .replace(/[^a-z0-9]/g, "");

      const foundIdx = filteredJobs.findIndex((j) => {
        const c1 = (j?.cleanJobCode || "").toLowerCase().replace(/[^a-z0-9]/g, "");
        const c2 = (j?.jobCode || "").toLowerCase().replace(/[^a-z0-9]/g, "");
        const c3 = String(j?.id || "").toLowerCase().replace(/[^a-z0-9]/g, "");
        return c1 === targetCode || c2 === targetCode || c3 === targetCode;
      });

      if (foundIdx !== -1) {
        const targetPage = Math.floor(foundIdx / PAGE_SIZE) + 1;
        if (targetPage !== currentPage) {
          setCurrentPage(targetPage);
        }
        setTimeout(() => {
          const el =
            document.getElementById(`job-${targetCode}`) ||
            document.getElementById(hash.slice(1));
          if (el) {
            el.scrollIntoView({ behavior: "smooth", block: "center" });
            el.style.transition = "all 0.4s ease";
            el.style.borderColor = "#2563eb";
            el.style.boxShadow =
              "0 0 0 4px rgba(37, 99, 235, 0.25), 0 20px 30px -10px rgba(37,99,235,0.18)";
            setTimeout(() => {
              el.style.borderColor = "";
              el.style.boxShadow = "";
            }, 3000);
          }
        }, 200);
      }
    }
  }, [filteredJobs, currentPage]);

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1);
  };

  const handleLocationChange = (e) => {
    setSelectedLocation(e.target.value);
    setCurrentPage(1);
  };

  const handleSortChange = (e) => {
    setSelectedSort(e.target.value);
    setCurrentPage(1);
  };

  const handleQuickLocationFilter = (loc) => {
    setSelectedLocation(loc);
    setCurrentPage(1);
  };

  const handleResetFilters = () => {
    setSelectedLocation("All Locations");
    setSelectedSort("recent");
    setSearchQuery("");
    setCurrentPage(1);
  };

  const handlePageChange = (newPage) => {
    if (newPage < 1 || newPage > totalPages) return;
    setCurrentPage(newPage);
    const el = document.getElementById("openings-section");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const scrollToOpenings = () => {
    const el = document.getElementById("openings-section");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // Open modal in View Details mode
  const handleOpenViewDetails = (job) => {
    setSelectedJob(job);
    setShowApplyModal(false);
  };

  // Open modal directly in Apply mode
  const handleOpenApplyModal = (job) => {
    setSelectedJob(job);
    setShowApplyModal(true);
  };

  const handleCloseModal = () => {
    setSelectedJob(null);
    setShowApplyModal(false);
  };

  return (
    <div style={{ backgroundColor: "#f8fafc", color: "#0f172a", minHeight: "100vh", fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" }}>
      <SchemaMarkup schema={getUnifiedSchema(CAREER_PAGE_SCHEMA)} />
      <Header />
      <HeaderSpace />

      <main>
        {/* ── 1. HERO SECTION ── */}
        <section
          style={{
            background: "linear-gradient(135deg, #06091a 0%, #0d1535 55%, #0f1a45 100%)",
            color: "#ffffff",
            padding: "90px 24px 100px",
            position: "relative",
            overflow: "hidden",
            borderBottom: "1px solid rgba(99, 120, 255, 0.2)",
          }}
        >
          {/* Dot Grid Overlay */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage: "radial-gradient(circle, rgba(99,120,255,0.09) 1px, transparent 1px)",
              backgroundSize: "32px 32px",
              pointerEvents: "none",
            }}
          />

          {/* Glow Blobs */}
          <div
            style={{
              position: "absolute",
              top: "-15%",
              right: "-5%",
              width: "550px",
              height: "550px",
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(56,189,248,0.18) 0%, rgba(0,0,0,0) 70%)",
              filter: "blur(70px)",
              pointerEvents: "none",
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: "-10%",
              left: "5%",
              width: "450px",
              height: "450px",
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(168,85,247,0.15) 0%, rgba(0,0,0,0) 70%)",
              filter: "blur(60px)",
              pointerEvents: "none",
            }}
          />

          <div className="container" style={{ maxWidth: "1200px", margin: "0 auto", position: "relative", zIndex: 2 }}>
            <div
              className="hero-grid"
              style={{
                display: "grid",
                gridTemplateColumns: "1.15fr 0.85fr",
                gap: "54px",
                alignItems: "center",
              }}
            >
              {/* Left: Text & Metrics */}
              <div>
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "10px",
                    padding: "7px 18px",
                    borderRadius: "999px",
                    background: "rgba(13, 19, 51, 0.7)",
                    border: "1px solid rgba(59, 130, 246, 0.35)",
                    boxShadow: "0 4px 18px rgba(37,99,235,0.25)",
                    marginBottom: "24px",
                    backdropFilter: "blur(8px)",
                  }}
                >
                  <span
                    style={{
                      width: "8px",
                      height: "8px",
                      borderRadius: "50%",
                      background: "#10b981",
                      boxShadow: "0 0 10px #10b981",
                      display: "inline-block",
                      animation: "pulseGlow 2s infinite ease-in-out",
                    }}
                  />
                  <span style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "0.08em", color: "#38bdf8", textTransform: "uppercase" }}>
                    Live Talent Network • Direct Hiring
                  </span>
                </div>

                <h1
                  style={{
                    fontSize: "clamp(38px, 5.5vw, 62px)",
                    fontWeight: 900,
                    lineHeight: 1.08,
                    color: "#ffffff",
                    letterSpacing: "-0.03em",
                    margin: "0 0 18px",
                  }}
                >
                  WE&apos;RE <br />
                  <span
                    style={{
                      WebkitTextStroke: "2px rgba(99,120,255,0.75)",
                      WebkitTextFillColor: "transparent",
                      color: "transparent",
                    }}
                  >
                    HIRING
                  </span>{" "}
                  <span
                    style={{
                      background: "linear-gradient(135deg, #38bdf8 0%, #60a5fa 50%, #c084fc 100%)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                    }}
                  >
                    TALENT
                  </span>
                </h1>

                <p
                  style={{
                    fontSize: "17px",
                    color: "rgba(226, 232, 240, 0.85)",
                    lineHeight: 1.65,
                    maxWidth: "520px",
                    margin: "0 0 32px",
                  }}
                >
                  Accelerate your career with Enfycon. Explore real-time open positions across US IT Recruitment, Cloud Engineering, Enterprise AI, and Strategic Consulting.
                </p>

                <div
                  style={{
                    display: "flex",
                    gap: "14px",
                    flexWrap: "wrap",
                    marginBottom: "36px",
                  }}
                >
                  <div
                    style={{
                      background: "rgba(59,130,246,0.09)",
                      border: "1px solid rgba(99,120,255,0.25)",
                      borderRadius: "14px",
                      padding: "12px 20px",
                      textAlign: "center",
                      backdropFilter: "blur(10px)",
                    }}
                  >
                    <div style={{ fontSize: "24px", fontWeight: 800, color: "#38bdf8", lineHeight: 1 }}>1,699+</div>
                    <div style={{ fontSize: "11px", color: "#94a3b8", marginTop: "4px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>Open Requisitions</div>
                  </div>

                  <div
                    style={{
                      background: "rgba(168,85,247,0.09)",
                      border: "1px solid rgba(168,85,247,0.25)",
                      borderRadius: "14px",
                      padding: "12px 20px",
                      textAlign: "center",
                      backdropFilter: "blur(10px)",
                    }}
                  >
                    <div style={{ fontSize: "24px", fontWeight: 800, color: "#c084fc", lineHeight: 1 }}>100</div>
                    <div style={{ fontSize: "11px", color: "#94a3b8", marginTop: "4px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>Active Roles</div>
                  </div>

                  <div
                    style={{
                      background: "rgba(16,185,129,0.09)",
                      border: "1px solid rgba(16,185,129,0.25)",
                      borderRadius: "14px",
                      padding: "12px 20px",
                      textAlign: "center",
                      backdropFilter: "blur(10px)",
                    }}
                  >
                    <div style={{ fontSize: "24px", fontWeight: 800, color: "#34d399", lineHeight: 1 }}>100%</div>
                    <div style={{ fontSize: "11px", color: "#94a3b8", marginTop: "4px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>Direct Review</div>
                  </div>
                </div>

                <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
                  <button
                    onClick={scrollToOpenings}
                    style={{
                      background: "linear-gradient(135deg, #0284c7 0%, #2563eb 100%)",
                      color: "#ffffff",
                      fontWeight: 700,
                      fontSize: "15px",
                      padding: "14px 34px",
                      borderRadius: "999px",
                      border: "none",
                      cursor: "pointer",
                      boxShadow: "0 8px 24px rgba(37,99,235,0.4)",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "8px",
                      transition: "transform 0.2s, box-shadow 0.2s",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = "translateY(-2px)";
                      e.currentTarget.style.boxShadow = "0 12px 30px rgba(37,99,235,0.55)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = "translateY(0)";
                      e.currentTarget.style.boxShadow = "0 8px 24px rgba(37,99,235,0.4)";
                    }}
                  >
                    Explore Open Roles <i className="fa-regular fa-arrow-down" style={{ fontSize: "13px" }}></i>
                  </button>

                  <button
                    onClick={() => handleOpenApplyModal({ title: "General Talent Pool / Open Consideration", jobCode: "GEN-POOL", summary: "General candidate profile submission for upcoming US and Global positions." })}
                    style={{
                      background: "rgba(255,255,255,0.08)",
                      border: "1px solid rgba(255,255,255,0.2)",
                      color: "#ffffff",
                      fontWeight: 600,
                      fontSize: "15px",
                      padding: "14px 26px",
                      borderRadius: "999px",
                      cursor: "pointer",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "8px",
                      backdropFilter: "blur(6px)",
                      transition: "background 0.2s",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.15)")}
                    onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.08)")}
                  >
                    Submit Resume ↗
                  </button>
                </div>
              </div>

              {/* Right: Graphic Card with Floating Badges */}
              <div style={{ position: "relative", display: "flex", justifyContent: "center" }}>
                <div
                  style={{
                    width: "100%",
                    maxWidth: "460px",
                    borderRadius: "26px",
                    overflow: "hidden",
                    boxShadow: "0 30px 70px rgba(0,0,0,0.55), 0 0 0 1px rgba(99,120,255,0.25)",
                    transition: "transform 0.4s ease",
                    position: "relative",
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.transform = "scale(1.02) rotate(-0.5deg)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.transform = "scale(1) rotate(0deg)"; }}
                >
                  <Image
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                    alt="Enfycon Global Team"
                    width={800}
                    height={560}
                    style={{ width: "100%", height: "auto", objectFit: "cover", display: "block" }}
                    priority
                  />
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background: "linear-gradient(180deg, rgba(6,9,26,0) 60%, rgba(6,9,26,0.65) 100%)",
                      pointerEvents: "none",
                    }}
                  />
                </div>

                <div
                  style={{
                    position: "absolute",
                    top: "-16px",
                    left: "-18px",
                    background: "#0d1333",
                    border: "1px solid rgba(99,120,255,0.35)",
                    borderRadius: "16px",
                    padding: "12px 18px",
                    boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    backdropFilter: "blur(12px)",
                  }}
                >
                  <div style={{ fontSize: "22px" }}>🚀</div>
                  <div>
                    <div style={{ fontSize: "12.5px", fontWeight: 700, color: "#ffffff" }}>Enfycon Talent Hub</div>
                    <div style={{ fontSize: "11px", color: "#94a3b8" }}>Direct Candidate Pipeline</div>
                  </div>
                </div>

                <div
                  style={{
                    position: "absolute",
                    bottom: "-18px",
                    right: "-14px",
                    background: "#0d1333",
                    border: "1px solid rgba(56,189,248,0.35)",
                    borderRadius: "16px",
                    padding: "12px 20px",
                    boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    backdropFilter: "blur(12px)",
                  }}
                >
                  <div style={{ fontSize: "22px" }}>💼</div>
                  <div>
                    <div style={{ fontSize: "12.5px", fontWeight: 700, color: "#ffffff" }}>US &amp; Global Roles</div>
                    <div style={{ fontSize: "11px", color: "#94a3b8" }}>Contract &amp; Full-Time Positions</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>


        {/* ── 2. APPLICATION JOURNEY ── */}
        <section style={{ padding: "76px 24px", background: "#ffffff", borderBottom: "1px solid #e2e8f0" }}>
          <div style={{ maxWidth: "1160px", margin: "0 auto" }}>
            <div style={{ textAlign: "center", marginBottom: "50px" }}>
              <span
                style={{
                  color: "#0284c7",
                  fontWeight: 700,
                  fontSize: "12px",
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  display: "inline-block",
                  marginBottom: "8px",
                }}
              >
                Hiring Journey
              </span>
              <h2
                style={{
                  fontSize: "clamp(26px, 3.8vw, 38px)",
                  fontWeight: 800,
                  color: "#0f172a",
                  letterSpacing: "-0.02em",
                  margin: "0 0 10px",
                }}
              >
                What Happens After You Apply?
              </h2>
              <p style={{ fontSize: "15.5px", color: "#64748b", maxWidth: "560px", margin: "0 auto" }}>
                Here is how your application progresses through our talent acquisition team — from submission to offer.
              </p>
            </div>

            <div
              className="no-scrollbar"
              style={{
                display: "flex",
                alignItems: "stretch",
                gap: "0",
                overflowX: "auto",
                paddingBottom: "10px",
              }}
            >
              {APPLICATION_STEPS.map((s, idx, arr) => (
                <div key={s.step} style={{ display: "flex", alignItems: "stretch", flex: 1, minWidth: "190px" }}>
                  <div
                    style={{
                      flex: 1,
                      height: "100%",
                      background: "#ffffff",
                      border: `1.5px solid ${s.color}25`,
                      borderRadius: "20px",
                      padding: "24px 18px",
                      textAlign: "center",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      transition: "transform 0.25s, box-shadow 0.25s",
                      cursor: "default",
                      boxShadow: "0 2px 8px rgba(0,0,0,0.02)",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = "translateY(-5px)";
                      e.currentTarget.style.boxShadow = `0 14px 32px ${s.color}20`;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = "translateY(0)";
                      e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.02)";
                    }}
                  >
                    <div style={{ fontSize: "11px", fontWeight: 800, color: s.color, letterSpacing: "0.1em", marginBottom: "10px" }}>
                      STEP {s.step}
                    </div>
                    <div
                      style={{
                        width: "52px",
                        height: "52px",
                        borderRadius: "50%",
                        background: s.bg,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "24px",
                        margin: "0 auto 14px",
                      }}
                    >
                      {s.icon}
                    </div>
                    <h3 style={{ fontSize: "14px", fontWeight: 700, color: "#0f172a", marginBottom: "8px", lineHeight: 1.3 }}>
                      {s.title}
                    </h3>
                    <p style={{ fontSize: "12px", color: "#64748b", lineHeight: 1.6, margin: 0 }}>
                      {s.desc}
                    </p>
                  </div>

                  {idx < arr.length - 1 && (
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        padding: "0 6px",
                        paddingTop: "30px",
                        flexShrink: 0,
                      }}
                    >
                      <div
                        style={{
                          width: "28px",
                          height: "2px",
                          background: `linear-gradient(90deg, ${s.color}, ${arr[idx + 1].color})`,
                          borderRadius: "2px",
                          position: "relative",
                        }}
                      >
                        <div
                          style={{
                            position: "absolute",
                            right: "-1px",
                            top: "50%",
                            transform: "translateY(-50%)",
                            width: "0",
                            height: "0",
                            borderTop: "5px solid transparent",
                            borderBottom: "5px solid transparent",
                            borderLeft: `7px solid ${arr[idx + 1].color}`,
                          }}
                        />
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div
              style={{
                marginTop: "36px",
                textAlign: "center",
                background: "#f8fafc",
                borderRadius: "14px",
                padding: "16px 24px",
                border: "1px solid #e2e8f0",
              }}
            >
              <span style={{ fontSize: "13.5px", color: "#64748b" }}>
                ⏱️ <strong style={{ color: "#0f172a" }}>Average Response SLA:</strong> Candidate requisitions are reviewed within{" "}
                <strong style={{ color: "#0284c7" }}>24–48 hours</strong> by Enfycon staffing specialists.
              </span>
            </div>
          </div>
        </section>


        {/* ── 3. PERKS & CULTURE SECTION ── */}
        <section style={{ padding: "70px 24px", background: "#f8fafc", borderBottom: "1px solid #e2e8f0" }}>
          <div style={{ maxWidth: "1160px", margin: "0 auto" }}>
            <div style={{ textAlign: "center", marginBottom: "44px" }}>
              <span
                style={{
                  color: "#0284c7",
                  fontWeight: 700,
                  fontSize: "12px",
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  display: "inline-block",
                  marginBottom: "8px",
                }}
              >
                Why Choose Us
              </span>
              <h2
                style={{
                  fontSize: "clamp(26px, 3.8vw, 36px)",
                  fontWeight: 800,
                  color: "#0f172a",
                  letterSpacing: "-0.02em",
                  margin: "0 0 10px",
                }}
              >
                Why Build Your Career at Enfycon?
              </h2>
              <p style={{ fontSize: "15px", color: "#64748b", maxWidth: "540px", margin: "0 auto" }}>
                Join an agile, global organization that champions professional excellence, innovative technologies, and fast-paced career advancement.
              </p>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
                gap: "22px",
              }}
            >
              {PERKS.map((perk, pIdx) => (
                <div
                  key={pIdx}
                  style={{
                    background: "#ffffff",
                    borderRadius: "18px",
                    border: "1px solid #e2e8f0",
                    padding: "28px 24px",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.02)",
                    transition: "transform 0.2s, box-shadow 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-4px)";
                    e.currentTarget.style.boxShadow = "0 12px 30px rgba(0,0,0,0.06)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.02)";
                  }}
                >
                  <div style={{ fontSize: "32px", marginBottom: "16px" }}>{perk.icon}</div>
                  <h3 style={{ fontSize: "17px", fontWeight: 700, color: "#0f172a", margin: "0 0 8px 0" }}>
                    {perk.title}
                  </h3>
                  <p style={{ fontSize: "13.5px", color: "#64748b", lineHeight: 1.6, margin: 0 }}>
                    {perk.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>


        {/* ── 4. CURRENT OPENINGS FILTER & JOBS LIST ── */}
        <section id="openings-section" style={{ padding: "70px 0 100px", background: "#ffffff" }}>
          <div className="container" style={{ maxWidth: "1160px", margin: "0 auto", padding: "0 20px" }}>
            
            <div style={{ marginBottom: "28px", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "16px" }}>
              <div>
                <span style={{ fontSize: "12px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "#0284c7", display: "block", marginBottom: "6px" }}>
                  Opportunities
                </span>
                <h2
                  style={{
                    fontSize: "34px",
                    fontWeight: 800,
                    color: "#0f172a",
                    letterSpacing: "-0.02em",
                    margin: 0,
                  }}
                >
                  Current Openings
                </h2>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "13.5px", color: "#64748b" }}>
                <span>Showing <strong style={{ color: "#0f172a" }}>{totalMatched}</strong> position{totalMatched !== 1 ? "s" : ""}</span>
                <span>•</span>
                <span style={{ color: "#059669", fontWeight: 600, display: "flex", alignItems: "center", gap: "4px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#059669" }}></span>
                  Sorted: {SORT_OPTIONS.find(s => s.value === selectedSort)?.label}
                </span>
              </div>
            </div>

            {/* Filter Console */}
            <div
              style={{
                backgroundColor: "#f8fafc",
                border: "1px solid #e2e8f0",
                borderRadius: "18px",
                padding: "22px 26px",
                boxShadow: "0 8px 24px -10px rgba(0, 0, 0, 0.04)",
                marginBottom: "36px",
              }}
            >
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1.8fr 1fr 1.2fr",
                  gap: "16px",
                  marginBottom: "16px",
                }}
                className="filter-row-responsive"
              >
                {/* Search */}
                <div style={{ position: "relative" }}>
                  <i
                    className="fa-regular fa-magnifying-glass"
                    style={{
                      position: "absolute",
                      left: "18px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      color: "#94a3b8",
                      fontSize: "15px",
                    }}
                  />
                  <input
                    type="text"
                    placeholder="Search by role, skills (e.g. Java, Python, AWS, Snowflake)..."
                    value={searchQuery}
                    onChange={handleSearchChange}
                    style={{
                      width: "100%",
                      padding: "13px 18px 13px 46px",
                      borderRadius: "12px",
                      backgroundColor: "#ffffff",
                      border: "1px solid #cbd5e1",
                      color: "#0f172a",
                      fontSize: "14px",
                      outline: "none",
                      transition: "all 0.2s ease",
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = "#0284c7";
                      e.target.style.boxShadow = "0 0 0 3px rgba(2,132,199,0.12)";
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = "#cbd5e1";
                      e.target.style.boxShadow = "none";
                    }}
                  />
                  {searchQuery && (
                    <button
                      onClick={() => {
                        setSearchQuery("");
                        setCurrentPage(1);
                      }}
                      style={{
                        position: "absolute",
                        right: "14px",
                        top: "50%",
                        transform: "translateY(-50%)",
                        background: "none",
                        border: "none",
                        color: "#94a3b8",
                        cursor: "pointer",
                      }}
                    >
                      ✕
                    </button>
                  )}
                </div>

                {/* Location Dropdown */}
                <div style={{ position: "relative" }}>
                  <i
                    className="fa-regular fa-location-dot"
                    style={{
                      position: "absolute",
                      left: "18px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      color: "#94a3b8",
                      fontSize: "15px",
                      pointerEvents: "none",
                    }}
                  />
                  <select
                    value={selectedLocation}
                    onChange={handleLocationChange}
                    style={{
                      width: "100%",
                      padding: "13px 38px 13px 44px",
                      borderRadius: "12px",
                      backgroundColor: "#ffffff",
                      border: "1px solid #cbd5e1",
                      color: selectedLocation === "All Locations" ? "#64748b" : "#0f172a",
                      fontSize: "14px",
                      outline: "none",
                      appearance: "none",
                      cursor: "pointer",
                      fontWeight: selectedLocation === "All Locations" ? 400 : 600,
                    }}
                  >
                    {locations.map((loc) => (
                      <option key={loc} value={loc} style={{ color: "#0f172a" }}>
                        {loc === "All Locations" ? "All Locations" : loc}
                      </option>
                    ))}
                  </select>
                  <i
                    className="fa-regular fa-chevron-down"
                    style={{
                      position: "absolute",
                      right: "16px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      color: "#94a3b8",
                      fontSize: "12px",
                      pointerEvents: "none",
                    }}
                  />
                </div>

                {/* Sort Dropdown */}
                <div style={{ position: "relative" }}>
                  <i
                    className="fa-regular fa-arrow-down-arrow-up"
                    style={{
                      position: "absolute",
                      left: "18px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      color: "#0284c7",
                      fontSize: "15px",
                      pointerEvents: "none",
                    }}
                  />
                  <select
                    value={selectedSort}
                    onChange={handleSortChange}
                    style={{
                      width: "100%",
                      padding: "13px 38px 13px 44px",
                      borderRadius: "12px",
                      backgroundColor: "#ffffff",
                      border: "1px solid #cbd5e1",
                      color: "#0f172a",
                      fontSize: "14px",
                      outline: "none",
                      appearance: "none",
                      cursor: "pointer",
                      fontWeight: 600,
                    }}
                  >
                    {SORT_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value} style={{ color: "#0f172a" }}>
                        Sort: {opt.label}
                      </option>
                    ))}
                  </select>
                  <i
                    className="fa-regular fa-chevron-down"
                    style={{
                      position: "absolute",
                      right: "16px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      color: "#94a3b8",
                      fontSize: "12px",
                      pointerEvents: "none",
                    }}
                  />
                </div>
              </div>

              {/* Fast Pills */}
              <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap", paddingTop: "4px" }}>
                <span style={{ fontSize: "12px", color: "#64748b", marginRight: "4px" }}>Quick Filter:</span>
                <button
                  onClick={() => handleQuickLocationFilter("All Locations")}
                  style={{
                    padding: "5px 12px",
                    borderRadius: "20px",
                    fontSize: "12px",
                    fontWeight: 600,
                    border: selectedLocation === "All Locations" ? "1px solid #0284c7" : "1px solid #cbd5e1",
                    background: selectedLocation === "All Locations" ? "#f0f9ff" : "#ffffff",
                    color: selectedLocation === "All Locations" ? "#0284c7" : "#475569",
                    cursor: "pointer",
                    transition: "all 0.15s ease",
                  }}
                >
                  All Locations
                </button>
                <button
                  onClick={() => handleQuickLocationFilter("Remote")}
                  style={{
                    padding: "5px 12px",
                    borderRadius: "20px",
                    fontSize: "12px",
                    fontWeight: 600,
                    border: selectedLocation === "Remote" ? "1px solid #059669" : "1px solid #cbd5e1",
                    background: selectedLocation === "Remote" ? "#ecfdf5" : "#ffffff",
                    color: selectedLocation === "Remote" ? "#059669" : "#475569",
                    cursor: "pointer",
                    transition: "all 0.15s ease",
                  }}
                >
                  🌎 Remote Only
                </button>
                <button
                  onClick={() => handleQuickLocationFilter("United States")}
                  style={{
                    padding: "5px 12px",
                    borderRadius: "20px",
                    fontSize: "12px",
                    fontWeight: 600,
                    border: selectedLocation === "United States" ? "1px solid #0284c7" : "1px solid #cbd5e1",
                    background: selectedLocation === "United States" ? "#f0f9ff" : "#ffffff",
                    color: selectedLocation === "United States" ? "#0284c7" : "#475569",
                    cursor: "pointer",
                    transition: "all 0.15s ease",
                  }}
                >
                  United States
                </button>

              </div>
            </div>

            {/* Jobs List */}
            {isLoading ? (
              <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                {[1, 2, 3, 4].map((n) => (
                  <div
                    key={n}
                    style={{
                      height: "170px",
                      borderRadius: "16px",
                      background: "#f8fafc",
                      border: "1px solid #e2e8f0",
                      animation: "pulse 1.5s infinite ease-in-out",
                    }}
                  />
                ))}
              </div>
            ) : loadError && allJobs.length === 0 ? (
              <div
                style={{
                  textAlign: "center",
                  padding: "70px 20px",
                  borderRadius: "20px",
                  background: "#fef2f2",
                  border: "1px dashed #f87171",
                }}
              >
                <div style={{ fontSize: "36px", marginBottom: "12px" }}>⚠️</div>
                <h3 style={{ fontSize: "19px", color: "#991b1b", fontWeight: 700, marginBottom: "8px" }}>
                  Unable to connect to career feed
                </h3>
                <p style={{ color: "#7f1d1d", fontSize: "14px", maxWidth: "460px", margin: "0 auto 20px", lineHeight: 1.6 }}>
                  Our live job listings feed encountered a momentary network delay. Please click below to reload the available positions.
                </p>
                <button
                  onClick={() => loadAllJobs(2)}
                  style={{
                    padding: "10px 24px",
                    borderRadius: "8px",
                    background: "#dc2626",
                    color: "#fff",
                    border: "none",
                    cursor: "pointer",
                    fontSize: "14px",
                    fontWeight: 600,
                  }}
                >
                  ↻ Reload Openings
                </button>
              </div>
            ) : jobs.length === 0 ? (
              <div
                style={{
                  textAlign: "center",
                  padding: "90px 20px",
                  borderRadius: "20px",
                  background: "#f8fafc",
                  border: "1px dashed #cbd5e1",
                }}
              >
                <div style={{ fontSize: "40px", marginBottom: "14px" }}>🔍</div>
                <h3 style={{ fontSize: "20px", color: "#0f172a", fontWeight: 700, marginBottom: "8px" }}>
                  No open positions found
                </h3>
                <p style={{ color: "#64748b", fontSize: "14.5px", maxWidth: "450px", margin: "0 auto 24px", lineHeight: 1.6 }}>
                  No active roles match your current search or location filter. Try clearing your filters to view all openings.
                </p>
                <button
                  onClick={handleResetFilters}
                  style={{
                    padding: "11px 26px",
                    borderRadius: "8px",
                    background: "#0284c7",
                    color: "#fff",
                    border: "none",
                    cursor: "pointer",
                    fontSize: "14px",
                    fontWeight: 600,
                  }}
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                {jobs.map((job) => (
                  <div
                    key={job.id}
                    id={`job-${(job.cleanJobCode || job.jobCode || "").toLowerCase().replace(/[^a-z0-9]/g, "")}`}
                    style={{
                      backgroundColor: "#ffffff",
                      border: "1px solid #e2e8f0",
                      borderRadius: "18px",
                      padding: "26px 32px",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: "28px",
                      boxShadow: "0 2px 6px rgba(0, 0, 0, 0.03)",
                      transition: "all 0.25s cubic-bezier(0.16, 1, 0.3, 1)",
                      position: "relative",
                      scrollMarginTop: "120px",
                    }}
                    className="job-card-elevated"
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = "#93c5fd";
                      e.currentTarget.style.transform = "translateY(-3px)";
                      e.currentTarget.style.boxShadow = "0 18px 36px -12px rgba(37, 99, 235, 0.12), 0 2px 6px rgba(0,0,0,0.03)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = "#e2e8f0";
                      e.currentTarget.style.transform = "translateY(0)";
                      e.currentTarget.style.boxShadow = "0 2px 6px rgba(0, 0, 0, 0.03)";
                    }}
                  >
                    {/* Left Column: Role Details with Avatar */}
                    <div style={{ flex: 1, display: "flex", gap: "20px", alignItems: "flex-start" }}>
                      
                      {/* Avatar Category Badge */}
                      <div
                        style={{
                          width: "48px",
                          height: "48px",
                          borderRadius: "14px",
                          background: job.jobType?.toLowerCase().includes("contract")
                            ? "linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%)"
                            : "linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)",
                          border: job.jobType?.toLowerCase().includes("contract")
                            ? "1px solid #bfdbfe"
                            : "1px solid #bbf7d0",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: "20px",
                          flexShrink: 0,
                          marginTop: "3px",
                        }}
                      >
                        {job.title?.toLowerCase().includes("engineer") || job.title?.toLowerCase().includes("developer")
                          ? "💻"
                          : job.title?.toLowerCase().includes("recruiter") || job.title?.toLowerCase().includes("talent")
                          ? "🎯"
                          : job.title?.toLowerCase().includes("manager") || job.title?.toLowerCase().includes("lead")
                          ? "👔"
                          : job.title?.toLowerCase().includes("data") || job.title?.toLowerCase().includes("cloud")
                          ? "⚡"
                          : "💼"}
                      </div>

                      <div style={{ flex: 1 }}>
                        {/* Top Badges */}
                        <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "8px", flexWrap: "wrap" }}>
                          <span
                            style={{
                              fontSize: "11px",
                              fontWeight: 700,
                              fontFamily: "monospace",
                              color: "#0284c7",
                              background: "#f0f9ff",
                              border: "1px solid #bae6fd",
                              padding: "3px 9px",
                              borderRadius: "6px",
                            }}
                          >
                            {job.jobCode}
                          </span>

                          {job.jobType && (
                            <span
                              style={{
                                fontSize: "11.5px",
                                fontWeight: 600,
                                color: job.jobType.toLowerCase().includes("contract") ? "#047857" : "#4338ca",
                                background: job.jobType.toLowerCase().includes("contract") ? "#ecfdf5" : "#eef2ff",
                                border: job.jobType.toLowerCase().includes("contract") ? "1px solid #a7f3d0" : "1px solid #c7d2fe",
                                padding: "2px 9px",
                                borderRadius: "6px",
                              }}
                            >
                              {job.jobType}
                            </span>
                          )}

                          {job.relativeTime && (
                            <span style={{ fontSize: "12px", color: "#64748b", display: "flex", alignItems: "center", gap: "4px" }}>
                              <span style={{ width: "4px", height: "4px", borderRadius: "50%", background: "#94a3b8" }}></span>
                              {job.relativeTime}
                            </span>
                          )}
                        </div>

                        {/* Title (Opens in-page Job Details Modal) */}
                        <h3
                          onClick={() => handleOpenViewDetails(job)}
                          style={{
                            fontSize: "20px",
                            fontWeight: 700,
                            color: "#0f172a",
                            margin: "0 0 8px 0",
                            letterSpacing: "-0.015em",
                            lineHeight: 1.3,
                            cursor: "pointer",
                            transition: "color 0.15s ease",
                          }}
                          onMouseEnter={(e) => (e.currentTarget.style.color = "#0284c7")}
                          onMouseLeave={(e) => (e.currentTarget.style.color = "#0f172a")}
                        >
                          {job.title}
                        </h3>

                        {/* Summary snippet */}
                        {job.summary && (
                          <p
                            style={{
                              fontSize: "14px",
                              color: "#475569",
                              lineHeight: 1.6,
                              margin: "0 0 14px 0",
                              maxWidth: "840px",
                            }}
                          >
                            {job.summary}
                          </p>
                        )}

                        {/* Metadata: Location & Date */}
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            flexWrap: "wrap",
                            columnGap: "24px",
                            rowGap: "8px",
                            fontSize: "13.5px",
                            color: "#475569",
                            fontWeight: 500,
                            marginBottom: job.skills && job.skills.length > 0 ? "14px" : "0",
                          }}
                        >
                          <div style={{ display: "flex", alignItems: "center", gap: "7px" }}>
                            <i className="fa-regular fa-location-dot" style={{ color: "#d97706", fontSize: "14px" }}></i>
                            <span>{job.location}</span>
                          </div>

                          {job.created && (
                            <div style={{ display: "flex", alignItems: "center", gap: "7px" }}>
                              <i className="fa-regular fa-calendar" style={{ color: "#64748b", fontSize: "14px" }}></i>
                              <span>Date: {job.created.slice(0, 10)}</span>
                            </div>
                          )}
                        </div>

                        {/* Skills Badges (Show first 6 skills + '+X more' opening full details) */}
                        {job.skills && job.skills.length > 0 && (
                          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "6px" }}>
                            {job.skills.slice(0, 6).map((skill, sIdx) => (
                              <span
                                key={sIdx}
                                style={{
                                  fontSize: "11.5px",
                                  color: "#334155",
                                  background: "#f1f5f9",
                                  border: "1px solid #e2e8f0",
                                  padding: "3px 10px",
                                  borderRadius: "6px",
                                  fontWeight: 500,
                                }}
                              >
                                {skill}
                              </span>
                            ))}

                            {job.skills.length > 6 && (
                              <button
                                onClick={() => handleOpenViewDetails(job)}
                                title="View all skills in full job details"
                                style={{
                                  fontSize: "11.5px",
                                  color: "#2563eb",
                                  background: "#eff6ff",
                                  border: "1px solid #bfdbfe",
                                  padding: "3px 9px",
                                  borderRadius: "6px",
                                  fontWeight: 600,
                                  cursor: "pointer",
                                  display: "inline-flex",
                                  alignItems: "center",
                                  gap: "3px",
                                  transition: "all 0.15s ease",
                                }}
                                onMouseEnter={(e) => {
                                  e.currentTarget.style.backgroundColor = "#dbeafe";
                                  e.currentTarget.style.borderColor = "#93c5fd";
                                }}
                                onMouseLeave={(e) => {
                                  e.currentTarget.style.backgroundColor = "#eff6ff";
                                  e.currentTarget.style.borderColor = "#bfdbfe";
                                }}
                              >
                                <span>+{job.skills.length - 6} more</span>
                                <i className="fa-regular fa-arrow-up-right" style={{ fontSize: "10px" }}></i>
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Right Column: Single Clean Apply Button (Opens in-page Job Details Modal) */}
                    <div style={{ flexShrink: 0 }} className="job-action-buttons">
                      <button
                        onClick={() => handleOpenViewDetails(job)}
                        style={{
                          background: "linear-gradient(135deg, #0284c7 0%, #2563eb 100%)",
                          color: "#ffffff",
                          border: "none",
                          borderRadius: "10px",
                          padding: "12px 30px",
                          fontSize: "14.5px",
                          fontWeight: 700,
                          cursor: "pointer",
                          boxShadow: "0 4px 12px rgba(37,99,235,0.25)",
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "8px",
                          transition: "all 0.2s ease",
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.boxShadow = "0 6px 18px rgba(37,99,235,0.4)";
                          e.currentTarget.style.transform = "translateY(-1px)";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.boxShadow = "0 4px 12px rgba(37,99,235,0.25)";
                          e.currentTarget.style.transform = "translateY(0)";
                        }}
                      >
                        Apply Now <i className="fa-regular fa-arrow-right" style={{ fontSize: "11px" }}></i>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  gap: "12px",
                  marginTop: "48px",
                }}
              >
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  style={{
                    padding: "9px 18px",
                    borderRadius: "10px",
                    border: "1px solid #e2e8f0",
                    background: currentPage === 1 ? "#f8fafc" : "#ffffff",
                    color: currentPage === 1 ? "#94a3b8" : "#0f172a",
                    cursor: currentPage === 1 ? "not-allowed" : "pointer",
                    fontSize: "13.5px",
                    fontWeight: 600,
                  }}
                >
                  ← Previous
                </button>

                <span style={{ fontSize: "14px", color: "#64748b", padding: "0 6px" }}>
                  Page <strong style={{ color: "#0f172a" }}>{currentPage}</strong> of <strong style={{ color: "#0f172a" }}>{totalPages}</strong>
                </span>

                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  style={{
                    padding: "9px 18px",
                    borderRadius: "10px",
                    border: "1px solid #e2e8f0",
                    background: currentPage === totalPages ? "#f8fafc" : "#ffffff",
                    color: currentPage === totalPages ? "#94a3b8" : "#0f172a",
                    cursor: currentPage === totalPages ? "not-allowed" : "pointer",
                    fontSize: "13.5px",
                    fontWeight: 600,
                  }}
                >
                  Next →
                </button>
              </div>
            )}

            {/* Enfycon Talent Community Banner */}
            <div
              style={{
                marginTop: "60px",
                padding: "36px 42px",
                borderRadius: "20px",
                background: "linear-gradient(135deg, #0d1333 0%, #172554 100%)",
                border: "1px solid rgba(99, 120, 255, 0.25)",
                color: "#ffffff",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: "24px",
                boxShadow: "0 20px 40px -15px rgba(0,0,0,0.3)",
              }}
            >
              <div style={{ maxWidth: "680px" }}>
                <div style={{ display: "inline-block", fontSize: "12px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "#38bdf8", marginBottom: "8px" }}>
                  Enfycon Talent Community
                </div>
                <h3 style={{ margin: "0 0 8px 0", fontSize: "22px", fontWeight: 800, color: "#ffffff" }}>
                  Don&apos;t see the exact position for your skillset?
                </h3>
                <p style={{ margin: 0, fontSize: "14.5px", color: "#94a3b8", lineHeight: 1.6 }}>
                  Submit your resume directly to our global talent community. When an engineering or recruitment role matching your background opens up, our talent directors will get in touch.
                </p>
              </div>

              <button
                onClick={() => handleOpenApplyModal({ title: "General Talent Pool / Open Consideration", jobCode: "GEN-POOL", summary: "General candidate profile submission for upcoming US and Global positions." })}
                style={{
                  background: "#ffffff",
                  color: "#0f172a",
                  padding: "13px 28px",
                  borderRadius: "10px",
                  fontSize: "14.5px",
                  fontWeight: 700,
                  border: "none",
                  cursor: "pointer",
                  boxShadow: "0 4px 15px rgba(255,255,255,0.2)",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  transition: "all 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "#f0f9ff";
                  e.currentTarget.style.transform = "translateY(-1px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "#ffffff";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <i className="fa-regular fa-file-arrow-up"></i> Submit General Resume ↗
              </button>
            </div>

          </div>
        </section>
      </main>

      {/* ── 5. JOB DETAILS MODAL (PORTAL 2-COLUMN VIEW) ── */}
      {selectedJob && !showApplyModal && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 99999,
            backgroundColor: "rgba(15, 23, 42, 0.78)",
            backdropFilter: "blur(8px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
            overflowY: "auto",
          }}
          onClick={handleCloseModal}
        >
          <div
            style={{
              backgroundColor: "#ffffff",
              borderRadius: "20px",
              width: "100%",
              maxWidth: "1040px",
              height: "90vh",
              maxHeight: "90vh",
              boxShadow: "0 25px 60px -12px rgba(0, 0, 0, 0.45)",
              display: "flex",
              flexDirection: "column",
              overflow: "hidden",
              border: "1px solid #e2e8f0",
              animation: "modalSlideUp 0.25s cubic-bezier(0.16, 1, 0.3, 1)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <JobDetailView
              job={selectedJob}
              onApply={() => setShowApplyModal(true)}
              onClose={handleCloseModal}
            />
          </div>
        </div>
      )}

      {/* ── 6. EXACT CEIPAL STYLE EASY APPLY MODAL ── */}
      <CeipalApplyModal
        job={selectedJob}
        isOpen={showApplyModal}
        onClose={() => {
          setShowApplyModal(false);
          setSelectedJob(null);
        }}
      />

      <BackToTop />
      <Footer2 />
      <ClientWrapper />

      <style jsx global>{`
        @media (max-width: 991px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            text-align: center;
          }
          .hero-grid > div:first-child {
            display: flex;
            flex-direction: column;
            align-items: center;
          }
          .filter-row-responsive {
            grid-template-columns: 1fr !important;
          }
          .job-card-elevated {
            flex-direction: column !important;
            align-items: flex-start !important;
          }
          .job-action-buttons {
            width: 100% !important;
            flex-direction: row !important;
            margin-top: 14px;
          }
          .job-action-buttons button {
            flex: 1;
          }
        }
        @media (max-width: 640px) {
          .modal-form-grid {
            grid-template-columns: 1fr !important;
          }
          .job-action-buttons {
            flex-direction: column !important;
          }
        }
        @keyframes modalSlideUp {
          from { opacity: 0; transform: translateY(20px) scale(0.98); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        @keyframes pulseGlow {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.2); opacity: 0.8; }
        }
        @keyframes pulse {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 1; }
        }
      `}</style>
    </div>
  );
}
