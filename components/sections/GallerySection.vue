<script setup lang="ts">
import { ref } from 'vue';
import { galleryItems } from '~/data/gallery';
import { formatDuration } from '~/utils/format';

const activeIndex = ref<number | null>(null);

function open(index: number) {
  activeIndex.value = index;
}

function close() {
  activeIndex.value = null;
}
</script>

<template>
  <section
    id="gallery"
    class="gallery section section--night section--textured theme-dark"
    aria-labelledby="gallery-title"
  >
    <div class="container">
      <div class="gallery__head">
        <SectionHeading
          v-reveal
          index="09"
          eyebrow="Галерея"
          title-id="gallery-title"
          tone="light"
          title="От заготовки до готовой мельницы"
          lead="Как рождается мельница на каменных жерновах: заготовки, обработка камня, готовые мельницы и их установка у заказчиков."
        />
        <p v-reveal="1" class="gallery__hint">
          <AppIcon name="zoom" />
          <span>Нажмите на фото или видео, чтобы открыть его в полном размере</span>
        </p>
      </div>

      <ul class="gallery__grid">
        <li
          v-for="(item, i) in galleryItems"
          :key="item.id"
          v-reveal="(i % 3) + 1"
          class="gallery__cell"
          :class="`gallery__cell--${item.area}`"
        >
          <button
            type="button"
            class="gallery__item"
            :class="{ 'gallery__item--video': item.type === 'video' }"
            :aria-label="
              item.type === 'video'
                ? `Открыть видео: ${item.caption}`
                : `Открыть фото: ${item.caption}`
            "
            @click="open(i)"
          >
            <img
              :src="item.type === 'video' ? item.poster : item.src"
              :width="item.width"
              :height="item.height"
              :alt="item.alt"
              loading="lazy"
              decoding="async"
            >
            <span v-if="item.type === 'video'" class="gallery__badge" aria-hidden="true">
              <AppIcon name="play" />
              <span v-if="item.duration">{{ formatDuration(item.duration) }}</span>
            </span>
            <span class="gallery__overlay" aria-hidden="true">
              <span class="gallery__zoom">
                <AppIcon :name="item.type === 'video' ? 'play' : 'zoom'" />
              </span>
              <span class="gallery__caption">
                <strong class="gallery__caption-title">{{ item.caption }}</strong>
                <small class="gallery__caption-meta">
                  {{ item.location }}<template v-if="item.type === 'video'"> · видео</template>
                </small>
              </span>
            </span>
          </button>
        </li>
      </ul>

      <p v-reveal class="gallery__note">
        В галерее — собственные фотографии и видео производства: заготовки жерновов, обработка
        камня, готовые мельницы и их установка. Видео открываются в лайтбоксе со звуком.
      </p>
    </div>

    <GalleryLightbox
      :items="galleryItems"
      :index="activeIndex"
      @update:index="activeIndex = $event"
      @close="close"
    />
  </section>
</template>

<style scoped lang="scss">
.gallery {
  overflow: hidden;
}

.gallery__head {
  display: flex;
  flex-wrap: wrap;
  gap: 1.25rem 2rem;
  align-items: flex-end;
  justify-content: space-between;

  :deep(.section-heading) {
    margin-bottom: 0;
  }
}

.gallery__hint {
  display: inline-flex;
  gap: 0.55rem;
  align-items: center;
  max-width: 18rem;
  font-size: 0.8125rem;
  line-height: 1.5;
  color: $on-dark-mute;

  :deep(.icon) {
    flex: none;
    width: 1.1rem;
    height: 1.1rem;
    color: $gold-soft;
  }
}

.gallery__grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  grid-template-rows: repeat(4, clamp(8.5rem, 13vw, 13.25rem));
  grid-template-areas:
    'a a b c'
    'a a b c'
    'e f f d'
    'e g h d';
  gap: clamp(0.6rem, 1.3vw, 1.1rem);
  margin-top: clamp(2rem, 4vw, 3rem);
}

.gallery__cell {
  min-width: 0;
  min-height: 0;

  &--a {
    grid-area: a;
  }

  &--b {
    grid-area: b;
  }

  &--c {
    grid-area: c;
  }

  &--d {
    grid-area: d;
  }

  &--e {
    grid-area: e;
  }

  &--f {
    grid-area: f;
  }

  &--g {
    grid-area: g;
  }

  &--h {
    grid-area: h;
  }
}

.gallery__item {
  position: relative;
  display: block;
  width: 100%;
  height: 100%;
  overflow: hidden;
  text-align: left;
  background-color: $night-soft;
  border-radius: 4px;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 1.05s $ease-out;
  }

  &:focus-visible {
    outline-offset: 4px;
  }
}

.gallery__cell--a .gallery__item img {
  object-position: center 55%;
}

.gallery__cell--c .gallery__item img {
  object-position: center 55%;
}

.gallery__cell--e .gallery__item img {
  object-position: center 42%;
}

.gallery__cell--f .gallery__item img {
  object-position: center 46%;
}

.gallery__badge {
  position: absolute;
  top: clamp(0.6rem, 1.2vw, 0.9rem);
  left: clamp(0.6rem, 1.2vw, 0.9rem);
  z-index: 1;
  display: inline-flex;
  gap: 0.35rem;
  align-items: center;
  padding: 0.35rem 0.6rem;
  font-size: 0.75rem;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  line-height: 1;
  color: $on-dark;
  pointer-events: none;
  background-color: rgba($night, 0.68);
  border: 1px solid rgba($cream, 0.24);
  border-radius: $radius-pill;
  backdrop-filter: blur(6px);

  :deep(.icon) {
    width: 0.75rem;
    height: 0.75rem;
    color: $gold-soft;
  }
}

.gallery__overlay {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: clamp(0.75rem, 1.5vw, 1.15rem);
  pointer-events: none;
  background: linear-gradient(
    180deg,
    rgba($night, 0) 42%,
    rgba($night, 0.55) 74%,
    rgba($night, 0.88) 100%
  );
}

.gallery__zoom {
  position: absolute;
  top: clamp(0.7rem, 1.4vw, 1.05rem);
  right: clamp(0.7rem, 1.4vw, 1.05rem);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  color: $ink;
  background-color: rgba($cream, 0.92);
  border-radius: 50%;
  opacity: 0;
  transform: scale(0.85);
  transition:
    opacity $dur $ease-out,
    transform $dur $ease-out;

  :deep(.icon) {
    width: 19px;
    height: 19px;
  }
}

.gallery__caption {
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  line-height: 1.3;
}

.gallery__caption-title {
  font-family: $font-display;
  font-size: clamp(1.05rem, 0.95rem + 0.45vw, 1.4rem);
  font-weight: 400;
  color: $on-dark;
}

.gallery__caption-meta {
  font-size: 0.75rem;
  color: $on-dark-soft;
  letter-spacing: 0.04em;
}

@media (hover: hover) and (pointer: fine) {
  .gallery__item:hover {
    img {
      transform: scale(1.055);
    }

    .gallery__zoom {
      opacity: 1;
      transform: scale(1);
    }
  }
}

.gallery__item:focus-visible {
  .gallery__zoom {
    opacity: 1;
    transform: scale(1);
  }
}

.gallery__note {
  max-width: 54rem;
  margin-top: clamp(1.5rem, 3vw, 2.25rem);
  font-size: 0.8125rem;
  line-height: 1.65;
  color: $on-dark-mute;
}

@include down('lg') {
  .gallery__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    grid-template-rows: repeat(10, clamp(7rem, 23vw, 12.5rem));
    grid-template-areas:
      'a a'
      'a a'
      'b c'
      'b c'
      'd e'
      'd e'
      'f f'
      'f f'
      'g h'
      'g h';
  }
}

@include down('sm') {
  .gallery__grid {
    display: flex;
    flex-direction: column;
  }

  .gallery__cell {
    aspect-ratio: 4 / 3;
  }

  .gallery__cell--a {
    aspect-ratio: 4 / 3.4;
  }

  .gallery__cell--b,
  .gallery__cell--c,
  .gallery__cell--d,
  .gallery__cell--e {
    aspect-ratio: 4 / 4.8;
  }
}
</style>
