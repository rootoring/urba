import type { CreditItem } from '~/types/content';

const CC = 'https://creativecommons.org/licenses/';

/**
 * Атрибуция иллюстративных фотографий (Wikimedia Commons и Flickr).
 * Медиа раздела «Галерея» — собственные материалы производства, поэтому
 * в этот список не входят. Изображения обрезаны и переведены в WebP для сайта.
 */
export const credits: CreditItem[] = [
  {
    asset: 'hero-sulak.webp',
    title: 'Sulak Canyon. Mountain serpentine',
    author: 'Александр Байдуков',
    license: 'CC BY-SA 4.0',
    licenseUrl: `${CC}by-sa/4.0/`,
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Sulak_Canyon._Mountain_serpentine.jpg',
    source: 'Wikimedia Commons',
  },
  {
    asset: 'heritage-kubachi.webp',
    title: 'Kubachi 1',
    author: 'Fred Schaerli',
    license: 'CC BY-SA 3.0',
    licenseUrl: `${CC}by-sa/3.0/`,
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Kubachi_1.jpg',
    source: 'Wikimedia Commons',
  },
  {
    asset: 'heritage-gunib.webp',
    title: 'Гуниб б',
    author: 'Fred Schaerli',
    license: 'CC BY-SA 3.0',
    licenseUrl: `${CC}by-sa/3.0/`,
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:%D0%93%D1%83%D0%BD%D0%B8%D0%B1_%D0%B1.jpg',
    source: 'Wikimedia Commons',
  },
  {
    asset: 'millstones-pair.webp',
    title: 'Millstones 1',
    author: '사랑 (Wikimedia Commons)',
    license: 'Общественное достояние',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Millstones_1.jpg',
    source: 'Wikimedia Commons',
  },
  {
    asset: 'millstone-grinding.webp',
    title: 'Matcha stone mill grinding tencha into powder',
    author: 'Derjochenmeyer',
    license: 'CC BY-SA 4.0',
    licenseUrl: `${CC}by-sa/4.0/`,
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Matcha_stone_mill_grinding_tencha_into_powder.jpg',
    source: 'Wikimedia Commons',
  },
  {
    asset: 'product-flax.webp',
    title: 'Brown Flax Seeds',
    author: 'HealthAliciousNess',
    license: 'CC BY 2.0',
    licenseUrl: `${CC}by/2.0/`,
    sourceUrl: 'https://www.flickr.com/photos/60879087@N02/5548468842',
    source: 'Flickr',
  },
  {
    asset: 'product-pumpkin.webp',
    title: 'Close-up On Pumpkin Seeds',
    author: 'Konstantine Gagua',
    license: 'CC BY-SA 4.0',
    licenseUrl: `${CC}by-sa/4.0/`,
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Close-up_On_Pumpkin_Seeds.jpg',
    source: 'Wikimedia Commons',
  },
  {
    asset: 'urbech-bowl.webp',
    title: 'ApricotUrbech',
    author: 'PoDminor',
    license: 'CC BY-SA 4.0',
    licenseUrl: `${CC}by-sa/4.0/`,
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:ApricotUrbech.jpg',
    source: 'Wikimedia Commons',
  },
  {
    asset: 'product-sesame.webp',
    title: 'Sesame paste',
    author: 'Fumikas Sagisavas',
    license: 'CC0 1.0',
    licenseUrl: `${CC}zero/1.0/`,
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Sesame_paste.jpg',
    source: 'Wikimedia Commons',
  },
  {
    asset: 'product-almond.webp',
    title: 'Almonds',
    author: 'HealthAliciousNess',
    license: 'CC BY 2.0',
    licenseUrl: `${CC}by/2.0/`,
    sourceUrl: 'https://www.flickr.com/photos/60879087@N02/5604660717',
    source: 'Flickr',
  },
  {
    asset: 'product-peanut.webp',
    title: 'Peanut Butter (25419964715)',
    author: 'NIAID',
    license: 'CC BY 2.0',
    licenseUrl: `${CC}by/2.0/`,
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Peanut_Butter_(25419964715).jpg',
    source: 'Wikimedia Commons',
  },
  {
    asset: 'audience-home.webp',
    title: 'Peanut butter glass',
    author: 'Shisma',
    license: 'CC BY 4.0',
    licenseUrl: `${CC}by/4.0/`,
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Peanut_butter_glass.jpg',
    source: 'Wikimedia Commons',
  },
  {
    asset: 'audience-business.webp',
    title: 'PikiWiki Israel 71495 millstone tahini salad',
    author: 'שמוליק ש.',
    license: 'CC BY 2.5',
    licenseUrl: `${CC}by/2.5/`,
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:PikiWiki_Israel_71495_millstone_tahini_salad.jpg',
    source: 'Wikimedia Commons',
  },
  {
    asset: 'dusk-khuchada.webp',
    title: 'Landscape near Khuchada, Dagestan 1',
    author: 'Горбунова М.С.',
    license: 'CC BY-SA 4.0',
    licenseUrl: `${CC}by-sa/4.0/`,
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Landscape_near_Khuchada,_Dagestan_1.jpg',
    source: 'Wikimedia Commons',
  },
  {
    asset: 'cta-khuchada.webp',
    title: 'Landscape near Khuchada, Dagestan 5',
    author: 'Горбунова М.С.',
    license: 'CC BY-SA 4.0',
    licenseUrl: `${CC}by-sa/4.0/`,
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Landscape_near_Khuchada,_Dagestan_5.jpg',
    source: 'Wikimedia Commons',
  },
];
