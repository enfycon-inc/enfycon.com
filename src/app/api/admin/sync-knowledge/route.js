import { NextResponse } from "next/server";
import { syncCompanyKnowledge } from "@/libs/knowledgeExtractor";

export async function GET(request) {
  const authHeader = request.headers.get("authorization");
  const bearerToken = authHeader?.startsWith("Bearer ") ? authHeader.substring(7) : null;
  const { searchParams } = new URL(request.url);
  const querySecret = searchParams.get("secret");
  const providedSecret = bearerToken || querySecret;
  const expectedSecret = process.env.REVALIDATE_SECRET;

  if (!expectedSecret || providedSecret !== expectedSecret) {
    return NextResponse.json({ message: "Unauthorized. Valid Bearer token or secret required." }, { status: 401 });
  }

  try {
    const result = await syncCompanyKnowledge();
    return NextResponse.json({
      message: "Company knowledge synced successfully",
      ...result,
    });
  } catch (error) {
    console.error("[KnowledgeSync] Route error:", error);
    return NextResponse.json(
      { message: "Knowledge sync failed", error: error.message },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  return GET(request);
}
