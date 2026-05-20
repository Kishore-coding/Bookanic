const fs = require("fs");
const path = require("path");
const dir = path.join(__dirname, "../public/images");
fs.mkdirSync(dir, { recursive: true });
const names = ["hero", "about", "client-1", "client-2", "client-3", "client-4", "team-1", "team-2", "team-3", "team-4"];
for (const n of names) {
  const svg = `<?xml version="1.0"?><svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><rect fill="#ccfbf1" width="800" height="600"/><text x="400" y="300" text-anchor="middle" fill="#0f766e" font-size="28" font-family="Arial">${n}</text></svg>`;
  fs.writeFileSync(path.join(dir, n + ".svg"), svg);
}
