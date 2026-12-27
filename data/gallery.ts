
import type { GalleryItem } from '~/types/content';

/**
 * Галерея «От заготовки до готовой мельницы».
 * Только собственные фото и видео производства: исходники лежат в
 * assets-src/uploads/{photos,videos}, оптимизация — scripts/prepare-gallery.mjs.
 */
export const galleryItems: GalleryItem[] = [
  {
    id: 'finished-mills',
    type: 'image',
    src: '/images/gallery/finished-mills.webp',
    width: 1600,
    height: 1600,
    alt: 'Готовые мельницы на каменных жерновах',
    caption: 'Готовые мельницы',
    location: 'Готовая продукция',
    description:
      'Результат работы, в которой природный камень и точность исполнения объединяются в надёжное оборудование для приготовления урбеча.',
    area: 'a',
  },
  {
    id: 'millstone-blanks-pallets',
    type: 'image',
    src: '/images/gallery/millstone-blanks-pallets.webp',
    width: 1080,
    height: 1440,
    alt: 'Каменные заготовки для изготовления жерновов',
    caption: 'Отбор каменных заготовок',
    location: 'Подготовка материала',
    description:
      'Производство начинается с натурального камня. Каждая заготовка проходит подготовку перед дальнейшей обработкой и превращением в жернов.',
    area: 'c',
  },
  {
    id: 'millstone-blanks-workshop',
    type: 'image',
    src: '/images/gallery/millstone-blanks-workshop.webp',
    width: 850,
    height: 850,
    alt: 'Каменные заготовки для жерновов в мастерской',
    caption: 'Работа с натуральным камнем',
    location: 'Мастерская',
    description:
      'Каждый будущий жернов проходит несколько этапов обработки. Именно на этом этапе закладывается основа его формы и дальнейшей работы.',
    area: 'g',
  },
  {
    id: 'millstone-shaping',
    type: 'image',
    src: '/images/gallery/millstone-shaping.webp',
    width: 880,
    height: 896,
    alt: 'Механическая обработка каменного жернова',
    caption: 'Точная обработка жерновов',
    location: 'Обработка камня',
    description:
      'Формирование жернова требует точности на каждом этапе. Обработка позволяет добиться необходимой геометрии каменной рабочей поверхности.',
    area: 'h',
  },
  {
    id: 'mill-before-shipment',
    type: 'video',
    src: '/media/gallery/mill-before-shipment.mp4',
    poster: '/images/gallery/mill-before-shipment-poster.webp',
    width: 540,
    height: 960,
    alt: 'Готовая мельница перед отправкой заказчику',
    caption: 'Мельница перед отправкой',
    location: 'Перед отправкой',
    description:
      'Очередная мельница завершает производственный этап и готовится к отправке заказчику в Махачкалу.',
    duration: 22.4,
    area: 'f',
  },
  {
    id: 'second-mill',
    type: 'video',
    src: '/media/gallery/second-mill.mp4',
    poster: '/images/gallery/second-mill-poster.webp',
    width: 540,
    height: 960,
    alt: 'Работа установленной мельницы с приготовлением ореховой пасты',
    caption: 'Мельница в работе',
    location: 'Доставка и установка',
    description:
      'После доставки и установки мельница сразу приступила к работе. На видео — процесс приготовления свежей ореховой пасты.',
    duration: 30.8,
    area: 'b',
  },
  {
    id: 'installed-mill',
    type: 'video',
    src: '/media/gallery/installed-mill.mp4',
    poster: '/images/gallery/installed-mill-poster.webp',
    width: 540,
    height: 960,
    alt: 'Установленная и готовая к работе каменная мельница',
    caption: 'Установка и запуск',
    location: 'Запуск оборудования',
    description:
      'Мельница доставлена и установлена у заказчика. Оборудование готово к эксплуатации и производству натурального урбеча.',
    duration: 36.26,
    area: 'd',
  },
  {
    id: 'radiation-check',
    type: 'video',
    src: '/media/gallery/radiation-check.mp4',
    poster: '/images/gallery/radiation-check-poster.webp',
    width: 540,
    height: 960,
    alt: 'Проверка радиационного фона каменного жернова дозиметром',
    caption: 'Проверка радиационного фона',
    location: 'Контроль материала',
    description:
      'Дополнительная проверка натурального камня с помощью дозиметра. Контроль радиационного фона — важная часть внимания к безопасности используемого материала.',
    duration: 4,
    area: 'e',
  },
];
