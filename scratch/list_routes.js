const fs = require('fs');
const path = require('path');

const appDir = path.join(__dirname, '..', 'src', 'app');

function getRoutes(dir, baseRoute = '') {
    let routes = [];
    const entries = fs.readdirSync(dir, { withFileTypes: true });

    for (const entry of entries) {
        if (entry.name.startsWith('_') || entry.name.startsWith('.')) continue;
        const fullPath = path.join(dir, entry.name);
        if (entry.isDirectory()) {
            if (entry.name === 'api') continue; // APIs handled separately
            const segment = entry.name.startsWith('(') && entry.name.endsWith(')') ? '' : `/${entry.name}`;
            const subRoutes = getRoutes(fullPath, `${baseRoute}${segment}`);
            routes.push(...subRoutes);
        } else if (entry.name === 'page.js' || entry.name === 'page.jsx' || entry.name === 'page.tsx') {
            routes.push(baseRoute === '' ? '/' : baseRoute);
        }
    }
    return routes;
}

const discovered = getRoutes(appDir);
console.log('Discovered Routes (' + discovered.length + '):');
discovered.sort().forEach(r => console.log(' -', r));
