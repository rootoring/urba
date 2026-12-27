<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import type { GalleryItem } from '~/types/content';
import { formatDuration } from '~/utils/format';

const props = defineProps<{
  items: GalleryItem[];
  /** Индекс открытого медиа или null, если просмотр закрыт */
  index: number | null;
}>();

const emit = defineEmits<{
  close: [];
  'update:index': [value: number];
}>();

const dialogRef = ref<HTMLElement | null>(null);
const isOpen = computed(() => props.index !== null);
const currentIndex = computed(() => props.index ?? 0);
const current = computed<GalleryItem | null>(() => props.items[currentIndex.value] ?? null);

const { lock, unlock } = useScrollLock();
let locked = false;

useFocusTrap(dialogRef, isOpen);

function lockPage() {
  if (locked) return;
  locked = true;
  lock();
}

function unlockPage() {
  if (!locked) return;
  locked = false;
  unlock();
}

function close() {
  emit('close');
}

function go(step: number) {
  if (props.index === null) return;
  const total = props.items.length;
  if (total === 0) return;
  emit('update:index', (props.index + step + total) % total);
}

function handleKeydown(event: KeyboardEvent) {
  if (!isOpen.value) return;
  if (event.key === 'Escape') {
    event.preventDefault();
    close();
  } else if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    // Стрелки на активном видео управляют перемоткой, а не слайдами
    if (event.target instanceof HTMLVideoElement) return;
    event.preventDefault();
    go(event.key === 'ArrowLeft' ? -1 : 1);
  }
}

watch(isOpen, (open) => {
  if (!import.meta.client) return;
  if (open) lockPage();
  else unlockPage();
});

onMounted(() => {
  window.addEventListener('keydown', handleKeydown);
});

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown);
  unlockPage();
});
</script>

<template>
  <Teleport to="body">
    <Transition name="lightbox">
      <div
        v-if="isOpen && current"
        ref="dialogRef"
        class="lightbox theme-dark"
        role="dialog"
        aria-modal="true"
        aria-label="Просмотр галереи"
        tabindex="-1"
        @click.self="close"
      >
        <button
          type="button"
          class="lightbox__close"
          aria-label="Закрыть просмотр"
          data-autofocus
          @click="close"
        >
          <AppIcon name="close" />
        </button>

        <div class="lightbox__shell">
          <button
            type="button"
            class="lightbox__nav lightbox__nav--prev"
            aria-label="Предыдущий слайд"
            @click="go(-1)"
          >
            <AppIcon name="chevron-left" />
          </button>

          <figure class="lightbox__figure">
            <Transition name="lightbox-img" mode="out-in">
              <video
                v-if="current.type === 'video'"
                :key="current.id"
                :src="current.src"
                :poster="current.poster"
                :width="current.width"
                :height="current.height"
                :aria-label="current.alt"
                class="lightbox__video"
                controls
                playsinline
                preload="metadata"
              >
                Ваш браузер не поддерживает воспроизведение видео.
              </video>
              <img
                v-else
                :key="current.id"
                :src="current.src"
                :width="current.width"
                :height="current.height"
                :alt="current.alt"
                class="lightbox__image"
                decoding="async"
              >
            </Transition>
            <figcaption class="lightbox__caption">
              <span class="lightbox__counter numeral">
                {{ currentIndex + 1 }} / {{ items.length }}
              </span>
              <span class="lightbox__text">
                <strong class="lightbox__title">{{ current.caption }}</strong>
                <span class="lightbox__description">{{ current.description }}</span>
                <small class="lightbox__meta">
                  {{ current.location }}<template v-if="current.type === 'video'"> · видео</template>
                  <template v-if="current.type === 'video' && current.duration">
                    · {{ formatDuration(current.duration) }}
                  </template>
                </small>
              </span>
            </figcaption>
          </figure>

          <button
            type="button"
            class="lightbox__nav lightbox__nav--next"
            aria-label="Следующий слайд"
            @click="go(1)"
          >
            <AppIcon name="chevron-right" />
          </button>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped lang="scss">
.lightbox {
  position: fixed;
  inset: 0;
  z-index: $z-lightbox;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: clamp(3.75rem, 6vw, 5rem) clamp(0.75rem, 3vw, 2.5rem) clamp(1rem, 3vw, 2.5rem);
  overflow-y: auto;
  color: $on-dark;
  background-color: rgba($night, 0.95);
  backdrop-filter: blur(10px);
  --focus-color: #{$gold-soft};

  &:focus {
    outline: none;
  }
}

.lightbox__close {
  position: fixed;
  top: max(1rem, env(safe-area-inset-top));
  right: max(1rem, env(safe-area-inset-right));
  z-index: 2;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  color: $on-dark;
  background-color: rgba($cream, 0.08);
  border: 1px solid rgba($cream, 0.28);
  border-radius: 50%;
  transition:
    color $dur $ease-out,
    background-color $dur $ease-out,
    border-color $dur $ease-out;

  :deep(.icon) {
    width: 22px;
    height: 22px;
  }

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      color: $ink;
      background-color: $cream;
      border-color: $cream;
    }
  }
}

.lightbox__shell {
  display: grid;
  grid-template-columns: 48px minmax(0, 1fr) 48px;
  gap: clamp(0.5rem, 2vw, 1.5rem);
  align-items: center;
  width: 100%;
  max-width: 86rem;
  margin: auto;
}

.lightbox__nav {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  color: $on-dark;
  background-color: rgba($cream, 0.08);
  border: 1px solid rgba($cream, 0.28);
  border-radius: 50%;
  transition:
    color $dur $ease-out,
    background-color $dur $ease-out,
    border-color $dur $ease-out;

  :deep(.icon) {
    width: 24px;
    height: 24px;
  }

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      color: $ink;
      background-color: $cream;
      border-color: $cream;
    }
  }
}

.lightbox__figure {
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: 0;
  margin: 0;
}

.lightbox__image,
.lightbox__video {
  width: auto;
  max-width: 100%;
  height: auto;
  max-height: min(70vh, calc(100dvh - 12rem));
  object-fit: contain;
  background-color: $night;
  border-radius: 4px;
  box-shadow: $shadow-lg;
}

.lightbox__caption {
  display: flex;
  gap: 0.85rem;
  align-items: flex-start;
  justify-content: center;
  max-width: 48rem;
  margin-top: 1rem;
  text-align: left;
}

.lightbox__counter {
  flex: none;
  padding: 0.3rem 0.7rem;
  margin-top: 0.1rem;
  font-size: 0.95rem;
  color: $ink;
  background-color: $sand;
  border-radius: $radius-pill;
}

.lightbox__text {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  min-width: 0;
  line-height: 1.35;
}

.lightbox__title {
  font-family: $font-display;
  font-size: clamp(1.2rem, 1.05rem + 0.5vw, 1.5rem);
  font-weight: 400;
  color: $on-dark;
}

.lightbox__description {
  max-width: 42rem;
  font-size: 0.9rem;
  line-height: 1.5;
  color: $on-dark-soft;
}

.lightbox__meta {
  font-size: 0.8125rem;
  color: $on-dark-mute;
}

// Переходы
.lightbox-enter-active,
.lightbox-leave-active {
  transition: opacity 0.3s $ease-out;
}

.lightbox-enter-from,
.lightbox-leave-to {
  opacity: 0;
}

.lightbox-img-enter-active,
.lightbox-img-leave-active {
  transition:
    opacity 0.2s $ease-out,
    transform 0.25s $ease-out;
}

.lightbox-img-enter-from {
  opacity: 0;
  transform: scale(0.985);
}

.lightbox-img-leave-to {
  opacity: 0;
}

@include down('md') {
  .lightbox {
    align-items: center;
  }

  .lightbox__shell {
    grid-template-columns: 1fr 1fr;
    grid-template-areas:
      'figure figure'
      'prev next';
    row-gap: 1rem;
  }

  .lightbox__figure {
    grid-area: figure;
  }

  .lightbox__nav--prev {
    grid-area: prev;
    justify-self: end;
  }

  .lightbox__nav--next {
    grid-area: next;
    justify-self: start;
  }

  .lightbox__image,
  .lightbox__video {
    max-height: min(56vh, calc(100dvh - 16rem));
  }
}
</style>
