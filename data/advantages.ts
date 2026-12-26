import type { AdvantageItem } from '~/types/content';

/** Только подтверждённые факты: камень, две модели, гарантия 1 год, условия доставки, традиция. */
export const advantages: AdvantageItem[] = [
  {
    id: 'warranty',
    icon: 'shield',
    title: 'Гарантия на всю продукцию',
    text: 'Гарантия 1 год распространяется на всю продукцию.',
    variant: 'terracotta',
    area: 'a',
    stat: '1',
    statLabel: 'год гарантии',
  },
  {
    id: 'stone',
    icon: 'stone',
    title: 'Натуральный кремнистый песчаник',
    text: 'Жернова изготовлены из природного камня — без искусственных заменителей.',
    variant: 'cream',
    area: 'b',
  },
  {
    id: 'models',
    icon: 'mill',
    title: 'Две модели',
    text: 'Большая и Маленькая — отличаются диаметром жерновов.',
    variant: 'sand',
    area: 'c',
  },
  {
    id: 'delivery-dagestan',
    icon: 'truck',
    title: 'Доставка по Дагестану',
    text: 'Бесплатно — в любой уголок республики.',
    variant: 'cream',
    area: 'd',
  },
  {
    id: 'delivery-russia',
    icon: 'route',
    title: 'Доставка по России',
    text: 'В другие регионы отправляем транспортными компаниями.',
    variant: 'outline',
    area: 'e',
  },
  {
    id: 'tradition',
    icon: 'seeds',
    title: 'Живая традиция',
    text: 'Жерновой способ перетирания семян и орехов — тот самый вкус урбеча из дагестанских сёл.',
    variant: 'olive',
    area: 'f',
  },
];
