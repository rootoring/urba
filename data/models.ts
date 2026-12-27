import type { MillModel, SpecDefinition } from '~/types/content';

/** Модели линейки: диаметры жерновов используются в карточках и схеме. */
export const millModels: MillModel[] = [
  {
    id: 'large',
    index: '01',
    name: 'Большая',
    eyebrow: 'Старшая модель линейки',
    upperStone: 82,
    lowerStone: 86,
    summary:
      'Флагманская модель с жерновами большего диаметра: верхний камень — 82 см, нижний — 86 см. Для тех, кому важен масштаб.',
    tone: 'light',
  },
  {
    id: 'small',
    index: '02',
    name: 'Маленькая',
    eyebrow: 'Компактная модель линейки',
    upperStone: 70,
    lowerStone: 74,
    summary:
      'Младшая модель линейки: верхний камень — 70 см, нижний — 74 см. Разумный выбор, когда пространство имеет значение.',
    tone: 'dark',
  },
];

/**
 * Строки характеристик выбранной модели.
 * byModel — значение для конкретной модели;
 * value / items — общее значение для обеих моделей;
 * confirmed: false — честная заглушка «Уточните у специалиста».
 */
export const specRows: SpecDefinition[] = [
  {
    id: 'material',
    label: 'Материал жерновов',
    value: 'Натуральный кремнистый песчаник',
    confirmed: true,
  },
  {
    id: 'weight',
    label: 'Вес',
    byModel: { large: '850 кг', small: '500 кг' },
    confirmed: true,
  },
  {
    id: 'height',
    label: 'Высота',
    byModel: { large: '180 см', small: '180 см' },
    confirmed: true,
  },
  {
    id: 'width',
    label: 'Ширина',
    byModel: { large: '100 см', small: '90 см' },
    confirmed: true,
  },
  {
    id: 'length',
    label: 'Длина',
    byModel: { large: '140 см', small: '130 см' },
    confirmed: true,
  },
  {
    id: 'capacity',
    label: 'Производительность',
    byModel: { large: '15–20 кг', small: '10–15 кг' },
    confirmed: true,
  },
  {
    id: 'power',
    label: 'Мощность',
    value: '5,5 кВт',
    confirmed: true,
  },
  {
    id: 'voltage',
    label: 'Напряжение',
    value: '380 В',
    confirmed: true,
  },
  {
    id: 'package',
    label: 'Комплектация',
    items: [
      'Мельница на каменных жерновах',
      'Загрузочный бункер',
      'Электродвигатель',
      'Частотный преобразователь',
    ],
    confirmed: true,
  },
  {
    id: 'warranty',
    label: 'Гарантия',
    value: '1 год на всю продукцию',
    confirmed: true,
  },
  {
    id: 'delivery-dagestan',
    label: 'Доставка по Дагестану',
    value: 'Бесплатно',
    confirmed: true,
  },
  {
    id: 'delivery-russia',
    label: 'Доставка в другие регионы России',
    value: 'Транспортными компаниями',
    confirmed: true,
  },
  {
    id: 'delivery-world',
    label: 'Доставка за пределы России',
    value: 'Транспортными компаниями (Уточните у специалиста)',
    confirmed: true,
  },
  {
    id: 'price',
    label: 'Стоимость',
    value: 'Уточните у специалиста',
    confirmed: false,
  },
];
