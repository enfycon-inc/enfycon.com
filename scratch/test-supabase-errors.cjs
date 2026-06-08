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

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function checkSpecificRows() {
    console.log("Checking for historical error cache rows in qa_cache...");
    
    // Check IDs 14 and 15 specifically
    const { data: rows, error } = await supabase
        .from("qa_cache")
        .select("id, question, answer")
        .in("id", [14, 15]);

    if (error) {
        console.error("Error fetching rows:", error.message);
        return;
    }

    if (rows && rows.length > 0) {
        console.log(`⚠️ Found ${rows.length} legacy error cache row(s) still in the database!`);
        rows.forEach(r => console.log(` - ID ${r.id} | Q: "${r.question}" | A: "${r.answer}"`));
    } else {
        console.log("✅ Row 14 and 15 have been successfully cleaned up/deleted!");
    }

    // Check if there are any other error rows
    const { data: anyErrors, error: searchError } = await supabase
        .from("qa_cache")
        .select("id, question, answer")
        .ilike("answer", "%error%");

    if (searchError) {
        console.error("Error searching for general errors:", searchError.message);
        return;
    }

    if (anyErrors && anyErrors.length > 0) {
        console.log(`⚠️ Found ${anyErrors.length} other cache rows containing the word 'error':`);
        anyErrors.forEach(r => console.log(` - ID ${r.id} | Q: "${r.question}" | A snippet: "${r.answer.substring(0, 80)}..."`));
    } else {
        console.log("✅ No other rows in qa_cache contain the word 'error' in their answers!");
    }
}

checkSpecificRows();
