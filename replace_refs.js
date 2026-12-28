const fs = require('fs');
const path = require('path');

const searchDirs = [path.join(__dirname, 'app'), path.join(__dirname, 'components')];

const assets = [
  "ai-strategy.png",
  "automation.png",
  "data-engineering.png",
  "gen-ai-agents.png",
  "global-research.png",
  "predictive-analytics.png",
  "seo-geo-mgmt.png",
  "web-app-dev.png",
  "tree.png",
  "bhatt_services_hero_tree.png",
  "automation.png",
  "AI Strategy.gif",
  "Automation.gif",
  "Data Engineering.png",
  "Gen Ai & Agents.png",
  "Global Research.gif",
  "Predictive Analytics.png",
  "SEO & GEO Mgmt.png",
  "Web & App Dev.png",
  "infiskies-chatbot-v2-1.png",
  "infiskies-chatbot-v2-2.png",
  "infiskies-chatbot-v2-3.png",
  "logo.png"
];

function processDir(dir) {
  if (!fs.existsSync(dir)) return;
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    if (stat.isDirectory()) {
      processDir(filePath);
    } else if (/\.(tsx|ts|js|jsx)$/.test(file)) {
      let content = fs.readFileSync(filePath, 'utf8');
      let changed = false;
      
      assets.forEach(asset => {
        // e.g. /assets/hero/tree.png
        // I will just replace .png or .gif with .webp if it appears in strings.
        const parsed = path.parse(asset);
        const name = parsed.name;
        const ext = parsed.ext;
        
        // Use a safe regex to match the exact filename with its extension
        const regex = new RegExp(name.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&') + '\\' + ext, 'gi');
        if (regex.test(content)) {
          content = content.replace(regex, name + '.webp');
          changed = true;
        }
        
        // Also check if URI encoded (e.g. Gen%20Ai%20&%20Agents.png)
        const encoded = encodeURI(asset);
        if (encoded !== asset) {
          const encParsed = path.parse(encoded);
          const encRegex = new RegExp(encParsed.name.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&') + '\\' + ext, 'gi');
          if (encRegex.test(content)) {
             content = content.replace(encRegex, encParsed.name + '.webp');
             changed = true;
          }
        }
      });
      
      if (changed) {
        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`Updated references in ${filePath}`);
      }
    }
  }
}

searchDirs.forEach(processDir);
