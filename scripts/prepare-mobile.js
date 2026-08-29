const fs = require('fs');
const path = require('path');

const projectRoot = path.resolve(__dirname, '..');
const outputDir = path.join(projectRoot, 'www');
const filesToCopy = [
  'Landing.html',
  'admin.html',
  'donor.html',
  'donor-dashboard.html',
  'hospital.html',
  'hospital-dashboard.html',
  'style.css',
  'landingpage.png',
  'app-config.js'
];

fs.mkdirSync(outputDir, { recursive: true });

for (const relativeFile of filesToCopy) {
  const sourcePath = path.join(projectRoot, relativeFile);
  const targetPath = path.join(outputDir, relativeFile);

  if (!fs.existsSync(sourcePath)) {
    throw new Error(`Missing required file for mobile bundle: ${relativeFile}`);
  }

  fs.copyFileSync(sourcePath, targetPath);
}

fs.copyFileSync(
  path.join(projectRoot, 'Landing.html'),
  path.join(outputDir, 'index.html')
);

console.log(`Prepared mobile web assets in ${outputDir}`);
