export type MillModelId = 'large' | 'small';

export interface NavLink {
  label: string;
  hash: string;
}

export interface MillModel {
  id: MillModelId;
  index: string;
  name: string;
  eyebrow: string;
  upperStone: number;
  lowerStone: number;
  summary: string;
  tone: 'light' | 'dark';
}

export interface SpecDefinition {
  id: string;
  label: string;
  /** Значение, одинаковое для обеих моделей */
  value?: string;
  /** Пункты комплектации, одинаковые для обеих моделей */
  items?: string[];
  /** Значения по моделям: в блоке характеристик выводится значение выбранной модели */
  byModel?: Record<MillModelId, string>;
  /** false — честная заглушка «Уточните у специалиста» */
  confirmed: boolean;
}

export interface ProductItem {
  id: string;
  index: string;
  name: string;
  description: string;
  image: string;
  width: number;
  height: number;
  alt: string;
}

export interface ProcessStep {
  index: string;
  title: string;
  text: string;
  /** Номер схематичной иллюстрации (1–4) */
  art: 1 | 2 | 3 | 4;
}

export interface AdvantageItem {
  id: string;
  icon: IconName;
  title: string;
  text: string;
  variant: 'terracotta' | 'cream' | 'sand' | 'outline' | 'olive';
  area: 'a' | 'b' | 'c' | 'd' | 'e' | 'f';
  /** Крупная цифра или короткий акцент на карточке */
  stat?: string;
  statLabel?: string;
}

export interface AudienceScenario {
  id: string;
  index: string;
  tag: string;
  icon: IconName;
  title: string;
  text: string;
  image: string;
  width: number;
  height: number;
  alt: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface GalleryItem {
  id: string;
  /** Тип медиа: фото показывается как есть, видео — с постером и плеером в лайтбоксе */
  type: 'image' | 'video';
  /** Фото (WebP) или видеофайл (MP4) */
  src: string;
  /** Кадр-обложка для видео (WebP) */
  poster?: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  /** Короткая метка на карточке: этап производства или место */
  location: string;
  /** Описание для лайтбокса */
  description: string;
  /** Длительность видео в секундах */
  duration?: number;
  area: 'a' | 'b' | 'c' | 'd' | 'e' | 'f' | 'g' | 'h';
}

export interface CreditItem {
  /** Файл в public/images, к которому относится атрибуция */
  asset: string;
  title: string;
  author: string;
  license: string;
  licenseUrl?: string;
  sourceUrl: string;
  source: 'Wikimedia Commons' | 'Flickr';
}

export type IconName =
  | 'arrow-right'
  | 'arrow-up-right'
  | 'arrow-down'
  | 'chevron-down'
  | 'chevron-left'
  | 'chevron-right'
  | 'plus'
  | 'minus'
  | 'close'
  | 'menu'
  | 'check'
  | 'copy'
  | 'zoom'
  | 'play'
  | 'mail'
  | 'whatsapp'
  | 'instagram'
  | 'phone'
  | 'chat'
  | 'stone'
  | 'shield'
  | 'mill'
  | 'truck'
  | 'route'
  | 'seeds'
  | 'home'
  | 'workshop'
  | 'gift';
