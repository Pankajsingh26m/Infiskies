const fs = require('fs');
const path = require('path');

const publicDir = path.join(__dirname, 'public');
const searchDirs = [path.join(__dirname, 'app'), path.join(__dirname, 'components')];

function getAllFiles(dir, fileList = []) {
  if (!fs.existsSync(dir)) return fileList;
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const stat = fs.statSync(path.join(dir, file));
    if (stat.isDirectory()) {
      getAllFiles(path.join(dir, file), fileList);
    } else {
      fileList.push(path.join(dir, file));
    }
  }
  return fileList;
}

const publicFiles = getAllFiles(publicDir);
let sourceContent = '';

function collectSourceContent(dir) {
  if (!fs.existsSync(dir)) return;
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    if (stat.isDirectory()) {
      collectSourceContent(filePath);
    } else if (/\.(tsx|ts|js|jsx|css|md)$/.test(file)) {
      sourceContent += fs.readFileSync(filePath, 'utf8') + '\n';
    }
  }
}

searchDirs.forEach(collectSourceContent);

const used = [];
const unused = [];

publicFiles.forEach(file => {
  const relPath = file.substring(publicDir.length).replace(/\\/g, '/');
  // Skip some known next.js files
  if (['/next.svg', '/vercel.svg', '/file.svg', '/globe.svg', '/window.svg'].includes(relPath)) {
    unused.push({ file: relPath, size: fs.statSync(file).size });
    return;
  }

  // Check if filename or relpath is in source code
  const filename = path.basename(file);
  const nameWithoutExt = path.parse(file).name;
  
  if (sourceContent.includes(relPath) || sourceContent.includes(filename) || sourceContent.includes(encodeURI(filename))) {
    used.push({ file: relPath, size: fs.statSync(file).size });
  } else {
    unused.push({ file: relPath, size: fs.statSync(file).size });
  }
});

console.log(JSON.stringify({ used, unused }, null, 2));
