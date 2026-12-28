const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const inputDir = path.join(__dirname, 'public/assets/hero_section_assets/service_assets');
const outputDir = path.join(__dirname, 'public/assets/hero_section_assets/pdf_icons');

if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
}

async function processImages() {
    const files = fs.readdirSync(inputDir);
    for (const file of files) {
        if (!file.match(/\.(png|gif)$/i)) continue;
        
        const inputPath = path.join(inputDir, file);
        // Rename slightly for simpler usage in PDF generator layout mappings later
        const baseName = file.replace(/\.(png|gif)$/i, '').replace(/[\s&]+/g, '_').toLowerCase();
        const outputPath = path.join(outputDir, `${baseName}.png`);
        
        try {
            await sharp(inputPath, { animated: false })
                .resize(100, 100, { fit: 'inside' })
                .png({ quality: 80, compressionLevel: 9 })
                .toFile(outputPath);
            
            console.log(`Successfully converted and optimized: ${file} -> ${baseName}.png`);
        } catch (error) {
            console.error(`Error processing ${file}:`, error);
        }
    }
}

processImages();
