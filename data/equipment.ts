import type { IconName } from '~/types/content';

export interface EquipmentHighlight {
  icon: IconName;
  title: string;
  text: string;
}

/** Ключевые особенности мельницы — только подтверждённые факты. */
export const equipmentHighlights: EquipmentHighlight[] = [
  {
    icon: 'stone',
    title: 'Натуральный кремнистый песчаник',
    text: 'Основа жерновов — природный камень.',
  },
  {
    icon: 'mill',
    title: 'Два жернова',
    text: 'Верхний камень вращается, нижний остаётся неподвижным.',
  },
  {
    icon: 'seeds',
    title: 'Жерновой помол',
    text: 'Традиционный способ перетирания семян и орехов в пасту.',
  },
  {
    icon: 'shield',
    title: 'Гарантия 1 год',
    text: 'Распространяется на всю продукцию без исключений.',
  },
];
