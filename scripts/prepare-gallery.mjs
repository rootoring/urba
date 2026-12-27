/**
 * Подготовка медиа для галереи (#gallery) из assets-src/uploads.
 * Фотографии и постеры видео оптимизируются в WebP (public/images/gallery),
 * видео — в MP4 с быстрым стартом (public/media/gallery).
 * Запуск: node scripts/prepare-gallery.mjs (нужен ffmpeg в PATH).
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import sharp from 'sharp';

const UPLOADS = path.resolve('assets-src/uploads');
const PHOTOS_SRC = path.join(UPLOADS, 'photos');
const VIDEOS_SRC = path.join(UPLOADS, 'videos');
const IMAGES_OUT = path.resolve('public/images/gallery');
const VIDEOS_OUT = path.resolve('public/media/gallery');

/** @param {string} dir @param {(name: string) => boolean} predicate */
async function findFile(dir, predicate) {
  const names = await fs.readdir(dir);
  const match = names.find((name) => !name.startsWith('.') && predicate(name));
  if (!match) throw new Error(`Не найден исходник в ${dir}`);
  return path.join(dir, match);
}

const photos = [
  {
    source: await findFile(PHOTOS_SRC, (name) => name.startsWith('готовые мельницы')),
    output: 'finished-mills.webp',
    width: 1600,
    quality: 80,
  },
  {
    source: await findFile(PHOTOS_SRC, (name) => name.startsWith('заготовки для жернов') && name.includes('(2)')),
    output: 'millstone-blanks-workshop.webp',
    width: 850,
    quality: 82,
  },
  {
    source: await findFile(PHOTOS_SRC, (name) => name.startsWith('заготовки для жернов') && !name.includes('(2)')),
    output: 'millstone-blanks-pallets.webp',
    width: 1080,
    quality: 82,
  },
  {
    source: await findFile(PHOTOS_SRC, (name) => name.startsWith('процесс формирования')),
    output: 'millstone-shaping.webp',
    width: 880,
    quality: 82,
  },
];

const videos = [
  {
    source: await findFile(VIDEOS_SRC, (name) => name.startsWith('Вторую мельницу')),
    output: 'second-mill.mp4',
    poster: 'second-mill-poster.webp',
    posterAt: 2.5,
    hasAudio: true,
  },
  {
    source: await findFile(VIDEOS_SRC, (name) => name.includes('установили нашу мельницу')),
    output: 'installed-mill.mp4',
    poster: 'installed-mill-poster.webp',
    posterAt: 20,
    hasAudio: true,
  },
  {
    source: await findFile(VIDEOS_SRC, (name) => name.startsWith('Почти готова')),
    output: 'mill-before-shipment.mp4',
    poster: 'mill-before-shipment-poster.webp',
    posterAt: 20,
    hasAudio: true,
  },
  {
    source: await findFile(VIDEOS_SRC, (name) => name.startsWith('измерение радиации')),
    output: 'radiation-check.mp4',
    poster: 'radiation-check-poster.webp',
    posterAt: 2,
    hasAudio: false,
  },
];

await fs.mkdir(IMAGES_OUT, { recursive: true });
await fs.mkdir(VIDEOS_OUT, { recursive: true });

for (const photo of photos) {
  const info = await sharp(photo.source)
    .rotate()
    .resize({ width: photo.width, withoutEnlargement: true })
    .webp({ quality: photo.quality, effort: 5 })
    .toFile(path.join(IMAGES_OUT, photo.output));
  console.log(
    `Фото: ${photo.output} — ${info.width}×${info.height}, ${Math.round(info.size / 1024)} КБ`,
  );
}

for (const video of videos) {
  const videoOut = path.join(VIDEOS_OUT, video.output);
  const args = [
    '-y',
    '-i',
    video.source,
    '-map_metadata',
    '-1',
    '-vf',
    'scale=-2:960',
    '-c:v',
    'libx264',
    '-preset',
    'slow',
    '-crf',
    '28',
    '-profile:v',
    'main',
    '-level',
    '4.0',
    '-pix_fmt',
    'yuv420p',
  ];
  if (video.hasAudio) args.push('-c:a', 'aac', '-b:a', '80k');
  else args.push('-an');
  args.push('-movflags', '+faststart', videoOut);
  execFileSync('ffmpeg', args, { stdio: ['ignore', 'ignore', 'inherit'] });

  const framePath = path.join(os.tmpdir(), `gallery-poster-${Date.now()}.jpg`);
  execFileSync(
    'ffmpeg',
    ['-y', '-ss', String(video.posterAt), '-i', video.source, '-frames:v', '1', '-q:v', '2', framePath],
    { stdio: 'ignore' },
  );
  const posterInfo = await sharp(framePath)
    .resize({ width: 720, withoutEnlargement: true })
    .webp({ quality: 80, effort: 5 })
    .toFile(path.join(IMAGES_OUT, video.poster));
  await fs.rm(framePath, { force: true });

  const videoInfo = await fs.stat(videoOut);
  console.log(
    `Видео: ${video.output} — ${(videoInfo.size / 1024 / 1024).toFixed(2)} МБ; постер ${video.poster} — ${posterInfo.width}×${posterInfo.height}, ${Math.round(posterInfo.size / 1024)} КБ`,
  );
}
