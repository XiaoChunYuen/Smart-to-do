const fs = require('fs');
const path = require('path');
const sharp = require('sharp');
const pngToIco = require('png-to-ico').default;

async function main() {
  const root = process.cwd();
  const publicDir = path.join(root, 'public');
  const svgPath = path.join(publicDir, 'icon.svg');
  const svg = fs.readFileSync(svgPath);
  const sizes = [16, 24, 32, 48, 64, 128, 256];
  const pngPaths = [];

  for (const size of sizes) {
    const pngPath = path.join(publicDir, `icon-${size}.png`);
    await sharp(svg).resize(size, size).png().toFile(pngPath);
    pngPaths.push(pngPath);
  }

  await sharp(svg).resize(512, 512).png().toFile(path.join(publicDir, 'icon.png'));

  const icoBuffer = await pngToIco(pngPaths);
  fs.writeFileSync(path.join(publicDir, 'icon.ico'), icoBuffer);

  console.log('Generated public/icon.png and public/icon.ico');
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
