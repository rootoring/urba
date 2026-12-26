import type { NavLink } from '~/types/content';

/**
 * ВНИМАНИЕ: название бренда, подзаголовок, марка и адрес сайта — временные заглушки.
 * Актуальные контакты (телефон, WhatsApp). Instagram временно скрыт на сайте.
 * Все значения собраны в одном месте, чтобы их было легко обновить.
 */
export const siteConfig = {
  brandName: 'Жернова Дагестана',
  brandSubtitle: 'мельница на каменных жерновах',
  brandMark: 'ЖД',
  siteUrl: 'https://example.com',
  contacts: {
    phoneDisplay: '+7 928 684-04-94',
    phoneHref: 'tel:+79286840494',
    whatsappUrl: 'https://wa.me/79286840494',
    // Instagram временно скрыт на сайте: чтобы вернуть, раскомментируйте поля
    // и блоки с пометкой «Instagram скрыт» в компонентах и pages/index.vue.
    // instagramHandle: '@urbech__05__',
    // instagramUrl: 'https://www.instagram.com/urbech__05__/',
  },
  copyrightYear: 2026,
  legalNote: 'Информация на сайте не является публичной офертой. Стоимость и характеристики уточняйте у специалиста.',
} as const;

export const navLinks: NavLink[] = [
  { label: 'Традиция', hash: 'heritage' },
  { label: 'Мельница', hash: 'equipment' },
  { label: 'Модели', hash: 'models' },
  { label: 'Принцип работы', hash: 'process' },
  { label: 'Продукты', hash: 'products' },
  { label: 'Вопросы', hash: 'faq' },
];

export const mobileNavLinks: NavLink[] = [
  { label: 'Традиция', hash: 'heritage' },
  { label: 'Мельница', hash: 'equipment' },
  { label: 'Модели', hash: 'models' },
  { label: 'Принцип работы', hash: 'process' },
  { label: 'Продукты', hash: 'products' },
  { label: 'Преимущества', hash: 'advantages' },
  { label: 'Кому подойдёт', hash: 'audience' },
  { label: 'Характеристики', hash: 'specs' },
  { label: 'Галерея', hash: 'gallery' },
  { label: 'Вопросы', hash: 'faq' },
];

export const footerNav: Array<{ title: string; links: NavLink[] }> = [
  {
    title: 'Оборудование',
    links: [
      { label: 'О мельнице', hash: 'equipment' },
      { label: 'Модели и размеры', hash: 'models' },
      { label: 'Принцип работы', hash: 'process' },
      { label: 'Характеристики', hash: 'specs' },
    ],
  },
  {
    title: 'Покупателю',
    links: [
      { label: 'Что можно готовить', hash: 'products' },
      { label: 'Преимущества', hash: 'advantages' },
      { label: 'Кому подойдёт', hash: 'audience' },
      { label: 'Галерея', hash: 'gallery' },
      { label: 'Вопросы и ответы', hash: 'faq' },
    ],
  },
];
