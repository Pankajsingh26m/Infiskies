const fs = require('fs');
const path = require('path');

const usedAssets = [
  "/assets/capabilities/ai-strategy.png",
  "/assets/capabilities/automation.png",
  "/assets/capabilities/data-engineering.png",
  "/assets/capabilities/gen-ai-agents.png",
  "/assets/capabilities/global-research.png",
  "/assets/capabilities/predictive-analytics.png",
  "/assets/capabilities/seo-geo-mgmt.png",
  "/assets/capabilities/web-app-dev.png",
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
  "/assets/infiskies-chatbot-v2-1.png",
  "/assets/infiskies-chatbot-v2-2.png",
  "/assets/infiskies-chatbot-v2-3.png",
  "/logo.png"
];

const publicDir = path.join(__dirname, 'public');

usedAssets.forEach(file => {
  const fullPath = path.join(publicDir, file);
  if (fs.existsSync(fullPath)) {
    fs.unlinkSync(fullPath);
    console.log(`Deleted original: ${file}`);
  }
});
