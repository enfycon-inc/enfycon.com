"use client";
import React, { useState, useEffect, useTransition, useMemo, useRef } from "react";
import Image from "next/image";
import Header from "@/components/layout/header/Header";
import Footer2 from "@/components/layout/footer/Footer2";
import BackToTop from "@/components/shared/others/BackToTop";
import HeaderSpace from "@/components/shared/others/HeaderSpace";
import ClientWrapper from "@/components/shared/wrappers/ClientWrapper";
import SchemaMarkup from "@/components/shared/SchemaMarkup";
import { CAREER_PAGE_SCHEMA, getUnifiedSchema, buildJobPostingSchemas } from "@/data/schema";
import JobDetailView from "@/components/sections/careers/JobDetailView";
import CeipalApplyModal from "@/components/sections/careers/CeipalApplyModal";
import IndiaStaffingApplyModal from "@/components/sections/careers/IndiaStaffingApplyModal";
import ResumeTrackModal from "@/components/sections/careers/ResumeTrackModal";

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
    iconClass: "fa-regular fa-file-circle-check",
    title: "Application Submission",
    desc: "Submit your profile directly to our talent acquisition pipeline for immediate review.",
    color: "#0284c7",
    bg: "rgba(2,132,199,0.1)",
  },
  {
    step: "02",
    iconClass: "fa-regular fa-microchip",
    title: "Profile & Skill Evaluation",
    desc: "Our recruitment team evaluates your background against live enterprise requisitions.",
    color: "#06b6d4",
    bg: "rgba(6,182,212,0.1)",
  },
  {
    step: "03",
    iconClass: "fa-regular fa-phone-volume",
    title: "Talent Connect",
    desc: "A brief conversation on your domain focus, compensation benchmarks, and project fit.",
    color: "#8b5cf6",
    bg: "rgba(139,92,246,0.1)",
  },
  {
    step: "04",
    iconClass: "fa-regular fa-laptop-code",
    title: "Technical & Client Round",
    desc: "Evaluation with technical practice leads or direct enterprise hiring stakeholders.",
    color: "#ec4899",
    bg: "rgba(236,72,153,0.09)",
  },
  {
    step: "05",
    iconClass: "fa-regular fa-award",
    title: "Offer & Seamless Onboarding",
    desc: "Formal requisition offer, clear engagement terms, and structured client onboarding.",
    color: "#059669",
    bg: "rgba(5,150,105,0.1)",
  },
];

const PERKS = [
  {
    iconClass: "fa-regular fa-globe",
    title: "Global Enterprise Clients",
    desc: "Work on mission-critical solutions for Fortune 500 firms across the US, UK, and India.",
  },
  {
    iconClass: "fa-regular fa-bolt",
    title: "Active Candidate Tracking",
    desc: "Clear candidate transparency with dedicated recruiters and timely stage progression.",
  },
  {
    iconClass: "fa-regular fa-chart-line-up",
    title: "Merit-Driven Growth",
    desc: "Clear progression frameworks, high-impact technology projects, and competitive compensation.",
  },
  {
    iconClass: "fa-regular fa-handshake",
    title: "Inclusive & Flexible Culture",
    desc: "Remote-friendly setups, global team collaboration, and responsive career mentorship.",
  },
];

const sanitizeLocations = (locList) => {
  if (!Array.isArray(locList)) return ["All Locations", "Remote"];
  return locList.filter(
    (loc) => typeof loc === "string" && !loc.toLowerCase().includes("remote job")
  );
};

// All 28 States of India + Union Territories & Key Tech Hubs
const ALL_INDIA_STATES = [
  { id: "Across India", label: "Across India (Pan India)", match: ["india", "pan india"] },
  { id: "Andhra Pradesh", label: "Andhra Pradesh", match: ["andhra pradesh", "visakhapatnam", "vizag", "vijayawada", "guntur", "tirupati", "amaravati"] },
  { id: "Arunachal Pradesh", label: "Arunachal Pradesh", match: ["arunachal pradesh", "itanagar"] },
  { id: "Assam", label: "Assam", match: ["assam", "guwahati", "dispur", "silchar", "dibrugarh"] },
  { id: "Bihar", label: "Bihar", match: ["bihar", "patna", "gaya", "muzaffarpur", "bhagalpur"] },
  { id: "Chandigarh", label: "Chandigarh (UT)", match: ["chandigarh", "mohali"] },
  { id: "Chhattisgarh", label: "Chhattisgarh", match: ["chhattisgarh", "raipur", "bilaspur", "bhilai", "durg"] },
  { id: "Delhi NCR", label: "Delhi NCR", match: ["delhi", "new delhi", "noida", "greater noida", "gurgaon", "gurugram", "ghaziabad", "faridabad"] },
  { id: "Goa", label: "Goa", match: ["goa", "panaji", "margao", "vasco"] },
  { id: "Gujarat", label: "Gujarat", match: ["gujarat", "ahmedabad", "surat", "vadodara", "baroda", "gandhinagar", "rajkot"] },
  { id: "Haryana", label: "Haryana", match: ["haryana", "gurugram", "gurgaon", "faridabad", "panipat", "ambala", "karnal", "rohtak", "hisar", "sonipat"] },
  { id: "Himachal Pradesh", label: "Himachal Pradesh", match: ["himachal pradesh", "himachal", "shimla", "dharamshala", "solan", "mandi"] },
  { id: "Jammu and Kashmir", label: "Jammu and Kashmir", match: ["jammu and kashmir", "jammu", "kashmir", "srinagar"] },
  { id: "Jharkhand", label: "Jharkhand", match: ["jharkhand", "ranchi", "jamshedpur", "dhanbad", "bokaro"] },
  { id: "Karnataka", label: "Karnataka (Bengaluru)", match: ["karnataka", "bengaluru", "bangalore", "mysuru", "mysore", "hubballi", "hubli", "mangalore", "mangaluru", "belagavi"] },
  { id: "Kerala", label: "Kerala", match: ["kerala", "kochi", "cochin", "thiruvananthapuram", "trivandrum", "kozhikode", "calicut", "thrissur", "kollam"] },
  { id: "Ladakh", label: "Ladakh", match: ["ladakh", "leh", "kargil"] },
  { id: "Madhya Pradesh", label: "Madhya Pradesh", match: ["madhya pradesh", "indore", "bhopal", "gwalior", "jabalpur", "ujjain"] },
  { id: "Maharashtra", label: "Maharashtra (Mumbai / Pune)", match: ["maharashtra", "mumbai", "pune", "navi mumbai", "nagpur", "thane", "nashik", "aurangabad", "chhatrapati sambhajinagar"] },
  { id: "Manipur", label: "Manipur", match: ["manipur", "imphal"] },
  { id: "Meghalaya", label: "Meghalaya", match: ["meghalaya", "shillong"] },
  { id: "Mizoram", label: "Mizoram", match: ["mizoram", "aizawl"] },
  { id: "Nagaland", label: "Nagaland", match: ["nagaland", "kohima", "dimapur"] },
  { id: "Odisha", label: "Odisha (Bhubaneswar)", match: ["odisha", "orissa", "bhubaneswar", "cuttack", "rourkela", "puri", "sambalpur"] },
  { id: "Puducherry", label: "Puducherry", match: ["puducherry", "pondicherry"] },
  { id: "Punjab", label: "Punjab & Mohali", match: ["punjab", "mohali", "chandigarh", "ludhiana", "amritsar", "jalandhar", "patiala"] },
  { id: "Rajasthan", label: "Rajasthan", match: ["rajasthan", "jaipur", "jodhpur", "udaipur", "kota", "bikaner", "ajmer"] },
  { id: "Sikkim", label: "Sikkim", match: ["sikkim", "gangtok"] },
  { id: "Tamil Nadu", label: "Tamil Nadu (Chennai)", match: ["tamil nadu", "chennai", "coimbatore", "madurai", "tiruchirappalli", "trichy", "salem", "tirunelveli"] },
  { id: "Telangana", label: "Telangana (Hyderabad)", match: ["telangana", "hyderabad", "secunderabad", "warangal", "nizamabad"] },
  { id: "Tripura", label: "Tripura", match: ["tripura", "agartala"] },
  { id: "Uttar Pradesh", label: "Uttar Pradesh (Noida / Lucknow)", match: ["uttar pradesh", "noida", "greater noida", "lucknow", "kanpur", "varanasi", "agra", "prayagraj", "allahabad", "meerut", "bareilly", "aligarh", "moradabad"] },
  { id: "Uttarakhand", label: "Uttarakhand", match: ["uttarakhand", "dehradun", "haridwar", "roorkee", "haldwani", "nainital", "rishikesh"] },
  { id: "West Bengal", label: "West Bengal (Kolkata)", match: ["west bengal", "kolkata", "calcutta", "howrah", "durgapur", "asansol", "siliguri"] },
  { id: "Andaman and Nicobar Islands", label: "Andaman and Nicobar Islands", match: ["andaman", "nicobar", "port blair"] },
  { id: "Dadra and Nagar Haveli and Daman and Diu", label: "Dadra & Nagar Haveli and Daman & Diu", match: ["daman", "diu", "silvassa", "dadra"] },
  { id: "Lakshadweep", label: "Lakshadweep", match: ["lakshadweep", "kavaratti"] },
];

import initialIndiaJobsData from "@/data/fallbackIndiaJobs.json";
import fallbackCeipalJobsData from "@/data/fallbackCeipalJobs.json";

function getJobSortTimestamp(job) {
  if (!job) return 0;
  if (typeof job.dateTimestamp === "number" && !isNaN(job.dateTimestamp) && job.dateTimestamp > 0) {
    return job.dateTimestamp;
  }
  const dateStr = job.created || job.createdAt || job.modified || job.startDate;
  if (dateStr) {
    const t = new Date(String(dateStr).replace(" ", "T")).getTime();
    if (!isNaN(t) && t > 0) return t;
  }
  const code = String(job.jobCode || job.cleanJobCode || "");
  const m = code.match(/IND-(\d{2})(\d{2})(\d{2})/);
  if (m) {
    const year = 2000 + parseInt(m[1], 10);
    const month = parseInt(m[2], 10) - 1;
    const day = parseInt(m[3], 10);
    return new Date(year, month, day).getTime();
  }
  return 0;
}

export default function CareerPage() {
  const [allJobs, setAllJobs] = useState(() => {
    const inJobs = (initialIndiaJobsData?.jobs || []).map((j) => ({ ...j, division: "india", country: j.country || "India" }));
    const usRaw = Array.isArray(fallbackCeipalJobsData) ? fallbackCeipalJobsData : (fallbackCeipalJobsData?.jobs || []);
    const usJobs = usRaw.map((j) => ({ ...j, division: "global", country: j.country || "United States" }));
    return [...inJobs, ...usJobs].sort((a, b) => {
      const timeA = getJobSortTimestamp(a);
      const timeB = getJobSortTimestamp(b);
      if (timeB !== timeA) return timeB - timeA;
      const codeA = parseInt(String(a.jobCode || "").replace(/\D/g, "") || "0", 10);
      const codeB = parseInt(String(b.jobCode || "").replace(/\D/g, "") || "0", 10);
      return codeB - codeA;
    });
  });
  const [locations, setLocations] = useState(["All Locations", "Remote"]);
  const [activeDivision, setActiveDivision] = useState("all"); // "all" | "india" | "global"
  const [counts, setCounts] = useState(() => ({
    all: (initialIndiaJobsData?.jobs?.length || 20) + 15,
    india: initialIndiaJobsData?.jobs?.length || 20,
    global: 15,
  }));
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10); // Default 10 per page as requested
  const [selectedLocation, setSelectedLocation] = useState("All Locations");
  const [selectedSort, setSelectedSort] = useState("recent");
  const [isLocationDropdownOpen, setIsLocationDropdownOpen] = useState(false);
  const [isSortDropdownOpen, setIsSortDropdownOpen] = useState(false);
  const locationDropdownRef = useRef(null);
  const sortDropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (locationDropdownRef.current && !locationDropdownRef.current.contains(event.target)) {
        setIsLocationDropdownOpen(false);
      }
      if (sortDropdownRef.current && !sortDropdownRef.current.contains(event.target)) {
        setIsSortDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [loadError, setLoadError] = useState(false);

  // Modal & Application States
  const [selectedJob, setSelectedJob] = useState(null);
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [showResumeTrackModal, setShowResumeTrackModal] = useState(false);

  const loadAllJobs = async (retries = 2, forceRefresh = false) => {
    if (forceRefresh) {
      setIsSyncing(true);
    } else if (allJobs.length === 0) {
      setIsLoading(true);
    }
    setLoadError(false);
    try {
      const url = forceRefresh ? "/api/career/jobs?all=true&refresh=true" : "/api/career/jobs?all=true";
      const res = await fetch(url, { cache: forceRefresh ? "no-store" : "default" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      if (data.success && Array.isArray(data.jobs) && data.jobs.length > 0) {
        setAllJobs(data.jobs);
        const inC = data.jobs.filter((j) => j.division === "india" || (j.country || "").toLowerCase() === "india").length;
        const usC = data.jobs.filter((j) => j.division === "global" || (j.division !== "india" && (j.country || "").toLowerCase() !== "india")).length;
        setCounts({
          all: data.jobs.length,
          india: inC,
          global: usC,
        });
        if (Array.isArray(data.locations) && data.locations.length > 0) {
          setLocations(sanitizeLocations(data.locations));
        }
      }
    } catch (err) {
      console.warn("[Career] Failed to fetch openings:", err.message);
      if (retries > 0) {
        setTimeout(() => loadAllJobs(retries - 1, forceRefresh), 1000);
        return;
      }
      if (allJobs.length === 0) {
        setLoadError(true);
      }
    } finally {
      setIsLoading(false);
      setIsSyncing(false);
    }
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const divParam = params.get("division");
      if (divParam === "india" || divParam === "global" || divParam === "us") {
        setActiveDivision(divParam === "us" ? "global" : divParam);
      }
    }
    loadAllJobs(2);
  }, []);

  const handleDivisionChange = (div) => {
    setActiveDivision(div);
    setCurrentPage(1);
    setSelectedLocation("All Locations");
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      if (div === "all") {
        url.searchParams.delete("division");
      } else {
        url.searchParams.set("division", div);
      }
      window.history.replaceState({}, "", url.toString());
    }
  };

  // Filter & Sort All Jobs Instantly (0ms latency, safe null handling)
  const filteredJobs = useMemo(() => {
    if (!Array.isArray(allJobs)) return [];
    let result = [...allJobs];

    // Division filter (Strict mutual exclusivity)
    if (activeDivision !== "all") {
      if (activeDivision === "india") {
        result = result.filter(
          (j) =>
            j?.division === "india" ||
            (j?.country || "").toLowerCase() === "india" ||
            (j?.jobCode || "").includes("IND")
        );
      } else {
        result = result.filter(
          (j) =>
            j?.division === "global" ||
            (j?.division !== "india" &&
              (j?.country || "").toLowerCase() !== "india" &&
              !(j?.jobCode || "").includes("IND"))
        );
      }
    }

    // 1. Location filter (Canonical & Alias Multi-Match supporting all Indian states & US hubs)
    if (selectedLocation && selectedLocation !== "All Locations") {
      if (selectedLocation === "Remote") {
        result = result.filter(
          (j) => j?.isRemote || (j?.location || "").toLowerCase().includes("remote") || (j?.city || "").toLowerCase().includes("remote")
        );
      } else {
        const stateConfig = ALL_INDIA_STATES.find(
          (s) => s.id.toLowerCase() === selectedLocation.toLowerCase() || s.label.toLowerCase() === selectedLocation.toLowerCase()
        );
        const locLower = selectedLocation.toLowerCase();
        result = result.filter((j) => {
          const locText = `${j?.location || ""} ${j?.city || ""} ${j?.state || ""} ${j?.country || ""} ${j?.title || ""}`.toLowerCase();
          if (selectedLocation === "Across India" || locLower === "across india" || locLower === "india") {
            return j?.division === "india" || (j?.country || "").toLowerCase() === "india";
          }
          if (stateConfig && stateConfig.match && stateConfig.match.length > 0) {
            return stateConfig.match.some((m) => locText.includes(m));
          }
          if (locLower.includes("texas") || locLower.includes("dallas")) {
            return locText.includes("texas") || locText.includes("dallas") || locText.includes("flower mound");
          }
          if (locLower.includes("california")) {
            return locText.includes("california");
          }
          if (locLower.includes("united states") || locLower === "us") {
            return (j?.country || "").toLowerCase().includes("united states") || j?.division === "global";
          }
          return locText.includes(locLower);
        });
      }
    }

    // 2. Search query filter (High performance sub-5ms multi-attribute matching)
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      const qClean = q.replace(/[^a-z0-9]/g, "");
      result = result.filter((j) => {
        const titleMatch = (j?.title || "").toLowerCase().includes(q);
        const codeMatch =
          (j?.jobCode || "").toLowerCase().includes(q) ||
          (j?.cleanJobCode || "").toLowerCase().includes(q) ||
          (qClean.length >= 2 &&
            (j?.cleanJobCode || j?.jobCode || "").toLowerCase().replace(/[^a-z0-9]/g, "").includes(qClean));
        const summaryMatch = (j?.summary || "").toLowerCase().includes(q);
        const rawDescMatch = (j?.rawDescription || "").toLowerCase().includes(q);
        const clientMatch = (j?.clientName || "").toLowerCase().includes(q);
        const locMatch = (j?.location || "").toLowerCase().includes(q);
        const deptMatch = (j?.department || "").toLowerCase().includes(q);
        const typeMatch = (j?.jobType || "").toLowerCase().includes(q);
        const skillsMatch = Array.isArray(j?.skills) && j.skills.some((s) => String(s).toLowerCase().includes(q));
        return titleMatch || codeMatch || summaryMatch || rawDescMatch || clientMatch || locMatch || deptMatch || typeMatch || skillsMatch;
      });
    }

    // 3. Sorting (All latest jobs show first down to end)
    if (selectedSort === "recent") {
      result.sort((a, b) => {
        const timeA = getJobSortTimestamp(a);
        const timeB = getJobSortTimestamp(b);
        if (timeB !== timeA) return timeB - timeA;
        const codeA = parseInt(String(a?.jobCode || "").replace(/\D/g, "") || "0", 10);
        const codeB = parseInt(String(b?.jobCode || "").replace(/\D/g, "") || "0", 10);
        return codeB - codeA;
      });
    } else if (selectedSort === "oldest") {
      result.sort((a, b) => {
        const timeA = getJobSortTimestamp(a);
        const timeB = getJobSortTimestamp(b);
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
  }, [allJobs, activeDivision, selectedLocation, searchQuery, selectedSort]);

  const effectivePageSize = pageSize === "all" ? Math.max(1, filteredJobs.length) : Number(pageSize);
  const totalMatched = filteredJobs.length;
  const totalPages = Math.max(1, Math.ceil(totalMatched / effectivePageSize));
  const jobs = useMemo(() => {
    const start = (currentPage - 1) * effectivePageSize;
    return filteredJobs.slice(start, start + effectivePageSize);
  }, [filteredJobs, currentPage, effectivePageSize]);

  // Dynamic, Division-Adaptive & Distinguished Location Groups with live counters
  const locationGroups = useMemo(() => {
    const relevantJobs = allJobs.filter((j) => {
      if (activeDivision === "india") return j?.division === "india" || (j?.country || "").toLowerCase() === "india";
      if (activeDivision === "global") return j?.division === "global" || (j?.division !== "india" && (j?.country || "").toLowerCase() !== "india");
      return true;
    });

    const indiaHubs = [
      { id: "Bengaluru", label: "Bengaluru, Karnataka", match: ["bangalore", "bengaluru"] },
      { id: "Hyderabad", label: "Hyderabad, Telangana", match: ["hyderabad", "telangana"] },
      { id: "Chandigarh", label: "Chandigarh & Mohali", match: ["chandigarh", "mohali", "punjab"] },
      { id: "Pune", label: "Pune, Maharashtra", match: ["pune"] },
      { id: "Delhi NCR", label: "Delhi NCR", match: ["delhi", "gurugram", "gurgaon", "noida"] },
      { id: "Bhubaneswar", label: "Bhubaneswar, Odisha", match: ["bhubaneswar", "odisha"] },
      { id: "Across India", label: "Across India", match: ["india"] },
    ];

    const usHubs = [
      { id: "United States", label: "United States (Nationwide)", match: ["united states", "usa", "us"] },
      { id: "Texas", label: "Texas (Flower Mound / Dallas)", match: ["texas", "dallas", "flower mound"] },
      { id: "California", label: "California", match: ["california"] },
    ];

    const getCount = (matches, isIndia = false, isUs = false) => {
      return relevantJobs.filter((j) => {
        if (isIndia && j?.division !== "india" && (j?.country || "").toLowerCase() === "india") return false;
        if (isUs && (j?.division === "india" || (j?.country || "").toLowerCase() === "india")) return false;
        if (j?.isRemote) return false;
        const text = `${j?.location || ""} ${j?.city || ""} ${j?.state || ""} ${j?.country || ""} ${j?.title || ""}`.toLowerCase();
        return matches.some((m) => text.includes(m));
      }).length;
    };

    const remoteCount = relevantJobs.filter(
      (j) => j?.isRemote || (j?.location || "").toLowerCase().includes("remote") || (j?.city || "").toLowerCase().includes("remote")
    ).length;

    const populatedIndia = ALL_INDIA_STATES.map((state) => ({
      ...state,
      count: state.id === "Across India"
        ? relevantJobs.filter((j) => j?.division === "india" || (j?.country || "").toLowerCase() === "india").length
        : getCount(state.match, true, false),
    }));

    const populatedUs = usHubs
      .map((hub) => ({ ...hub, count: getCount(hub.match, false, true) }))
      .filter((hub) => hub.count > 0 || hub.id === "United States");

    return {
      allCount: relevantJobs.length,
      remoteCount,
      india: populatedIndia,
      us: populatedUs,
    };
  }, [allJobs, activeDivision]);

  // Google for Jobs Dynamic Schema.org structured data generator
  const dynamicSchema = useMemo(() => {
    const jobPostings = buildJobPostingSchemas(allJobs);
    return getUnifiedSchema([...CAREER_PAGE_SCHEMA, ...jobPostings]);
  }, [allJobs]);

  // Handle incoming hash anchor to smoothly scroll and highlight the exact job card
  useEffect(() => {
    if (typeof window === "undefined" || !filteredJobs.length) return;
    const hash = window.location.hash;
    if (hash && (hash.startsWith("#job-") || hash.startsWith("#JPC-") || hash.toUpperCase().startsWith("#ENFY-IND-"))) {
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
        const targetPage = Math.floor(foundIdx / effectivePageSize) + 1;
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
  }, [filteredJobs, currentPage, effectivePageSize]);

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1);
  };

  const getLocationDisplayLabel = () => {
    if (selectedLocation === "All Locations") {
      if (activeDivision === "india") return "All Locations (India)";
      if (activeDivision === "global") return "All Locations (US & Global)";
      return "All Locations";
    }
    if (selectedLocation === "Remote") return "Remote / Work From Home";
    const inHub = locationGroups?.india?.find((h) => h.id === selectedLocation);
    if (inHub) return inHub.label;
    const usHub = locationGroups?.us?.find((h) => h.id === selectedLocation);
    if (usHub) return usHub.label;
    return selectedLocation;
  };

  const handleLocationChange = (val) => {
    setSelectedLocation(val);
    setCurrentPage(1);
    setIsLocationDropdownOpen(false);
  };

  const handleSortChange = (val) => {
    const value = typeof val === "string" ? val : val?.target?.value || "recent";
    setSelectedSort(value);
    setCurrentPage(1);
    setIsSortDropdownOpen(false);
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

  const scrollToOpenings = () => {
    if (typeof window === "undefined") return;
    const el = document.getElementById("openings-section");
    if (!el) return;

    // 1. GSAP ScrollSmoother (if active on desktop)
    if (window.ScrollSmoother && typeof window.ScrollSmoother.get === "function") {
      const smoother = window.ScrollSmoother.get();
      if (smoother) {
        smoother.scrollTo(el, true, "top 70px");
        setTimeout(() => {
          if (smoother.refresh) smoother.refresh();
        }, 150);
        return;
      }
    }

    // 2. Direct window.scrollTo calculation with sticky header offset
    const navOffset = 80;
    const elementPosition = el.getBoundingClientRect().top;
    const offsetPosition = elementPosition + (window.pageYOffset || document.documentElement.scrollTop || 0) - navOffset;

    window.scrollTo({
      top: Math.max(0, offsetPosition),
      behavior: "smooth",
    });

    // 3. Fallback element scrollIntoView
    try {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    } catch (_) {}
  };

  const handlePageChange = (newPage) => {
    if (newPage < 1 || newPage > totalPages) return;
    setCurrentPage(newPage);
    setTimeout(() => {
      scrollToOpenings();
    }, 40);
  };

  // Sliding window pagination helper (matches enterprise 5-number window)
  const getPageNumbers = (current, total, maxVisible = 5) => {
    if (total <= 1) return [1];
    if (total <= maxVisible) {
      return Array.from({ length: total }, (_, i) => i + 1);
    }
    const half = Math.floor(maxVisible / 2);
    let start = current - half;
    let end = current + half;

    if (start < 1) {
      start = 1;
      end = maxVisible;
    } else if (end > total) {
      end = total;
      start = total - maxVisible + 1;
    }

    const pages = [];
    for (let i = start; i <= end; i++) {
      pages.push(i);
    }
    return pages;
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

  const handleSwitchTrack = (targetTrack) => {
    if (targetTrack === "india") {
      handleOpenApplyModal({
        title: "General Talent Pool / Open Consideration (India)",
        jobCode: "ENFY-IND-GEN",
        division: "india",
        country: "India",
        location: "Bengaluru, Hyderabad, Pune & Pan-India",
        summary:
          "General candidate profile submission for upcoming India domestic positions across software engineering, cloud, data, and IT consulting.",
      });
    } else {
      handleOpenApplyModal({
        title: "General Talent Pool / Open Consideration (US & Global)",
        jobCode: "GEN-POOL",
        division: "global",
        country: "United States",
        location: "United States & Global",
        summary:
          "General candidate profile submission for upcoming US and Global positions.",
      });
    }
  };

  const handleCloseModal = () => {
    setSelectedJob(null);
    setShowApplyModal(false);
  };

  return (
    <div style={{ backgroundColor: "#f8fafc", color: "#0f172a", minHeight: "100vh", fontFamily: "var(--tj-ff-body, 'Mona Sans', sans-serif)" }}>
      <SchemaMarkup schema={dynamicSchema} />
      <Header />
      <div id="smooth-wrapper">
        <div id="smooth-content">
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
                    <div style={{ fontSize: "24px", fontWeight: 800, color: "#c084fc", lineHeight: 1 }}>{allJobs.length || 100}</div>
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
                    onClick={() => setShowResumeTrackModal(true)}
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
                  <div
                    style={{
                      width: "36px",
                      height: "36px",
                      borderRadius: "10px",
                      background: "rgba(59,130,246,0.18)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <i className="fa-regular fa-rocket-launch" style={{ fontSize: "17px", color: "#38bdf8" }}></i>
                  </div>
                  <div>
                    <div style={{ fontSize: "12.5px", fontWeight: 700, color: "#ffffff", fontFamily: "var(--tj-ff-heading, 'Mona Sans', sans-serif)" }}>Enfycon Talent Hub</div>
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
                  <div
                    style={{
                      width: "36px",
                      height: "36px",
                      borderRadius: "10px",
                      background: "rgba(16,185,129,0.18)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <i className="fa-regular fa-briefcase" style={{ fontSize: "17px", color: "#34d399" }}></i>
                  </div>
                  <div>
                    <div style={{ fontSize: "12.5px", fontWeight: 700, color: "#ffffff", fontFamily: "var(--tj-ff-heading, 'Mona Sans', sans-serif)" }}>US &amp; India Roles</div>
                    <div style={{ fontSize: "11px", color: "#94a3b8" }}>Domestic &amp; Global Enterprise Positions</div>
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
                        margin: "0 auto 14px",
                      }}
                    >
                      <i className={s.iconClass} style={{ color: s.color, fontSize: "20px" }}></i>
                    </div>
                    <h3 style={{ fontSize: "14px", fontWeight: 700, color: "#0f172a", marginBottom: "8px", lineHeight: 1.3, fontFamily: "var(--tj-ff-heading, 'Mona Sans', sans-serif)" }}>
                      {s.title}
                    </h3>
                    <p style={{ fontSize: "12px", color: "#64748b", lineHeight: 1.6, margin: 0, fontFamily: "var(--tj-ff-body, 'Mona Sans', sans-serif)" }}>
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
              <span style={{ fontSize: "13.5px", color: "#64748b", display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "8px", flexWrap: "wrap", fontFamily: "var(--tj-ff-body, 'Mona Sans', sans-serif)" }}>
                <i className="fa-regular fa-clock" style={{ color: "#0284c7", fontSize: "15px" }}></i>
                <span><strong style={{ color: "#0f172a" }}>Average Response SLA:</strong> Candidate requisitions are reviewed within <strong style={{ color: "#0284c7" }}>24–48 hours</strong> by Enfycon talent specialists.</span>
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
                  fontFamily: "var(--tj-ff-body, 'Mona Sans', sans-serif)",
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
                  fontFamily: "var(--tj-ff-heading, 'Mona Sans', sans-serif)",
                }}
              >
                Why Build Your Career at Enfycon?
              </h2>
              <p style={{ fontSize: "15px", color: "#64748b", maxWidth: "540px", margin: "0 auto", fontFamily: "var(--tj-ff-body, 'Mona Sans', sans-serif)" }}>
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
                  <div
                    style={{
                      width: "48px",
                      height: "48px",
                      borderRadius: "12px",
                      background: "#f0f9ff",
                      border: "1px solid #e0f2fe",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      marginBottom: "16px",
                    }}
                  >
                    <i className={perk.iconClass} style={{ fontSize: "20px", color: "#0284c7" }}></i>
                  </div>
                  <h3 style={{ fontSize: "17px", fontWeight: 700, color: "#0f172a", margin: "0 0 8px 0", fontFamily: "var(--tj-ff-heading, 'Mona Sans', sans-serif)" }}>
                    {perk.title}
                  </h3>
                  <p style={{ fontSize: "13.5px", color: "#64748b", lineHeight: 1.6, margin: 0, fontFamily: "var(--tj-ff-body, 'Mona Sans', sans-serif)" }}>
                    {perk.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>


        {/* ── 4. CURRENT OPENINGS FILTER & JOBS LIST ── */}
        <section id="openings-section" style={{ padding: "70px 0 100px", background: "#ffffff", scrollMarginTop: "90px" }}>
          <div className="container" style={{ maxWidth: "1160px", margin: "0 auto", padding: "0 20px" }}>
            
            <div style={{ marginBottom: "28px", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "16px" }}>
              <div>
                <span style={{ fontSize: "12px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "#0284c7", display: "block", marginBottom: "6px" }}>
                  Opportunities
                </span>
                <h2
                  className="openings-heading-responsive"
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
              className="filter-console-box"
              style={{
                backgroundColor: "#f8fafc",
                border: "1px solid #e2e8f0",
                borderRadius: "18px",
                padding: "22px 26px",
                boxShadow: "0 8px 24px -10px rgba(0, 0, 0, 0.04)",
                marginBottom: "36px",
              }}
            >
              {/* Division Segment Pill Switcher */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  flexWrap: "wrap",
                  marginBottom: "20px",
                  paddingBottom: "18px",
                  borderBottom: "1px solid #e2e8f0",
                }}
              >
                <div style={{ fontSize: "12px", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.06em", marginRight: "4px" }}>
                  Select Division:
                </div>

                <button
                  type="button"
                  onClick={() => handleDivisionChange("all")}
                  style={{
                    padding: "8px 18px",
                    borderRadius: "999px",
                    fontSize: "13px",
                    fontWeight: 700,
                    cursor: "pointer",
                    border: activeDivision === "all" ? "1.5px solid #0284c7" : "1px solid #cbd5e1",
                    background: activeDivision === "all" ? "linear-gradient(135deg, #0284c7 0%, #2563eb 100%)" : "#ffffff",
                    color: activeDivision === "all" ? "#ffffff" : "#334155",
                    boxShadow: activeDivision === "all" ? "0 4px 14px rgba(37,99,235,0.25)" : "none",
                    fontFamily: "var(--tj-ff-body, 'Mona Sans', sans-serif)",
                    transition: "all 0.2s ease",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                  }}
                >
                  <span>All Openings</span>
                  <span
                    style={{
                      background: activeDivision === "all" ? "rgba(255,255,255,0.25)" : "#f1f5f9",
                      color: activeDivision === "all" ? "#ffffff" : "#64748b",
                      padding: "2px 8px",
                      borderRadius: "999px",
                      fontSize: "11px",
                      fontWeight: 800,
                    }}
                  >
                    {counts.all || allJobs.length}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => handleDivisionChange("india")}
                  style={{
                    padding: "8px 18px",
                    borderRadius: "999px",
                    fontSize: "13px",
                    fontWeight: 700,
                    cursor: "pointer",
                    border: activeDivision === "india" ? "1.5px solid rgb(14, 14, 41)" : "1px solid #cbd5e1",
                    background: activeDivision === "india" ? "linear-gradient(135deg, rgb(14, 14, 41) 0%, #1e1e4a 100%)" : "#ffffff",
                    color: activeDivision === "india" ? "#ffffff" : "#334155",
                    boxShadow: activeDivision === "india" ? "0 4px 14px rgba(14, 14, 41, 0.35)" : "none",
                    fontFamily: "var(--tj-ff-body, 'Mona Sans', sans-serif)",
                    transition: "all 0.2s ease",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                  }}
                >
                  <span>India Roles</span>
                  <span
                    style={{
                      background: activeDivision === "india" ? "rgba(255,255,255,0.22)" : "#f1f5f9",
                      color: activeDivision === "india" ? "#ffffff" : "rgb(14, 14, 41)",
                      padding: "2px 8px",
                      borderRadius: "999px",
                      fontSize: "11px",
                      fontWeight: 800,
                    }}
                  >
                    {counts.india || allJobs.filter((j) => j.division === "india").length}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => handleDivisionChange("global")}
                  style={{
                    padding: "8px 18px",
                    borderRadius: "999px",
                    fontSize: "13px",
                    fontWeight: 700,
                    cursor: "pointer",
                    border: activeDivision === "global" ? "1.5px solid #1e293b" : "1px solid #cbd5e1",
                    background: activeDivision === "global" ? "linear-gradient(135deg, #1e293b 0%, #0f172a 100%)" : "#ffffff",
                    color: activeDivision === "global" ? "#ffffff" : "#334155",
                    boxShadow: activeDivision === "global" ? "0 4px 14px rgba(15,23,42,0.25)" : "none",
                    fontFamily: "var(--tj-ff-body, 'Mona Sans', sans-serif)",
                    transition: "all 0.2s ease",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                  }}
                >
                  <span>US & Global Roles</span>
                  <span
                    style={{
                      background: activeDivision === "global" ? "rgba(255,255,255,0.25)" : "#f1f5f9",
                      color: activeDivision === "global" ? "#ffffff" : "#64748b",
                      padding: "2px 8px",
                      borderRadius: "999px",
                      fontSize: "11px",
                      fontWeight: 800,
                    }}
                  >
                    {counts.global || allJobs.filter((j) => j.division === "global" || j.division !== "india").length}
                  </span>
                </button>

                {/* Instant Live Sync Button */}
                <button
                  type="button"
                  onClick={() => loadAllJobs(0, true)}
                  disabled={isSyncing}
                  title="Check and sync live job openings directly from ATS"
                  style={{
                    marginLeft: "auto",
                    padding: "8px 16px",
                    borderRadius: "999px",
                    fontSize: "12.5px",
                    fontWeight: 600,
                    cursor: isSyncing ? "wait" : "pointer",
                    border: "1px solid #cbd5e1",
                    background: "#ffffff",
                    color: isSyncing ? "#0284c7" : "#475569",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "7px",
                    boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
                    transition: "all 0.2s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "#0284c7";
                    e.currentTarget.style.color = "#0284c7";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "#cbd5e1";
                    e.currentTarget.style.color = isSyncing ? "#0284c7" : "#475569";
                  }}
                >
                  <i
                    className={`fa-solid fa-arrows-rotate ${isSyncing ? "fa-spin" : ""}`}
                    style={{ fontSize: "12px", color: isSyncing ? "#0284c7" : "#64748b" }}
                  />
                  <span>{isSyncing ? "Syncing Openings..." : "Sync Openings"}</span>
                </button>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1.8fr 1fr 1.2fr",
                  gap: "16px",
                  marginBottom: "0",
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
                      fontFamily: "var(--tj-ff-body, 'Mona Sans', sans-serif)",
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

                {/* Custom Corporate Location Dropdown */}
                <div ref={locationDropdownRef} style={{ position: "relative" }}>
                  <button
                    type="button"
                    onClick={() => {
                      setIsLocationDropdownOpen(!isLocationDropdownOpen);
                      setIsSortDropdownOpen(false);
                    }}
                    style={{
                      width: "100%",
                      padding: "13px 38px 13px 44px",
                      borderRadius: "12px",
                      backgroundColor: "#ffffff",
                      border: isLocationDropdownOpen ? "1.5px solid #0284c7" : "1px solid #cbd5e1",
                      boxShadow: isLocationDropdownOpen ? "0 0 0 3px rgba(2,132,199,0.12)" : "none",
                      color: selectedLocation === "All Locations" ? "#64748b" : "#0f172a",
                      fontSize: "14px",
                      fontFamily: "var(--tj-ff-body, 'Mona Sans', sans-serif)",
                      textAlign: "left",
                      cursor: "pointer",
                      fontWeight: selectedLocation === "All Locations" ? 500 : 700,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      transition: "all 0.2s ease",
                    }}
                  >
                    <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {getLocationDisplayLabel()}
                    </span>
                  </button>
                  <i
                    className="fa-regular fa-location-dot"
                    style={{
                      position: "absolute",
                      left: "18px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      color: selectedLocation === "All Locations" ? "#94a3b8" : "#0284c7",
                      fontSize: "15px",
                      pointerEvents: "none",
                    }}
                  />
                  <i
                    className="fa-regular fa-chevron-down"
                    style={{
                      position: "absolute",
                      right: "16px",
                      top: "50%",
                      transform: isLocationDropdownOpen ? "translateY(-50%) rotate(180deg)" : "translateY(-50%)",
                      color: "#94a3b8",
                      fontSize: "12px",
                      pointerEvents: "none",
                      transition: "transform 0.2s ease",
                    }}
                  />

                  {isLocationDropdownOpen && (
                    <div
                      style={{
                        position: "absolute",
                        top: "calc(100% + 6px)",
                        left: 0,
                        right: 0,
                        backgroundColor: "#ffffff",
                        borderRadius: "14px",
                        border: "1px solid #cbd5e1",
                        boxShadow: "0 14px 35px -6px rgba(15, 23, 42, 0.16)",
                        zIndex: 50,
                        maxHeight: "360px",
                        overflowY: "auto",
                        padding: "8px",
                        fontFamily: "var(--tj-ff-body, 'Mona Sans', sans-serif)",
                      }}
                    >
                      {activeDivision === "india" ? (
                        <>
                          <div style={{ padding: "8px 12px 4px", fontSize: "11px", fontWeight: 800, color: "rgb(14, 14, 41)", letterSpacing: "0.08em", textTransform: "uppercase" }}>
                            All States &amp; Tech Hubs of India
                          </div>
                          {[
                            { id: "All Locations", label: "All Locations (India)" },
                            { id: "Remote", label: "Remote / Work From Home" },
                            ...locationGroups.india,
                          ].map((item) => (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => handleLocationChange(item.id)}
                              style={{
                                width: "100%",
                                textAlign: "left",
                                padding: "9px 12px",
                                borderRadius: "8px",
                                border: "none",
                                background: selectedLocation === item.id ? "rgb(14, 14, 41)" : "transparent",
                                color: selectedLocation === item.id ? "#ffffff" : "#334155",
                                fontSize: "13.5px",
                                fontWeight: selectedLocation === item.id ? 700 : 500,
                                cursor: "pointer",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                fontFamily: "var(--tj-ff-body, 'Mona Sans', sans-serif)",
                                transition: "background-color 0.15s ease",
                              }}
                              onMouseEnter={(e) => {
                                if (selectedLocation !== item.id) e.currentTarget.style.backgroundColor = "#f8fafc";
                              }}
                              onMouseLeave={(e) => {
                                if (selectedLocation !== item.id) e.currentTarget.style.backgroundColor = "transparent";
                              }}
                            >
                              <span>{item.label}</span>
                              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                                {item.count > 0 && item.id !== "All Locations" && (
                                  <span
                                    style={{
                                      fontSize: "11px",
                                      fontWeight: 700,
                                      padding: "2px 7px",
                                      borderRadius: "999px",
                                      background: selectedLocation === item.id ? "rgba(255,255,255,0.22)" : "#f1f5f9",
                                      color: selectedLocation === item.id ? "#ffffff" : "rgb(14, 14, 41)",
                                    }}
                                  >
                                    {item.count}
                                  </span>
                                )}
                                {selectedLocation === item.id && (
                                  <i className="fa-solid fa-check" style={{ color: "#ffffff", fontSize: "12px" }}></i>
                                )}
                              </div>
                            </button>
                          ))}
                        </>
                      ) : activeDivision === "global" ? (
                        <>
                          <div style={{ padding: "8px 12px 4px", fontSize: "11px", fontWeight: 800, color: "#2563eb", letterSpacing: "0.08em", textTransform: "uppercase" }}>
                            US Tech Hubs &amp; Regions
                          </div>
                          {[
                            { id: "All Locations", label: "All Locations (US & Global)" },
                            { id: "Remote", label: "Remote / US Nationwide" },
                            ...locationGroups.us,
                          ].map((item) => (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => handleLocationChange(item.id)}
                              style={{
                                width: "100%",
                                textAlign: "left",
                                padding: "9px 12px",
                                borderRadius: "8px",
                                border: "none",
                                background: selectedLocation === item.id ? "#eff6ff" : "transparent",
                                color: selectedLocation === item.id ? "#1e40af" : "#334155",
                                fontSize: "13.5px",
                                fontWeight: selectedLocation === item.id ? 700 : 500,
                                cursor: "pointer",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                fontFamily: "var(--tj-ff-body, 'Mona Sans', sans-serif)",
                                transition: "background-color 0.15s ease",
                              }}
                              onMouseEnter={(e) => {
                                if (selectedLocation !== item.id) e.currentTarget.style.backgroundColor = "#f8fafc";
                              }}
                              onMouseLeave={(e) => {
                                if (selectedLocation !== item.id) e.currentTarget.style.backgroundColor = "transparent";
                              }}
                            >
                              <span>{item.label}</span>
                              {selectedLocation === item.id && (
                                <i className="fa-solid fa-check" style={{ color: "#2563eb", fontSize: "12px" }}></i>
                              )}
                            </button>
                          ))}
                        </>
                      ) : (
                        <>
                          {[
                            { id: "All Locations", label: "All Locations" },
                            { id: "Remote", label: "Remote / Work From Home" },
                          ].map((item) => (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => handleLocationChange(item.id)}
                              style={{
                                width: "100%",
                                textAlign: "left",
                                padding: "9px 12px",
                                borderRadius: "8px",
                                border: "none",
                                background: selectedLocation === item.id ? "#f1f5f9" : "transparent",
                                color: selectedLocation === item.id ? "#0f172a" : "#334155",
                                fontSize: "13.5px",
                                fontWeight: selectedLocation === item.id ? 700 : 500,
                                cursor: "pointer",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                fontFamily: "var(--tj-ff-body, 'Mona Sans', sans-serif)",
                              }}
                            >
                              <span>{item.label}</span>
                              {selectedLocation === item.id && (
                                <i className="fa-solid fa-check" style={{ color: "#0284c7", fontSize: "12px" }}></i>
                              )}
                            </button>
                          ))}

                          <div style={{ padding: "10px 12px 4px", fontSize: "11px", fontWeight: 800, color: "rgb(14, 14, 41)", letterSpacing: "0.08em", textTransform: "uppercase", borderTop: "1px solid #f1f5f9", marginTop: "4px" }}>
                            India Roles (States &amp; Hubs)
                          </div>
                          {locationGroups.india.map((item) => (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => handleLocationChange(item.id)}
                              style={{
                                width: "100%",
                                textAlign: "left",
                                padding: "8px 12px",
                                borderRadius: "8px",
                                border: "none",
                                background: selectedLocation === item.id ? "rgb(14, 14, 41)" : "transparent",
                                color: selectedLocation === item.id ? "#ffffff" : "#334155",
                                fontSize: "13.5px",
                                fontWeight: selectedLocation === item.id ? 700 : 500,
                                cursor: "pointer",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                fontFamily: "var(--tj-ff-body, 'Mona Sans', sans-serif)",
                              }}
                              onMouseEnter={(e) => {
                                if (selectedLocation !== item.id) e.currentTarget.style.backgroundColor = "#f8fafc";
                              }}
                              onMouseLeave={(e) => {
                                if (selectedLocation !== item.id) e.currentTarget.style.backgroundColor = "transparent";
                              }}
                            >
                              <span>{item.label}</span>
                              {selectedLocation === item.id && (
                                <i className="fa-solid fa-check" style={{ color: "#ffffff", fontSize: "12px" }}></i>
                              )}
                            </button>
                          ))}

                          <div style={{ padding: "10px 12px 4px", fontSize: "11px", fontWeight: 800, color: "#2563eb", letterSpacing: "0.08em", textTransform: "uppercase", borderTop: "1px solid #f1f5f9", marginTop: "6px" }}>
                            US &amp; Global Roles
                          </div>
                          {locationGroups.us.map((item) => (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => handleLocationChange(item.id)}
                              style={{
                                width: "100%",
                                textAlign: "left",
                                padding: "8px 12px",
                                borderRadius: "8px",
                                border: "none",
                                background: selectedLocation === item.id ? "#eff6ff" : "transparent",
                                color: selectedLocation === item.id ? "#1e40af" : "#334155",
                                fontSize: "13.5px",
                                fontWeight: selectedLocation === item.id ? 700 : 500,
                                cursor: "pointer",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                fontFamily: "var(--tj-ff-body, 'Mona Sans', sans-serif)",
                              }}
                              onMouseEnter={(e) => {
                                if (selectedLocation !== item.id) e.currentTarget.style.backgroundColor = "#f8fafc";
                              }}
                              onMouseLeave={(e) => {
                                if (selectedLocation !== item.id) e.currentTarget.style.backgroundColor = "transparent";
                              }}
                            >
                              <span>{item.label}</span>
                              {selectedLocation === item.id && (
                                <i className="fa-solid fa-check" style={{ color: "#2563eb", fontSize: "12px" }}></i>
                              )}
                            </button>
                          ))}
                        </>
                      )}
                    </div>
                  )}
                </div>

                {/* Custom Corporate Sort Dropdown */}
                <div ref={sortDropdownRef} style={{ position: "relative" }}>
                  <button
                    type="button"
                    onClick={() => {
                      setIsSortDropdownOpen(!isSortDropdownOpen);
                      setIsLocationDropdownOpen(false);
                    }}
                    style={{
                      width: "100%",
                      padding: "13px 38px 13px 44px",
                      borderRadius: "12px",
                      backgroundColor: "#ffffff",
                      border: isSortDropdownOpen ? "1.5px solid #0284c7" : "1px solid #cbd5e1",
                      boxShadow: isSortDropdownOpen ? "0 0 0 3px rgba(2,132,199,0.12)" : "none",
                      color: "#0f172a",
                      fontSize: "14px",
                      fontFamily: "var(--tj-ff-body, 'Mona Sans', sans-serif)",
                      textAlign: "left",
                      cursor: "pointer",
                      fontWeight: 600,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      transition: "all 0.2s ease",
                    }}
                  >
                    <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      Sort: {SORT_OPTIONS.find((s) => s.value === selectedSort)?.label || "Most Recent"}
                    </span>
                  </button>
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
                  <i
                    className="fa-regular fa-chevron-down"
                    style={{
                      position: "absolute",
                      right: "16px",
                      top: "50%",
                      transform: isSortDropdownOpen ? "translateY(-50%) rotate(180deg)" : "translateY(-50%)",
                      color: "#94a3b8",
                      fontSize: "12px",
                      pointerEvents: "none",
                      transition: "transform 0.2s ease",
                    }}
                  />

                  {isSortDropdownOpen && (
                    <div
                      style={{
                        position: "absolute",
                        top: "calc(100% + 6px)",
                        left: 0,
                        right: 0,
                        backgroundColor: "#ffffff",
                        borderRadius: "14px",
                        border: "1px solid #cbd5e1",
                        boxShadow: "0 14px 35px -6px rgba(15, 23, 42, 0.16)",
                        zIndex: 50,
                        maxHeight: "360px",
                        overflowY: "auto",
                        padding: "8px",
                        fontFamily: "var(--tj-ff-body, 'Mona Sans', sans-serif)",
                      }}
                    >
                      {SORT_OPTIONS.map((opt) => (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => handleSortChange(opt.value)}
                          style={{
                            width: "100%",
                            textAlign: "left",
                            padding: "9px 12px",
                            borderRadius: "8px",
                            border: "none",
                            background: selectedSort === opt.value ? "#eff6ff" : "transparent",
                            color: selectedSort === opt.value ? "#1d4ed8" : "#334155",
                            fontSize: "13.5px",
                            fontWeight: selectedSort === opt.value ? 700 : 500,
                            cursor: "pointer",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            fontFamily: "var(--tj-ff-body, 'Mona Sans', sans-serif)",
                            transition: "background-color 0.15s ease",
                          }}
                          onMouseEnter={(e) => {
                            if (selectedSort !== opt.value) e.currentTarget.style.backgroundColor = "#f8fafc";
                          }}
                          onMouseLeave={(e) => {
                            if (selectedSort !== opt.value) e.currentTarget.style.backgroundColor = "transparent";
                          }}
                        >
                          <span>{opt.label}</span>
                          {selectedSort === opt.value && (
                            <i className="fa-solid fa-check" style={{ color: "#2563eb", fontSize: "12px" }}></i>
                          )}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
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
                  fontFamily: "var(--tj-ff-body, 'Mona Sans', sans-serif)",
                }}
              >
                <div style={{ width: "64px", height: "64px", borderRadius: "50%", background: "#fee2e2", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
                  <i className="fa-regular fa-triangle-exclamation" style={{ fontSize: "26px", color: "#dc2626" }}></i>
                </div>
                <h3 style={{ fontSize: "19px", color: "#991b1b", fontWeight: 700, marginBottom: "8px", fontFamily: "var(--tj-ff-heading, 'Mona Sans', sans-serif)" }}>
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
                    fontFamily: "var(--tj-ff-heading, 'Mona Sans', sans-serif)",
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
                  fontFamily: "var(--tj-ff-body, 'Mona Sans', sans-serif)",
                }}
              >
                <div style={{ width: "64px", height: "64px", borderRadius: "50%", background: "#f1f5f9", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
                  <i className="fa-regular fa-magnifying-glass" style={{ fontSize: "26px", color: "#64748b" }}></i>
                </div>
                <h3 style={{ fontSize: "20px", color: "#0f172a", fontWeight: 700, marginBottom: "8px", fontFamily: "var(--tj-ff-heading, 'Mona Sans', sans-serif)" }}>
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
                    fontFamily: "var(--tj-ff-heading, 'Mona Sans', sans-serif)",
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
                        {job.title?.toLowerCase().includes("engineer") || job.title?.toLowerCase().includes("developer") ? (
                          <i className="fa-regular fa-code" style={{ fontSize: "19px", color: "#0284c7" }}></i>
                        ) : job.title?.toLowerCase().includes("recruiter") || job.title?.toLowerCase().includes("talent") ? (
                          <i className="fa-regular fa-user-tie" style={{ fontSize: "19px", color: "#8b5cf6" }}></i>
                        ) : job.title?.toLowerCase().includes("manager") || job.title?.toLowerCase().includes("lead") ? (
                          <i className="fa-regular fa-briefcase" style={{ fontSize: "19px", color: "#059669" }}></i>
                        ) : job.title?.toLowerCase().includes("data") || job.title?.toLowerCase().includes("cloud") ? (
                          <i className="fa-regular fa-cloud" style={{ fontSize: "19px", color: "#0ea5e9" }}></i>
                        ) : (
                          <i className="fa-regular fa-building" style={{ fontSize: "19px", color: "#475569" }}></i>
                        )}
                      </div>

                      <div style={{ flex: 1 }}>
                        {/* Division & Job Code Badges */}
                        <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap", marginBottom: "8px" }}>
                          {job.division === "india" ? (
                            <span
                              style={{
                                fontSize: "11px",
                                fontWeight: 700,
                                textTransform: "uppercase",
                                letterSpacing: "0.06em",
                                color: "rgb(14, 14, 41)",
                                background: "#f8fafc",
                                border: "1px solid #cbd5e1",
                                padding: "3px 10px",
                                borderRadius: "6px",
                                display: "inline-flex",
                                alignItems: "center",
                                gap: "6px",
                                fontFamily: "var(--tj-ff-body, 'Mona Sans', sans-serif)",
                              }}
                            >
                              <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "rgb(14, 14, 41)" }}></span>
                              India Roles
                            </span>
                          ) : (
                            <span
                              style={{
                                fontSize: "11px",
                                fontWeight: 700,
                                textTransform: "uppercase",
                                letterSpacing: "0.06em",
                                color: "#1e40af",
                                background: "#eff6ff",
                                border: "1px solid #bfdbfe",
                                padding: "3px 10px",
                                borderRadius: "6px",
                                display: "inline-flex",
                                alignItems: "center",
                                gap: "6px",
                                fontFamily: "var(--tj-ff-body, 'Mona Sans', sans-serif)",
                              }}
                            >
                              <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#2563eb" }}></span>
                              US &amp; Global Roles
                            </span>
                          )}

                          <span
                            style={{
                              fontSize: "11px",
                              fontWeight: 700,
                              color: "#64748b",
                              background: "#f8fafc",
                              border: "1px solid #e2e8f0",
                              padding: "3px 8px",
                              borderRadius: "6px",
                            }}
                          >
                            {job.jobCode || job.cleanJobCode}
                          </span>

                          {job.salaryRange && (
                            <span
                              style={{
                                fontSize: "11px",
                                fontWeight: 700,
                                color: job.division === "india" ? "rgb(14, 14, 41)" : "#1e40af",
                                background: job.division === "india" ? "#f8fafc" : "#eff6ff",
                                border: job.division === "india" ? "1px solid #cbd5e1" : "1px solid #bfdbfe",
                                padding: "3px 8px",
                                borderRadius: "6px",
                                display: "inline-flex",
                                alignItems: "center",
                                gap: "4px",
                                fontFamily: "var(--tj-ff-body, 'Mona Sans', sans-serif)",
                              }}
                            >
                              <i className={job.division === "india" ? "fa-regular fa-indian-rupee-sign" : "fa-regular fa-dollar-sign"} style={{ fontSize: "11px" }}></i>
                              <span>{job.salaryRange}</span>
                            </span>
                          )}

                          {job.noticePeriod && (
                            <span
                              style={{
                                fontSize: "11px",
                                fontWeight: 600,
                                color: "#0284c7",
                                background: "#f0f9ff",
                                border: "1px solid #bae6fd",
                                padding: "3px 8px",
                                borderRadius: "6px",
                                display: "inline-flex",
                                alignItems: "center",
                                gap: "4px",
                                fontFamily: "var(--tj-ff-body, 'Mona Sans', sans-serif)",
                              }}
                            >
                              <i className="fa-regular fa-clock" style={{ fontSize: "11px" }}></i>
                              <span>{job.noticePeriod}</span>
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
                            fontFamily: "var(--tj-ff-heading, 'Mona Sans', sans-serif)",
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

                    {/* Right Column: Dual Action Buttons (View Details + Apply Now) */}
                    <div style={{ flexShrink: 0, display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }} className="job-action-buttons">
                      <button
                        type="button"
                        onClick={() => handleOpenViewDetails(job)}
                        style={{
                          background: "#ffffff",
                          color: "#334155",
                          border: "1px solid #cbd5e1",
                          borderRadius: "10px",
                          padding: "11px 20px",
                          fontSize: "14px",
                          fontWeight: 600,
                          cursor: "pointer",
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "6px",
                          transition: "all 0.15s ease",
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.borderColor = "#94a3b8";
                          e.currentTarget.style.backgroundColor = "#f8fafc";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.borderColor = "#cbd5e1";
                          e.currentTarget.style.backgroundColor = "#ffffff";
                        }}
                      >
                        <i className="fa-regular fa-file-lines" style={{ fontSize: "13px", color: "#64748b" }}></i>
                        <span>View Details</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleOpenApplyModal(job)}
                        style={{
                          background: job.division === "india"
                            ? "linear-gradient(135deg, rgb(14, 14, 41) 0%, #1e1e4a 100%)"
                            : "linear-gradient(135deg, #0284c7 0%, #2563eb 100%)",
                          color: "#ffffff",
                          border: "none",
                          borderRadius: "10px",
                          padding: "11px 26px",
                          fontSize: "14px",
                          fontWeight: 700,
                          cursor: "pointer",
                          boxShadow: job.division === "india"
                            ? "0 4px 12px rgba(14, 14, 41, 0.3)"
                            : "0 4px 12px rgba(37,99,235,0.25)",
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "8px",
                          fontFamily: "var(--tj-ff-heading, 'Mona Sans', sans-serif)",
                          transition: "all 0.2s ease",
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.transform = "translateY(-1px)";
                          e.currentTarget.style.boxShadow = job.division === "india"
                            ? "0 6px 18px rgba(14, 14, 41, 0.45)"
                            : "0 6px 18px rgba(37,99,235,0.4)";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.transform = "translateY(0)";
                          e.currentTarget.style.boxShadow = job.division === "india"
                            ? "0 4px 12px rgba(14, 14, 41, 0.3)"
                            : "0 4px 12px rgba(37,99,235,0.25)";
                        }}
                      >
                        <span>{job.division === "india" ? "Apply for India Role" : "Easy Apply (US)"}</span>
                        <i className="fa-regular fa-arrow-right" style={{ fontSize: "11px" }}></i>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Enterprise Pagination Bar matching user reference */}
            {filteredJobs.length > 0 && (
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: "16px",
                  marginTop: "32px",
                  padding: "16px 24px",
                  background: "#ffffff",
                  borderRadius: "14px",
                  border: "1px solid #e2e8f0",
                  boxShadow: "0 2px 8px -2px rgba(0, 0, 0, 0.04)",
                  fontFamily: "var(--tj-ff-body, 'Mona Sans', sans-serif)",
                }}
              >
                {/* Left Side: Showing Counter & Per-Page Controls */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "16px",
                    flexWrap: "wrap",
                  }}
                >
                  <div style={{ fontSize: "14px", color: "#64748b" }}>
                    Showing{" "}
                    <span style={{ color: "#0f172a", fontWeight: 600 }}>
                      {`${(currentPage - 1) * effectivePageSize + 1}–${Math.min(
                        currentPage * effectivePageSize,
                        filteredJobs.length
                      )}`}
                    </span>{" "}
                    of{" "}
                    <span style={{ color: "#0f172a", fontWeight: 600 }}>
                      {filteredJobs.length}
                    </span>
                    {activeDivision === "india" ? (
                      <span style={{ color: "rgb(14, 14, 41)", fontWeight: 600, marginLeft: "4px" }}> (India Roles)</span>
                    ) : activeDivision === "global" ? (
                      <span style={{ color: "#2563eb", fontWeight: 600, marginLeft: "4px" }}> (US &amp; Global Roles)</span>
                    ) : null}
                  </div>

                  <div
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                      paddingLeft: "16px",
                      borderLeft: "1px solid #e2e8f0",
                    }}
                  >
                    <span style={{ fontSize: "12.5px", fontWeight: 500, color: "#94a3b8" }}>Per page:</span>
                    {[10, 25, 50, "all"].map((size) => (
                      <button
                        key={size}
                        type="button"
                        onClick={() => {
                          setPageSize(size);
                          setCurrentPage(1);
                          setTimeout(() => scrollToOpenings(), 40);
                        }}
                        style={{
                          padding: "4px 10px",
                          borderRadius: "6px",
                          fontSize: "12px",
                          fontWeight: pageSize === size ? 700 : 500,
                          cursor: "pointer",
                          border: pageSize === size ? "1px solid #1d4ed8" : "1px solid #e2e8f0",
                          background: pageSize === size ? "#1d4ed8" : "#ffffff",
                          color: pageSize === size ? "#ffffff" : "#64748b",
                          transition: "all 0.15s ease",
                        }}
                      >
                        {size === "all" ? "All" : size}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Right Side: Numbered Pagination with Sliding Window */}
                {totalPages > 1 && (
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                      flexWrap: "wrap",
                    }}
                  >
                    {/* Previous Button */}
                    <button
                      type="button"
                      onClick={() => handlePageChange(currentPage - 1)}
                      disabled={currentPage === 1}
                      aria-label="Previous page"
                      style={{
                        width: "38px",
                        height: "38px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        borderRadius: "8px",
                        border: "1px solid #e2e8f0",
                        background: currentPage === 1 ? "#f8fafc" : "#ffffff",
                        color: currentPage === 1 ? "#cbd5e1" : "#334155",
                        cursor: currentPage === 1 ? "not-allowed" : "pointer",
                        transition: "all 0.15s ease",
                        opacity: currentPage === 1 ? 0.6 : 1,
                      }}
                    >
                      <svg
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="15 18 9 12 15 6"></polyline>
                      </svg>
                    </button>

                    {/* Sliding Window Numbered Buttons (e.g., 3, 4, 5, 6, 7) */}
                    {getPageNumbers(currentPage, totalPages, 5).map((page) => {
                      const isActive = page === currentPage;
                      return (
                        <button
                          key={page}
                          type="button"
                          onClick={() => handlePageChange(page)}
                          aria-label={`Page ${page}`}
                          aria-current={isActive ? "page" : undefined}
                          style={{
                            minWidth: "38px",
                            height: "38px",
                            padding: "0 10px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            borderRadius: "8px",
                            border: isActive ? "1px solid #1d4ed8" : "1px solid #e2e8f0",
                            background: isActive ? "#1d4ed8" : "#ffffff",
                            color: isActive ? "#ffffff" : "#334155",
                            cursor: "pointer",
                            fontSize: "13.5px",
                            fontWeight: isActive ? 700 : 500,
                            boxShadow: isActive ? "0 2px 6px rgba(29, 78, 216, 0.25)" : "none",
                            transition: "all 0.15s ease",
                          }}
                        >
                          {page}
                        </button>
                      );
                    })}

                    {/* Next Button */}
                    <button
                      type="button"
                      onClick={() => handlePageChange(currentPage + 1)}
                      disabled={currentPage === totalPages}
                      aria-label="Next page"
                      style={{
                        width: "38px",
                        height: "38px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        borderRadius: "8px",
                        border: "1px solid #e2e8f0",
                        background: currentPage === totalPages ? "#f8fafc" : "#ffffff",
                        color: currentPage === totalPages ? "#cbd5e1" : "#334155",
                        cursor: currentPage === totalPages ? "not-allowed" : "pointer",
                        transition: "all 0.15s ease",
                        opacity: currentPage === totalPages ? 0.6 : 1,
                      }}
                    >
                      <svg
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="9 18 15 12 9 6"></polyline>
                      </svg>
                    </button>
                  </div>
                )}
              </div>
            )}


            {/* Enfycon Talent Community Banner */}
            <div
              className="talent-banner-responsive"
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
                onClick={() => setShowResumeTrackModal(true)}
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
          <Footer2 />
        </div>
      </div>

      {/* ── 5. JOB DETAILS MODAL (PORTAL 2-COLUMN VIEW) ── */}
      {selectedJob && !showApplyModal && (
        <div
          className="modal-responsive-overlay"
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
            className="modal-responsive-dialog"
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

      {/* ── 6. DEDICATED APPLICATION MODAL (INDIA DOMESTIC vs US GLOBAL) ── */}
      {selectedJob && showApplyModal && (
        selectedJob.division === "india" ||
        (selectedJob.country || "").toLowerCase() === "india" ||
        (selectedJob.jobCode || "").includes("IND") ? (
          <IndiaStaffingApplyModal
            job={selectedJob}
            isOpen={showApplyModal}
            onClose={() => {
              setShowApplyModal(false);
              setSelectedJob(null);
            }}
            onSwitchTrack={handleSwitchTrack}
          />
        ) : (
          <CeipalApplyModal
            job={selectedJob}
            isOpen={showApplyModal}
            onClose={() => {
              setShowApplyModal(false);
              setSelectedJob(null);
            }}
            onSwitchTrack={handleSwitchTrack}
          />
        )
      )}

      {/* ── 7. TALENT POOL RESUME TRACK CHOOSER MODAL ── */}
      <ResumeTrackModal
        isOpen={showResumeTrackModal}
        onClose={() => setShowResumeTrackModal(false)}
        onSelectTrack={(trackJob) => handleOpenApplyModal(trackJob)}
        activeDivision={activeDivision}
      />

      <BackToTop />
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
          .job-card-elevated {
            padding: 18px 16px !important;
            border-radius: 14px !important;
            gap: 16px !important;
          }
          .filter-console-box {
            padding: 16px 14px !important;
            border-radius: 14px !important;
          }
          .talent-banner-responsive {
            padding: 24px 20px !important;
            border-radius: 14px !important;
          }
          .modal-responsive-overlay {
            padding: 8px 6px !important;
            align-items: flex-end !important;
          }
          .modal-responsive-dialog {
            height: 94vh !important;
            max-height: 94vh !important;
            border-radius: 16px 16px 0 0 !important;
          }
          .job-action-buttons {
            flex-direction: column !important;
          }
          .openings-heading-responsive {
            font-size: 26px !important;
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
