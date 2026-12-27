<script setup lang="ts">
import { siteConfig } from '~/config/site';
import { credits } from '~/data/credits';

useSeoMeta({
  title: `Атрибуция фотографий — ${siteConfig.brandName}`,
  description:
    'Авторы, лицензии и источники иллюстративных фотографий на сайте: Wikimedia Commons и Flickr.',
  robots: 'noindex, follow',
});

const fonts = [
  {
    name: 'Oranienbaum',
    author: 'ООО «Александр Цветков» / Google Fonts',
    license: 'SIL Open Font License 1.1',
    url: 'https://fonts.google.com/specimen/Oranienbaum',
  },
  {
    name: 'Golos Text',
    author: 'Paratype',
    license: 'SIL Open Font License 1.1',
    url: 'https://fonts.google.com/specimen/Golos+Text',
  },
];
</script>

<template>
  <div class="credits section section--cream">
    <div class="container container--narrow">
      <p class="eyebrow">Служебная информация</p>
      <h1 class="credits__title display display--l">Атрибуция фотографий</h1>
      <p class="credits__lead lead">
        Иллюстративные фотографии на сайте — снимки из открытых источников (Wikimedia Commons
        и Flickr), они не являются фотографиями поставляемого оборудования. Медиа в разделе
        «Галерея» — собственные фото и видео производства, поэтому в список ниже не входят.
        Авторы, лицензии и ссылки на оригиналы иллюстраций — ниже. Изображения обрезаны
        и переведены в формат WebP для ускорения загрузки.
      </p>

      <div class="credits__note">
        <AppIcon name="shield" />
        <p>
          Если вы правообладатель и хотите уточнить атрибуцию или попросить заменить снимок —
          напишите нам, мы оперативно отреагируем. Название бренда и реквизиты на сайте пока
          являются заглушками.
        </p>
      </div>

      <h2 class="credits__heading">Фотографии</h2>
      <ul class="credits__list">
        <li v-for="item in credits" :key="item.asset" class="credit">
          <figure class="credit__thumb">
            <img
              :src="`/images/${item.asset}`"
              alt=""
              width="160"
              height="120"
              loading="lazy"
              decoding="async"
            >
          </figure>
          <div class="credit__body">
            <p class="credit__title">{{ item.title }}</p>
            <p class="credit__meta">
              <span>Автор: {{ item.author }}</span>
              <span>
                Лицензия:
                <a
                  v-if="item.licenseUrl"
                  :href="item.licenseUrl"
                  class="credits__link"
                  target="_blank"
                  rel="noopener noreferrer license"
                >
                  {{ item.license }}
                </a>
                <template v-else>{{ item.license }}</template>
              </span>
            </p>
            <p class="credit__meta">
              <span>Источник: {{ item.source }}</span>
              <span>Файл на сайте: <code>{{ item.asset }}</code></span>
            </p>
            <a
              :href="item.sourceUrl"
              class="credits__link credits__link--source"
              target="_blank"
              rel="noopener noreferrer"
            >
              Открыть оригинал
              <AppIcon name="arrow-up-right" />
            </a>
          </div>
        </li>
      </ul>

      <h2 class="credits__heading">Шрифты</h2>
      <ul class="credits__fonts">
        <li v-for="font in fonts" :key="font.name" class="credit-font">
          <span class="credit-font__name">{{ font.name }}</span>
          <span class="credit-font__meta">{{ font.author }} · {{ font.license }}</span>
          <a
            :href="font.url"
            class="credits__link"
            target="_blank"
            rel="noopener noreferrer"
          >
            Страница шрифта
          </a>
        </li>
      </ul>

      <div class="credits__back">
        <AppButton to="/" variant="secondary" icon="arrow-right">
          Вернуться на главную
        </AppButton>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.credits {
  padding-top: calc(#{$header-h} + clamp(2.25rem, 5vw, 4rem));
}

.credits__title {
  margin-top: 1rem;
  color: $ink;
}

.credits__lead {
  max-width: 46rem;
  margin-top: 1.25rem;
}

.credits__note {
  display: flex;
  gap: 0.75rem;
  align-items: flex-start;
  max-width: 46rem;
  padding: 1rem 1.25rem;
  margin-top: 1.75rem;
  font-size: 0.875rem;
  line-height: 1.6;
  color: $ink-soft;
  background-color: $cream-warm;
  border-radius: $radius-sm;

  :deep(.icon) {
    flex: none;
    width: 1.15rem;
    height: 1.15rem;
    margin-top: 0.2rem;
    color: $olive;
  }
}

.credits__heading {
  padding-top: 1.25rem;
  margin-top: clamp(2.25rem, 4vw, 3.25rem);
  margin-bottom: 1.25rem;
  font-family: $font-display;
  font-size: clamp(1.65rem, 1.4rem + 1vw, 2.25rem);
  line-height: 1.15;
  color: $ink;
  border-top: 1px solid $line;
}

.credits__list {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.credit {
  display: grid;
  grid-template-columns: 84px minmax(0, 1fr);
  gap: 1rem;
  align-items: start;
  padding: 0.85rem;
  background-color: $cream-soft;
  border: 1px solid $line;
  border-radius: $radius-sm;

  @include up('md') {
    grid-template-columns: 132px minmax(0, 1fr);
    gap: 1.25rem;
    padding: 1rem;
  }
}

.credit__thumb {
  margin: 0;
  overflow: hidden;
  background-color: $sand;
  border-radius: 4px;
  aspect-ratio: 4 / 3;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}

.credit__title {
  font-family: $font-display;
  font-size: 1.25rem;
  line-height: 1.2;
  color: $ink;
  overflow-wrap: anywhere;
}

.credit__meta {
  display: flex;
  flex-wrap: wrap;
  gap: 0.15rem 1.1rem;
  margin-top: 0.4rem;
  font-size: 0.8125rem;
  line-height: 1.55;
  color: $ink-soft;

  code {
    font-family: ui-monospace, 'Cascadia Mono', Consolas, monospace;
    font-size: 0.78em;
    color: $ink;
  }
}

.credits__link {
  color: $terracotta-deep;
  text-decoration: underline;
  text-underline-offset: 0.18em;
  transition: color $dur-fast $ease-out;

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      color: $ink;
    }
  }
}

.credits__link--source {
  display: inline-flex;
  gap: 0.35rem;
  align-items: center;
  min-height: 40px;
  margin-top: 0.35rem;
  font-size: 0.8125rem;
  font-weight: 600;

  :deep(.icon) {
    width: 0.95rem;
    height: 0.95rem;
  }
}

.credits__fonts {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.credit-font {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem 1.25rem;
  align-items: baseline;
  padding: 0.95rem 1rem;
  font-size: 0.875rem;
  background-color: $cream-soft;
  border: 1px solid $line;
  border-radius: $radius-sm;
}

.credit-font__name {
  font-family: $font-display;
  font-size: 1.25rem;
  color: $ink;
}

.credit-font__meta {
  flex: 1 1 14rem;
  color: $ink-soft;
}

.credits__back {
  margin-top: clamp(2rem, 4vw, 3rem);
}
</style>
