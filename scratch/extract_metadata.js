const fs = require('fs');
const path = require('path');

const toolsDir = path.join(__dirname, '..', 'src', 'app', 'tools');

const BASE_KEYWORDS = ["enfycon", "Business Technology", "IT Solutions", "Digital Transformation", "Consulting", "Software Development"];

function extractKeywords(text) {
    if (!text) return BASE_KEYWORDS;
    const stopWords = new Set([
        "and", "the", "in", "of", "to", "a", "is", "for", "on", "with", "as", "by", "at", "an", "be", "this", "that", "from", "or", "enfycon", "- goldfish",
        "empowering", "revolutionizing", "transforming", "enhancing", "streamlining", "modernizing", "delivering", "leveraging", "providing", "driving", "accelerating", "optimizing", "navigating", "focusing", "using", "helping", "building", "creating", "ensure", "offer"
    ]);

    const words = text
        .toLowerCase()
        .replace(/[^\w\s]/g, "")
        .split(/\s+/)
        .filter(word => word.length > 3 && !stopWords.has(word));

    const lowerBaseKeywords = BASE_KEYWORDS.map(k => k.toLowerCase());
    const uniqueKeywords = Array.from(new Set([...words, ...lowerBaseKeywords]));
    return uniqueKeywords.slice(0, 20);
}

function extractMetadata(filePath) {
    if (!fs.existsSync(filePath)) return null;
    const content = fs.readFileSync(filePath, 'utf8');
    
    let title = null;
    let description = null;

    // Try to find constructMetadata calls
    const constructMatch = content.match(/constructMetadata\s*\(\s*\{([\s\S]*?)\}\s*\)/);
    if (constructMatch) {
        const body = constructMatch[1];
        const titleMatch = body.match(/title\s*:\s*(["'`])([\s\S]*?)\1/);
        const descMatch = body.match(/description\s*:\s*(["'`])([\s\S]*?)\1/);
        if (titleMatch) title = titleMatch[2].replace(/\n/g, ' ').trim();
        if (descMatch) description = descMatch[2].replace(/\n/g, ' ').trim();
    }

    // Try to find export const metadata = { ... }
    if (!title || !description) {
        const metadataMatch = content.match(/export\s+const\s+metadata\s*=\s*\{([\s\S]*?)\};?/);
        if (metadataMatch) {
            const body = metadataMatch[1];
            const titleMatch = body.match(/title\s*:\s*(["'`])([\s\S]*?)\1/);
            const descMatch = body.match(/description\s*:\s*(["'`])([\s\S]*?)\1/);
            if (titleMatch && !title) title = titleMatch[2].replace(/\n/g, ' ').trim();
            if (descMatch && !description) description = descMatch[2].replace(/\n/g, ' ').trim();
        }
    }

    if (title || description) {
        return { title, description };
    }
    return null;
}

const items = fs.readdirSync(toolsDir);
const results = [];

// Main tools index page
const mainMeta = extractMetadata(path.join(toolsDir, 'page.js'));
if (mainMeta) {
    results.push({
        tool: 'Tools Hub',
        path: '/tools',
        ...mainMeta
    });
}

for (const item of items) {
    const fullPath = path.join(toolsDir, item);
    if (fs.statSync(fullPath).isDirectory()) {
        const pagePath = path.join(fullPath, 'page.js');
        const layoutPath = path.join(fullPath, 'layout.js');
        
        let meta = extractMetadata(pagePath) || extractMetadata(layoutPath);
        if (meta) {
            results.push({
                tool: item.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' '),
                path: `/tools/${item}`,
                ...meta
            });
        }
    }
}

// Map focus keywords and CSV fields
const enrichedResults = results.map(r => {
    const textForKeywords = `${r.title} ${r.description}`;
    const allKeywords = extractKeywords(textForKeywords);
    // Focus keyword is typically the first page-specific keyword
    const focusKeyword = allKeywords[0] || 'enfycon';
    return {
        URL: `https://www.enfycon.com${r.path}`,
        Title: r.title,
        Description: r.description,
        FocusKeyword: focusKeyword,
        Keywords: allKeywords.join(', ')
    };
});

// Generate CSV
const csvHeaders = ['URL', 'Title', 'Description', 'FocusKeyword', 'Keywords'];
const csvRows = [
    csvHeaders.join(','),
    ...enrichedResults.map(r => {
        return csvHeaders.map(header => {
            let val = r[header] || '';
            // Escape double quotes and wrap in quotes
            val = val.replace(/"/g, '""');
            return `"${val}"`;
        }).join(',');
    })
];
const csvContent = csvRows.join('\n');
fs.writeFileSync(path.join(__dirname, 'wordpress_metadata.csv'), csvContent);

// Generate JSON
fs.writeFileSync(path.join(__dirname, 'wordpress_metadata.json'), JSON.stringify(enrichedResults, null, 2));

console.log("CSV_GENERATED_SUCCESSFULLY");
