import type { GalleryItem } from '~/types/content';

/**
 * Галерея оборудования. Все снимки — иллюстративные, из открытых источников
 * (атрибуция — в data/credits.ts и на странице /credits).
 */
export const galleryItems: GalleryItem[] = [
  {
    id: 'millstones-rough',
    src: '/images/millstones-rough.webp',
    width: 1200,
    height: 913,
    alt: 'Два старинных каменных жернова с шероховатой фактурой лежат на земле',
    caption: 'Жернова, пережившие время',
    location: 'Фактура камня',
    area: 'a',
  },
  {
    id: 'quern-stone',
    src: '/images/quern-stone.webp',
    width: 1100,
    height: 1100,
    alt: 'Круглый каменный жернов с отверстием в центре среди речной гальки',
    caption: 'Жернов в каменной оправе',
    location: 'Вид сверху',
    area: 'b',
  },
  {
    id: 'stone-mill-japan',
    src: '/images/stone-mill-japan.webp',
    width: 1000,
    height: 1000,
    alt: 'Старинная мельница с каменными жерновами и деревянными обручами',
    caption: 'Мельница целиком',
    location: 'Музейный экспонат',
    area: 'c',
  },
  {
    id: 'millstone-kushikino',
    src: '/images/millstone-kushikino.webp',
    width: 1200,
    height: 900,
    alt: 'Круглая старинная мельница с каменными жерновами среди гальки и зелени',
    caption: 'Старинная мельница с каменными жерновами',
    location: 'Под открытым небом',
    area: 'd',
  },
  {
    id: 'old-grinding-stone',
    src: '/images/old-grinding-stone.webp',
    width: 1400,
    height: 630,
    alt: 'Массивный каменный жёрнов в круглой каменной чаше',
    caption: 'Жерновой круг',
    location: 'Широкая панорама',
    area: 'e',
  },
  {
    id: 'millstone-ilan-say',
    src: '/images/millstone-ilan-say.webp',
    width: 1200,
    height: 900,
    alt: 'Два старых каменных жернова лежат на земле среди гор',
    caption: 'Заброшенные жернова',
    location: 'Фактура и время',
    area: 'f',
  },
  {
    id: 'millstone-detail',
    src: '/images/millstone-detail.webp',
    width: 1200,
    height: 1202,
    alt: 'Поверхность каменного жернова с концентрическими бороздами, вид сверху',
    caption: 'Геометрия жернова',
    location: 'Крупный план',
    area: 'g',
  },
];
