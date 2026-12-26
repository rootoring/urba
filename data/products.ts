import type { ProductItem } from '~/types/content';

/** Продукты, которые обычно готовят из перетёртых семян и орехов. Фото — иллюстративные. */
export const products: ProductItem[] = [
  {
    id: 'flax',
    index: '01',
    name: 'Льняной урбеч',
    description:
      'Классика дагестанского стола: мягкая паста из перетёртых семян льна с тонким ореховым послевкусием.',
    image: '/images/product-flax.webp',
    width: 1000,
    height: 750,
    alt: 'Семена льна крупным планом',
  },
  {
    id: 'pumpkin',
    index: '02',
    name: 'Тыквенный урбеч',
    description:
      'Паста из семян тыквы с насыщенным вкусом и нежной текстурой — для каш, тостов и десертов.',
    image: '/images/product-pumpkin.webp',
    width: 1000,
    height: 750,
    alt: 'Тыквенные семечки крупным планом',
  },
  {
    id: 'apricot',
    index: '03',
    name: 'Абрикосовый урбеч',
    description:
      'Традиционный урбеч из ядрышек абрикосовых косточек: густой, бархатистый, с лёгкой горчинкой.',
    image: '/images/urbech-bowl.webp',
    width: 1100,
    height: 1471,
    alt: 'Миска абрикосового урбеча с ложкой',
  },
  {
    id: 'sesame',
    index: '04',
    name: 'Кунжутная паста',
    description:
      'Тахини — основа хумуса, соусов и восточных сладостей. Однородная паста из перетёртого кунжута.',
    image: '/images/product-sesame.webp',
    width: 1000,
    height: 1000,
    alt: 'Кунжутная паста тахини в миске',
  },
  {
    id: 'almond',
    index: '05',
    name: 'Миндальная паста',
    description:
      'Паста из перетёртого миндаля для тостов, смузи и домашней выпечки. Натуральный ореховый вкус.',
    image: '/images/product-almond.webp',
    width: 1000,
    height: 750,
    alt: 'Миндаль крупным планом',
  },
  {
    id: 'peanut',
    index: '06',
    name: 'Арахисовая паста',
    description:
      'Знакомая с детства ореховая паста для завтраков и десертов — из перетёртого арахиса.',
    image: '/images/product-peanut.webp',
    width: 1000,
    height: 750,
    alt: 'Арахисовая паста в миске',
  },
];
