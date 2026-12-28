const fs = require('fs');
const path = require('path');

const files = [
  'app/tools/domain-intel/page.tsx',
  'components/sections/HomeDomainSearch.tsx',
  'components/tools/DomainIntel.tsx'
];

files.forEach(file => {
  const filePath = path.join(__dirname, file);
  if (fs.existsSync(filePath)) {
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Replace hex codes
    content = content.replace(/#22c55e/g, '#f97316');
    content = content.replace(/#16a34a/g, '#ea580c');
    content = content.replace(/#86efac/g, '#fdba74'); // For the gradient in page.tsx
    
    // Replace RGB
    content = content.replace(/rgba\(34,197,94/g, 'rgba(249,115,22');
    
    // Replace green-500 with orange-500
    content = content.replace(/green-500/g, 'orange-500');
    
    // In HomeDomainSearch.tsx, it uses just "green" instead of "green-500" for some tailwind classes like text-green, bg-green
    // So we do a targeted replace for those:
    content = content.replace(/-green\b/g, '-orange-500'); 
    // This will match text-green, bg-green, border-green, ring-green, etc. and change them to text-sky-500, etc.

    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Updated ${file}`);
  } else {
    console.log(`File not found: ${file}`);
  }
});
