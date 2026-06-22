const Jimp = require('jimp');
const path = require('path');
const fs = require('fs');

const images = [
  'level1.png',
  'level2.png',
  'level3.png',
  'level4.png',
  'avatarState.png',
];

const imagesDir = path.join(__dirname, '..', 'assets', 'images');

async function processImage(filename) {
  const fullPath = path.join(imagesDir, filename);
  if (!fs.existsSync(fullPath)) {
    console.warn(`Skipping missing file: ${filename}`);
    return;
  }

  // backup original
  const backupPath = fullPath + '.orig.png';
  if (!fs.existsSync(backupPath)) {
    fs.copyFileSync(fullPath, backupPath);
  }

  const image = await Jimp.read(fullPath);
  const { width, height } = image.bitmap;

  image.scan(0, 0, width, height, function (x, y, idx) {
    const r = this.bitmap.data[idx + 0];
    const g = this.bitmap.data[idx + 1];
    const b = this.bitmap.data[idx + 2];
    // treat near-white as background
    if (r >= 240 && g >= 240 && b >= 240) {
      this.bitmap.data[idx + 3] = 0; // set alpha to 0 (transparent)
    }
  });

  await image.writeAsync(fullPath);
  console.log(`Processed ${filename}`);
}

(async () => {
  for (const img of images) {
    try {
      await processImage(img);
    } catch (err) {
      console.error(`Error processing ${img}:`, err.message || err);
    }
  }
  console.log('Done. Backups saved as *.orig.png');
})();
