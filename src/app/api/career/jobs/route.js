import { NextResponse } from "next/server";
import { getLiveCeipalJobs, getJobSortTimestamp } from "@/libs/ceipalV2Client";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const query = (searchParams.get("q") || "").toLowerCase().trim();
    const location = (searchParams.get("location") || "All Locations").trim();
    const division = (searchParams.get("division") || "all").toLowerCase().trim();
    const sortBy = searchParams.get("sort") || "recent";
    const page = Math.max(1, parseInt(searchParams.get("page") || "1", 10));
    const limit = Math.max(1, parseInt(searchParams.get("limit") || "15", 10));
    const forceRefresh = searchParams.get("refresh") === "true";

    let data = await getLiveCeipalJobs({ forceRefresh });
    if (!data?.jobs?.length) {
      try {
        const fallback = (await import("@/data/fallbackCeipalJobs.json")).default;
        if (fallback?.jobs?.length) {
          data = fallback;
        }
      } catch (_) {}
    }
    let filtered = [...(data?.jobs || [])];

    // Filter by division (All, India Domestic, US / Global)
    if (division && division !== "all") {
      if (division === "india") {
        filtered = filtered.filter((j) => j.division === "india" || j.country?.toLowerCase() === "india");
      } else if (division === "global" || division === "us") {
        filtered = filtered.filter((j) => j.division === "global" || (j.division !== "india" && j.country?.toLowerCase() !== "india"));
      }
    }

    // Filter by location (Clean canonical and alias matching)
    if (location && location !== "All Locations") {
      if (location === "Remote") {
        filtered = filtered.filter(
          (j) => j.isRemote || (j.location || "").toLowerCase().includes("remote") || (j.city || "").toLowerCase().includes("remote")
        );
      } else {
        const locLower = location.toLowerCase();
        filtered = filtered.filter((j) => {
          const locText = `${j.location || ""} ${j.city || ""} ${j.state || ""} ${j.country || ""} ${j.title || ""}`.toLowerCase();
          if (locLower.includes("bengaluru") || locLower.includes("bangalore")) {
            return locText.includes("bengaluru") || locText.includes("bangalore");
          }
          if (locLower.includes("hyderabad") || locLower.includes("telangana")) {
            return locText.includes("hyderabad") || locText.includes("telangana");
          }
          if (locLower.includes("chandigarh") || locLower.includes("mohali") || locLower.includes("punjab")) {
            return locText.includes("chandigarh") || locText.includes("mohali") || locText.includes("punjab");
          }
          if (locLower.includes("pune")) {
            return locText.includes("pune");
          }
          if (locLower.includes("delhi") || locLower.includes("gurugram") || locLower.includes("noida")) {
            return locText.includes("delhi") || locText.includes("gurugram") || locText.includes("noida") || locText.includes("gurgaon");
          }
          if (locLower.includes("bhubaneswar") || locLower.includes("odisha")) {
            return locText.includes("bhubaneswar") || locText.includes("odisha");
          }
          if (locLower.includes("chennai")) {
            return locText.includes("chennai");
          }
          if (locLower.includes("mumbai")) {
            return locText.includes("mumbai");
          }
          if (locLower.includes("across india") || locLower === "india") {
            return j.division === "india" || (j.country || "").toLowerCase() === "india";
          }
          if (locLower.includes("united states") || locLower === "us") {
            return (j.country || "").toLowerCase().includes("united states") || j.division === "global";
          }
          return locText.includes(locLower);
        });
      }
    }

    // Filter by search query
    if (query) {
      filtered = filtered.filter((j) => {
        return (
          j.title.toLowerCase().includes(query) ||
          j.jobCode.toLowerCase().includes(query) ||
          (j.cleanJobCode && j.cleanJobCode.toLowerCase().includes(query)) ||
          j.summary.toLowerCase().includes(query) ||
          (j.rawDescription && j.rawDescription.toLowerCase().includes(query)) ||
          (j.clientName && j.clientName.toLowerCase().includes(query)) ||
          j.location.toLowerCase().includes(query) ||
          j.skills.some((s) => s.toLowerCase().includes(query))
        );
      });
    }

    // Apply Sorting Options
    if (sortBy === "recent") {
      filtered.sort((a, b) => {
        const timeA = getJobSortTimestamp(a);
        const timeB = getJobSortTimestamp(b);
        if (timeB !== timeA) return timeB - timeA;
        const codeA = parseInt(String(a.jobCode || "").replace(/\D/g, "") || "0", 10);
        const codeB = parseInt(String(b.jobCode || "").replace(/\D/g, "") || "0", 10);
        return codeB - codeA;
      });
    } else if (sortBy === "oldest") {
      filtered.sort((a, b) => {
        const timeA = getJobSortTimestamp(a);
        const timeB = getJobSortTimestamp(b);
        if (timeA !== timeB) return timeA - timeB;
        const codeA = parseInt(String(a.jobCode || "").replace(/\D/g, "") || "0", 10);
        const codeB = parseInt(String(b.jobCode || "").replace(/\D/g, "") || "0", 10);
        return codeA - codeB;
      });
    } else if (sortBy === "a-z") {
      filtered.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortBy === "z-a") {
      filtered.sort((a, b) => b.title.localeCompare(a.title));
    } else if (sortBy === "code-desc") {
      filtered.sort((a, b) => {
        const codeA = parseInt(a.jobCode.replace(/\D/g, "") || "0", 10);
        const codeB = parseInt(b.jobCode.replace(/\D/g, "") || "0", 10);
        return codeB - codeA;
      });
    } else if (sortBy === "code-asc") {
      filtered.sort((a, b) => {
        const codeA = parseInt(a.jobCode.replace(/\D/g, "") || "0", 10);
        const codeB = parseInt(b.jobCode.replace(/\D/g, "") || "0", 10);
        return codeA - codeB;
      });
    } else if (sortBy === "contract") {
      filtered.sort((a, b) => {
        const aC = a.jobType.toLowerCase().includes("contract") ? 1 : 0;
        const bC = b.jobType.toLowerCase().includes("contract") ? 1 : 0;
        return bC - aC;
      });
    } else if (sortBy === "fulltime") {
      filtered.sort((a, b) => {
        const aF = a.jobType.toLowerCase().includes("full") ? 1 : 0;
        const bF = b.jobType.toLowerCase().includes("full") ? 1 : 0;
        return bF - aF;
      });
    }

    const isAll = searchParams.get("all") === "true";

    // Pagination
    const totalMatched = filtered.length;
    const totalPages = Math.ceil(totalMatched / limit) || 1;
    const startIndex = (page - 1) * limit;
    const paginatedJobs = isAll ? filtered : filtered.slice(startIndex, startIndex + limit);

    return NextResponse.json(
      {
        success: true,
        totalMatched,
        counts: data.counts || {
          all: data.jobs?.length || 0,
          india: data.jobs?.filter((j) => j.division === "india").length || 0,
          global: data.jobs?.filter((j) => j.division === "global" || j.division !== "india").length || 0,
        },
        division,
        page: isAll ? 1 : page,
        totalPages: isAll ? 1 : totalPages,
        limit: isAll ? totalMatched : limit,
        sortBy,
        locations: data.locations,
        syncedAt: data.syncedAt,
        jobs: paginatedJobs,
      },
      {
        headers: {
          "Cache-Control": forceRefresh
            ? "no-store, no-cache, must-revalidate"
            : "public, s-maxage=30, stale-while-revalidate=60",
        },
      }
    );
  } catch (error) {
    console.error("Career Jobs API Error:", error);
    return NextResponse.json(
      {
        success: false,
        message: error.message || "Failed to load active career openings",
      },
      { status: 500 }
    );
  }
}
