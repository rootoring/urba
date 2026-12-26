import type { AudienceScenario } from '~/types/content';

/** Три сценария использования. Фотографии — иллюстративные. */
export const audiences: AudienceScenario[] = [
  {
    id: 'home',
    index: '01',
    tag: 'Для дома',
    icon: 'home',
    title: 'Семейная кухня',
    text: 'Готовьте свежий урбеч, тахини и ореховые пасты дома — из ингредиентов, в которых уверены.',
    image: '/images/audience-home.webp',
    width: 1100,
    height: 825,
    alt: 'Стеклянная банка домашней ореховой пасты на деревянном столе',
  },
  {
    id: 'business',
    index: '02',
    tag: 'Для дела',
    icon: 'workshop',
    title: 'Небольшое производство',
    text: 'Если вы готовите урбеч на продажу или для своей кофейни, специалист подберёт модель под ваши объёмы и задачи.',
    image: '/images/audience-business.webp',
    width: 1400,
    height: 788,
    alt: 'Мельница на каменных жерновах для тахини в небольшом производстве',
  },
  {
    id: 'gift',
    index: '03',
    tag: 'В подарок',
    icon: 'gift',
    title: 'Ценителям традиций',
    text: 'Тот случай, когда подарок — не просто вещь, а ремесло и память о вкусе детства.',
    image: '/images/dusk-khuchada.webp',
    width: 1600,
    height: 1068,
    alt: 'Сумерки над горными хребтами Дагестана',
  },
];
