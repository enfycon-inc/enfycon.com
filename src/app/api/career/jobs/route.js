import { NextResponse } from "next/server";
import { getLiveCeipalJobs } from "@/libs/ceipalV2Client";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const query = (searchParams.get("q") || "").toLowerCase().trim();
    const location = (searchParams.get("location") || "All Locations").trim();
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

    // Filter by location
    if (location && location !== "All Locations") {
      if (location === "Remote") {
        filtered = filtered.filter((j) => j.isRemote || j.location.toLowerCase().includes("remote"));
      } else {
        const locLower = location.toLowerCase();
        filtered = filtered.filter((j) => j.location.toLowerCase().includes(locLower));
      }
    }

    // Filter by search query
    if (query) {
      filtered = filtered.filter((j) => {
        return (
          j.title.toLowerCase().includes(query) ||
          j.jobCode.toLowerCase().includes(query) ||
          j.summary.toLowerCase().includes(query) ||
          j.location.toLowerCase().includes(query) ||
          j.skills.some((s) => s.toLowerCase().includes(query))
        );
      });
    }

    // Apply Sorting Options
    if (sortBy === "recent") {
      filtered.sort((a, b) => {
        if (b.dateTimestamp !== a.dateTimestamp) return b.dateTimestamp - a.dateTimestamp;
        const codeA = parseInt(a.jobCode.replace(/\D/g, "") || "0", 10);
        const codeB = parseInt(b.jobCode.replace(/\D/g, "") || "0", 10);
        return codeB - codeA;
      });
    } else if (sortBy === "oldest") {
      filtered.sort((a, b) => {
        if (a.dateTimestamp !== b.dateTimestamp) return a.dateTimestamp - b.dateTimestamp;
        const codeA = parseInt(a.jobCode.replace(/\D/g, "") || "0", 10);
        const codeB = parseInt(b.jobCode.replace(/\D/g, "") || "0", 10);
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
          "Cache-Control": "public, s-maxage=300, stale-while-revalidate=900",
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
