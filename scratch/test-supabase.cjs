const { createClient } = require("@supabase/supabase-js");
const fs = require("fs");
const path = require("path");

// Simple .env.local parser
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

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
    console.error("❌ NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY is missing from .env.local");
    process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function testSupabase() {
    console.log("🚀 Testing Supabase database connection and tables...");
    console.log(`Supabase URL: ${supabaseUrl}\n`);

    // 1. Test company_knowledge table
    try {
        console.log("Checking table 'company_knowledge'...");
        const { data, error, count } = await supabase
            .from("company_knowledge")
            .select("id, topic, content", { count: "exact" })
            .limit(3);

        if (error) throw error;

        console.log(`✅ 'company_knowledge' connected! Total rows in table: ${count}`);
        console.log("Top 3 rows:");
        data.forEach(r => console.log(` - ID ${r.id} | Topic: "${r.topic}" | Content snippet: "${r.content.substring(0, 50)}..."`));
    } catch (e) {
        console.error("❌ Failed to query 'company_knowledge':", e.message);
    }

    console.log("\n--------------------------------------------------\n");

    // 2. Test site_indices table
    try {
        console.log("Checking table 'site_indices'...");
        const { data, error, count } = await supabase
            .from("site_indices")
            .select("id, url, content_hash", { count: "exact" })
            .limit(3);

        if (error) throw error;

        console.log(`✅ 'site_indices' connected! Total rows in table: ${count}`);
        console.log("Top 3 rows:");
        data.forEach(r => console.log(` - ID ${r.id} | URL: "${r.url}" | Hash: ${r.content_hash}`));
    } catch (e) {
        console.error("❌ Failed to query 'site_indices':", e.message);
    }

    console.log("\n--------------------------------------------------\n");

    // 3. Test qa_cache table
    try {
        console.log("Checking table 'qa_cache'...");
        const { data, error, count } = await supabase
            .from("qa_cache")
            .select("id, question, answer", { count: "exact" })
            .limit(5);

        if (error) throw error;

        console.log(`✅ 'qa_cache' connected! Total rows in table: ${count}`);
        console.log("Sample cache rows:");
        data.forEach(r => console.log(` - ID ${r.id} | Q: "${r.question}" | A snippet: "${(r.answer || '').substring(0, 60)}..."`));
    } catch (e) {
        console.error("❌ Failed to query 'qa_cache':", e.message);
    }
}

testSupabase();
