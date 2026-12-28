const fs = require('fs');
const path = require('path');

const unusedAssets = [
  "/assets/Bhatt AI.png",
  "/assets/bhatt_services_logo.png",
  "/assets/branding/email-logo-glow.png",
  "/assets/deepak_kishor_bhatt_profile.png",
  "/assets/hero-robot.jpg",
  "/assets/hero_section_assets/pdf_icons/ai_strategy.png",
  "/assets/hero_section_assets/pdf_icons/data_engineering.png",
  "/assets/hero_section_assets/pdf_icons/gen_ai_agents.png",
  "/assets/hero_section_assets/pdf_icons/global_research.png",
  "/assets/hero_section_assets/pdf_icons/predictive_analytics.png",
  "/assets/hero_section_assets/pdf_icons/seo_geo_mgmt.png",
  "/assets/hero_section_assets/pdf_icons/web_app_dev.png",
  "/assets/pankaj_singh_image.png",
  "/images/bhatt-ai-logo.png",
  "/images/branding/email-logo-glow.png",
  "/work/job-junction.png",
  "/work/prmedia.png",
  "/work/st-mary.png",
  "/work/vitta.png"
];

const publicDir = path.join(__dirname, 'public');

unusedAssets.forEach(file => {
  const fullPath = path.join(publicDir, file);
  if (fs.existsSync(fullPath)) {
    fs.unlinkSync(fullPath);
    console.log(`Deleted: ${file}`);
  } else {
    console.log(`Not found: ${file}`);
  }
});
