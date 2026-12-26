/**
 * Оптимизация изображений лендинга.
 * Исходники лежат в assets-src/images, результат — в public/images.
 * Запуск: npm run images
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const SRC = path.resolve('assets-src/images');
const OUT = path.resolve('public/images');

/** @type {Array<{name: string, width: number, quality?: number}>} */
const images = [
  { name: 'hero-sulak', width: 2200, quality: 72 },
  { name: 'heritage-kubachi', width: 1400, quality: 78 },
  { name: 'heritage-gunib', width: 1400, quality: 76 },
  { name: 'cta-khuchada', width: 2000, quality: 72 },
  { name: 'dusk-khuchada', width: 1600, quality: 72 },
  { name: 'millstones-pair', width: 1600, quality: 82 },
  { name: 'millstone-detail', width: 1200, quality: 82 },
  { name: 'millstones-rough', width: 1200, quality: 78 },
  { name: 'quern-stone', width: 1100, quality: 78 },
  { name: 'stone-mill-japan', width: 1000, quality: 80 },
  { name: 'old-grinding-stone', width: 1400, quality: 76 },
  { name: 'millstone-kushikino', width: 1200, quality: 78 },
  { name: 'millstone-grinding', width: 1400, quality: 78 },
  { name: 'millstone-ilan-say', width: 1200, quality: 78 },
  { name: 'product-almond', width: 1000, quality: 80 },
  { name: 'product-sesame', width: 1000, quality: 80 },
  { name: 'product-flax', width: 1000, quality: 80 },
  { name: 'product-peanut', width: 1000, quality: 80 },
  { name: 'product-pumpkin', width: 1000, quality: 80 },
  { name: 'urbech-bowl', width: 1100, quality: 82 },
  { name: 'audience-home', width: 1100, quality: 78 },
  { name: 'audience-business', width: 1400, quality: 78 },
];

await fs.mkdir(OUT, { recursive: true });

const report = [];
for (const { name, width, quality = 78 } of images) {
  const input = path.join(SRC, `${name}.jpg`);
  const output = path.join(OUT, `${name}.webp`);
  const info = await sharp(input)
    .rotate()
    .resize({ width, withoutEnlargement: true })
    .webp({ quality, effort: 5 })
    .toFile(output);
  report.push({ name, width: info.width, height: info.height, sizeKb: Math.round(info.size / 1024) });
}

// OG-обложка 1200×630: атмосферный кадр + название бренда и заголовок.
const ogOverlay = Buffer.from(`
<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#1c1b15" stop-opacity="0.92"/>
      <stop offset="0.62" stop-color="#1c1b15" stop-opacity="0.55"/>
      <stop offset="1" stop-color="#1c1b15" stop-opacity="0.25"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#g)"/>
  <rect x="72" y="86" width="46" height="2" fill="#AD9160"/>
  <circle cx="96" cy="134" r="22" fill="none" stroke="#AD9160" stroke-width="1.5"/>
  <circle cx="96" cy="134" r="11" fill="none" stroke="#AD9160" stroke-width="1.5"/>
  <circle cx="96" cy="134" r="3.5" fill="#AD9160"/>
  <text x="136" y="142" font-family="Segoe UI, Arial" font-size="24" letter-spacing="6" fill="#F5F0E7" font-weight="600">ЖЕРНОВА ДАГЕСТАНА</text>
  <text x="72" y="310" font-family="Georgia, 'Times New Roman', serif" font-size="78" fill="#F5F0E7">Традиции Дагестана.</text>
  <text x="72" y="398" font-family="Georgia, 'Times New Roman', serif" font-size="78" fill="#F5F0E7">Мастерство в каждом жернове.</text>
  <text x="72" y="490" font-family="Segoe UI, Arial" font-size="27" fill="#E5D6BE">Мельница на каменных жерновах для натурального урбеча</text>
  <rect x="72" y="540" width="228" height="52" fill="#9B4934"/>
  <text x="98" y="574" font-family="Segoe UI, Arial" font-size="21" fill="#F5F0E7" font-weight="600">Гарантия 1 год</text>
  <text x="326" y="574" font-family="Segoe UI, Arial" font-size="21" fill="#E5D6BE">Кремнистый песчаник</text>
</svg>`);

const heroBuf = await sharp(path.join(SRC, 'hero-sulak.jpg'))
  .rotate()
  .resize(1200, 630, { fit: 'cover', position: 'attention' })
  .modulate({ brightness: 0.9, saturation: 0.85 })
  .toBuffer();

await sharp(heroBuf)
  .composite([{ input: ogOverlay }])
  .jpeg({ quality: 86, mozjpeg: true })
  .toFile(path.join(OUT, 'og-cover.jpg'));

// Иконка для iOS из SVG-фавикона.
const faviconSvg = await fs.readFile(path.resolve('public/favicon.svg'));
await sharp(faviconSvg, { density: 300 }).resize(180, 180).png().toFile(path.resolve('public/apple-touch-icon.png'));

console.table(report);
const total = report.reduce((acc, r) => acc + r.sizeKb, 0);
console.log(`WebP: ${report.length} файлов, ${(total / 1024).toFixed(2)} МБ. OG-обложка и apple-touch-icon готовы.`);
