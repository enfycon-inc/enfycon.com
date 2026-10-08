import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { getFormattedCompanyKnowledge } from "@/libs/knowledgeExtractor";


export async function syncCompanyKnowledge() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !serviceKey) {
    throw new Error("Supabase credentials missing");
  }

  const supabaseAdmin = createClient(supabaseUrl, serviceKey);
  const knowledgeItems = getFormattedCompanyKnowledge();

  // Clear existing entries
  const { error: deleteError } = await supabaseAdmin
    .from("company_knowledge")
    .delete()
    .neq("topic", "___dummy_non_existent___");

  if (deleteError) {
    console.warn("[KnowledgeSync] Delete failed (proceeding with upsert):", deleteError.message);
  }

  // Insert fresh knowledge items
  const { data, error: insertError } = await supabaseAdmin
    .from("company_knowledge")
    .insert(knowledgeItems)
    .select("id, topic");

  if (insertError) {
    console.error("[KnowledgeSync] Insert failed:", insertError.message);
    throw insertError;
  }

  return {
    count: knowledgeItems.length,
    topicsSynced: knowledgeItems.map((k) => k.topic),
  };
}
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
