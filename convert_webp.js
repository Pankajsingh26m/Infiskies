const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const usedAssets = [
  "/assets/capabilities/ai-strategy-v2.png",
  "/assets/capabilities/automation-v2.png",
  "/assets/capabilities/data-engineering-v2.png",
  "/assets/capabilities/gen-ai-agents-v2.png",
  "/assets/capabilities/global-research-v2.png",
  "/assets/capabilities/predictive-analytics-v2.png",
  "/assets/capabilities/seo-geo-mgmt-v2.png",
  "/assets/capabilities/web-app-dev-v2.png",
  "/assets/hero/tree.png",
  "/assets/hero_section_assets/hero_section_tree/bhatt_services_hero_tree.png",
  "/assets/hero_section_assets/pdf_icons/automation.png",
  "/assets/hero_section_assets/service_assets/AI Strategy.gif",
  "/assets/hero_section_assets/service_assets/Automation.gif",
  "/assets/hero_section_assets/service_assets/Data Engineering.png",
  "/assets/hero_section_assets/service_assets/Gen Ai & Agents.png",
  "/assets/hero_section_assets/service_assets/Global Research.gif",
  "/assets/hero_section_assets/service_assets/Predictive Analytics.png",
  "/assets/hero_section_assets/service_assets/SEO & GEO Mgmt.png",
  "/assets/hero_section_assets/service_assets/Web & App Dev.png",
  "/assets/infiskies-bot-v2-1.png",
  "/assets/infiskies-bot-v2-2.png",
  "/assets/infiskies-bot-v2-3.png",
  "/logo.png"
];

const publicDir = path.join(__dirname, 'public');

async function processImages() {
  for (const file of usedAssets) {
    const inputPath = path.join(publicDir, file);
    if (!fs.existsSync(inputPath)) {
      console.log(`Skipping (not found): ${file}`);
      continue;
    }
    
    const parsed = path.parse(inputPath);
    const outputPath = path.join(parsed.dir, parsed.name + '.webp');

    try {
      if (parsed.ext.toLowerCase() === '.gif') {
        // Sharp handles animated gifs by specifying { animated: true }
        await sharp(inputPath, { animated: true })
          .webp({ quality: 80 })
          .toFile(outputPath);
      } else {
        await sharp(inputPath)
          .webp({ quality: 80, effort: 6 })
          .toFile(outputPath);
      }
      console.log(`Converted: ${file} -> ${parsed.name}.webp`);
    } catch (e) {
      console.error(`Error processing ${file}:`, e.message);
    }
  }
}

processImages();
