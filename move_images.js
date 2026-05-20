const fs = require('fs');
const path = require('path');

const srcDir = __dirname;
const destDir = path.join(__dirname, 'juice-showcase', 'public', 'images', 'sequence');

if (!fs.existsSync(destDir)) {
  fs.mkdirSync(destDir, { recursive: true });
}

const files = fs.readdirSync(srcDir);
const pngFiles = files.filter(f => f.startsWith('_MConverter.eu_Daily_Bread_Animation-') && f.endsWith('.png'));

// Sort by the number in the filename
pngFiles.sort((a, b) => {
  const numA = parseInt(a.match(/-(\d+)/)[1], 10);
  const numB = parseInt(b.match(/-(\d+)/)[1], 10);
  return numA - numB;
});

// Remove duplicates like "(1)" if they have the same base number
const uniqueFiles = [];
const seenNumbers = new Set();
for (const file of pngFiles) {
  const match = file.match(/-(\d+)/);
  if (match) {
    const num = parseInt(match[1], 10);
    if (!seenNumbers.has(num)) {
      seenNumbers.add(num);
      uniqueFiles.push(file);
    }
  }
}

// Rename and move
uniqueFiles.forEach((file, index) => {
  const srcPath = path.join(srcDir, file);
  // Pad with zeros to 4 digits: frame-0001.png
  const paddedIndex = String(index + 1).padStart(4, '0');
  const destPath = path.join(destDir, `frame-${paddedIndex}.png`);
  fs.renameSync(srcPath, destPath);
  console.log(`Moved ${file} -> frame-${paddedIndex}.png`);
});

console.log(`Successfully moved ${uniqueFiles.length} files.`);
