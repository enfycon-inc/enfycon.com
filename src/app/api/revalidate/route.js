import { revalidateTag, revalidatePath } from "next/cache";
import { NextResponse } from "next/server";

export async function POST(request) {
    const { searchParams } = new URL(request.url);
    const tag = searchParams.get("tag");
    const path = searchParams.get("path");
    const secret = searchParams.get("secret");

    const REVALIDATE_SECRET = process.env.REVALIDATE_SECRET;

    if (!REVALIDATE_SECRET || secret !== REVALIDATE_SECRET) {
        return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    try {
        if (tag) {
            revalidateTag(tag);
            return NextResponse.json({ revalidated: true, tag, now: Date.now() });
        }

        if (path) {
            revalidatePath(path);
            return NextResponse.json({ revalidated: true, path, now: Date.now() });
        }

        // Default: revalidate sitemap posts
        revalidateTag("sitemap-posts");
        revalidatePath("/sitemap.xml");
        revalidatePath("/blogs");
        
        return NextResponse.json({ 
            revalidated: true, 
            message: "Default revalidation triggered (sitemap + blogs)",
            now: Date.now() 
        });
    } catch (err) {
        return NextResponse.json({ message: "Error revalidating", error: err.message }, { status: 500 });
    }
}

// Support GET for easy testing or simple webhooks
export async function GET(request) {
    return POST(request);
}
