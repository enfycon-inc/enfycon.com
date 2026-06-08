const { createClient } = require("@supabase/supabase-js");
const fs = require("fs");
const path = require("path");

function loadEnvLocal() {
    const envPath = path.join(__dirname, "../.env.local");
    if (!fs.existsSync(envPath)) {
        console.warn(".env.local not found");
        return;
    }
    const content = fs.readFileSync(envPath, "utf-8");
    content.split("\n").forEach(line => {
        const match = line.match(/^\s*([\w.-]+)\s*=\s*(.*)?\s*$/);
        if (match) {
            const key = match[1];
            let value = match[2] || "";
            if (value.startsWith('"') && value.endsWith('"')) {
                value = value.substring(1, value.length - 1);
            } else if (value.startsWith("'") && value.endsWith("'")) {
                value = value.substring(1, value.length - 1);
            }
            process.env[key] = value.trim();
        }
    });
}

loadEnvLocal();

// For administrative cleanup we can use the Service Role Key if it exists in .env.local,
// else fallback to standard Anon Key (which may fail if RLS prevents deletes)
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

async function cleanup() {
    console.log("🚀 Starting programmatical cleanup of Supabase...");

    // 1. Delete qa_cache error rows (ID 14 and 15)
    try {
        console.log("Deleting rows 14 & 15 from 'qa_cache'...");
        const { data, error } = await supabase
            .from("qa_cache")
            .delete()
            .in("id", [14, 15]);

        if (error) throw error;
        console.log("✅ Deletion from 'qa_cache' completed successfully!");
    } catch (e) {
        console.error("❌ Failed to delete from 'qa_cache':", e.message);
    }

    // 2. Check and Delete 404 row from 'site_indices' (Row 524 / or containing Error 404)
    try {
        console.log("Checking for 'Error 404' entries in 'site_indices'...");
        const { data: matchedRows, error: searchError } = await supabase
            .from("site_indices")
            .select("id, url, content")
            .ilike("content", "%Error 404%");

        if (searchError) throw searchError;

        if (matchedRows && matchedRows.length > 0) {
            console.log(`Found ${matchedRows.length} entry(s) with 'Error 404':`);
            const idsToDelete = matchedRows.map(r => r.id);
            matchedRows.forEach(r => console.log(` - ID ${r.id} | URL: "${r.url}"`));

            console.log(`Deleting found 404 entries...`);
            const { error: deleteError } = await supabase
                .from("site_indices")
                .delete()
                .in("id", idsToDelete);

            if (deleteError) throw deleteError;
            console.log("✅ Successfully cleaned up 404 pages from 'site_indices'!");
        } else {
            console.log("✅ No 'Error 404' pages found in 'site_indices'.");
        }
    } catch (e) {
        console.error("❌ Failed to cleanup 'site_indices':", e.message);
    }
}

cleanup();
