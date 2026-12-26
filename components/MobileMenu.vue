<script setup lang="ts">
import { nextTick, onBeforeUnmount, ref, watch } from 'vue';
import { mobileNavLinks, siteConfig } from '~/config/site';

const props = defineProps<{
  open: boolean;
}>();

const emit = defineEmits<{
  close: [];
}>();

const rootRef = ref<HTMLElement | null>(null);
const openRef = computed(() => props.open);
const { lock, unlock } = useScrollLock();
const isLocked = ref(false);

useFocusTrap(rootRef, openRef);

function lockPage() {
  if (isLocked.value) return;
  isLocked.value = true;
  lock();
}

function unlockPage() {
  if (!isLocked.value) return;
  isLocked.value = false;
  unlock();
}

function handleKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') {
    event.preventDefault();
    emit('close');
  }
}

watch(
  openRef,
  (isOpen) => {
    if (!import.meta.client) return;
    if (isOpen) {
      lockPage();
      document.addEventListener('keydown', handleKeydown);
    } else {
      unlockPage();
      document.removeEventListener('keydown', handleKeydown);
    }
  },
  { immediate: true },
);

onBeforeUnmount(() => {
  unlockPage();
  if (import.meta.client) document.removeEventListener('keydown', handleKeydown);
});

/** Закрыть меню, затем плавно прокрутить к нужной секции */
async function navigate(hash: string) {
  emit('close');
  await nextTick();
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.setTimeout(() => {
    const target = document.getElementById(hash);
    if (!target) return;
    target.scrollIntoView({
      behavior: reduce ? 'auto' : 'smooth',
      block: 'start',
    });
    history.replaceState(null, '', `#${hash}`);
  }, 70);
}
</script>

<template>
  <Teleport to="body">
    <Transition name="menu">
      <div
        v-if="open"
        id="mobile-menu"
        ref="rootRef"
        class="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Меню сайта"
        tabindex="-1"
      >
        <div class="mobile-menu__top container">
          <NuxtLink
            to="/"
            class="mobile-menu__brand"
            :aria-label="`${siteConfig.brandName} — на главную`"
            @click="emit('close')"
          >
            <SiteLogo tone="dark" />
          </NuxtLink>
          <button
            type="button"
            class="mobile-menu__close"
            aria-label="Закрыть меню"
            data-autofocus
            @click="emit('close')"
          >
            <AppIcon name="close" />
          </button>
        </div>

        <div class="mobile-menu__body container">
          <nav class="mobile-menu__nav" aria-label="Меню сайта">
            <ul class="mobile-menu__list">
              <li v-for="(link, i) in mobileNavLinks" :key="link.hash" class="mobile-menu__item">
                <a
                  :href="`#${link.hash}`"
                  class="mobile-menu__link"
                  @click.prevent="navigate(link.hash)"
                >
                  <span class="mobile-menu__index numeral" aria-hidden="true">
                    {{ String(i + 1).padStart(2, '0') }}
                  </span>
                  <span class="mobile-menu__label">{{ link.label }}</span>
                  <AppIcon name="arrow-up-right" class="mobile-menu__arrow" />
                </a>
              </li>
            </ul>
          </nav>

          <div class="mobile-menu__aside">
            <p class="mobile-menu__note">
              Подскажем по моделям, стоимости и доставке — напишите в WhatsApp.
            </p>
            <AppButton
              :href="siteConfig.contacts.whatsappUrl"
              icon="whatsapp"
              icon-left
              block
              @click="emit('close')"
            >
              Написать в WhatsApp
            </AppButton>
            <div class="mobile-menu__contacts">
              <!-- Instagram скрыт на сайте. Чтобы вернуть — раскомментируйте блок
                   и поля instagramHandle / instagramUrl в config/site.ts. -->
              <!--
              <a
                :href="siteConfig.contacts.instagramUrl"
                class="mobile-menu__contact"
                target="_blank"
                rel="noopener noreferrer"
                @click="emit('close')"
              >
                <AppIcon name="instagram" />
                <span>Instagram · {{ siteConfig.contacts.instagramHandle }}</span>
              </a>
              -->
              <a
                :href="siteConfig.contacts.phoneHref"
                class="mobile-menu__contact"
                @click="emit('close')"
              >
                <AppIcon name="phone" />
                <span>{{ siteConfig.contacts.phoneDisplay }}</span>
              </a>
            </div>
          </div>
        </div>

        <div class="mobile-menu__ornament" aria-hidden="true">
          <OrnamentBand tone="gold" />
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped lang="scss">
.mobile-menu {
  position: fixed;
  inset: 0;
  z-index: $z-menu;
  display: flex;
  flex-direction: column;
  color: $ink;
  background-color: $cream;
  overflow-y: auto;
  overscroll-behavior: contain;

  &:focus {
    outline: none;
  }
}

.mobile-menu__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  min-height: $header-h;
  padding-block: 0.75rem;
  border-bottom: 1px solid $line;
}

.mobile-menu__brand {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  border-radius: $radius-xs;
}

.mobile-menu__close {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 46px;
  height: 46px;
  color: $ink;
  border: 1.5px solid $line-strong;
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
      color: $cream;
      background-color: $ink;
      border-color: $ink;
    }
  }
}

.mobile-menu__body {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 2rem;
  padding-top: clamp(1.25rem, 3vw, 2.25rem);
  padding-bottom: 2rem;

  @include up('lg') {
    display: grid;
    grid-template-columns: minmax(0, 1.25fr) minmax(0, 0.75fr);
    gap: 3rem;
    align-items: start;
  }
}

.mobile-menu__list {
  display: grid;
  grid-template-columns: 1fr;

  @include up('md') {
    grid-template-columns: 1fr 1fr;
    column-gap: 2.5rem;
  }

  @include up('lg') {
    grid-template-columns: 1fr;
  }
}

.mobile-menu__item {
  border-bottom: 1px solid $line;
}

.mobile-menu__link {
  display: flex;
  align-items: center;
  gap: 0.9rem;
  min-height: 56px;
  padding-block: 0.55rem;
  transition: color $dur $ease-out;

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      color: $terracotta;

      .mobile-menu__arrow {
        color: $terracotta;
        transform: translate(3px, -3px);
      }
    }
  }
}

.mobile-menu__index {
  flex: none;
  width: 1.8rem;
  font-size: 0.95rem;
  color: $terracotta;
}

.mobile-menu__label {
  flex: 1;
  font-family: $font-display;
  font-size: clamp(1.55rem, 1.2rem + 1.6vw, 2.35rem);
  line-height: 1.12;
}

.mobile-menu__arrow {
  flex: none;
  width: 1.15rem;
  height: 1.15rem;
  color: $ink-mute;
  transition:
    transform $dur $ease-out,
    color $dur $ease-out;
}

.mobile-menu__aside {
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
  align-self: stretch;
  padding: clamp(1.25rem, 3vw, 2rem);
  color: $on-dark;
  background-color: $olive-deep;
  border-radius: $radius-md;

  --focus-color: #{$gold-soft};
}

.mobile-menu__note {
  font-size: 0.9375rem;
  line-height: 1.6;
  color: $on-dark-soft;
}

.mobile-menu__contacts {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.mobile-menu__contact {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 0.65rem;
  min-height: 46px;
  padding: 0.55rem 0.9rem;
  font-size: 0.875rem;
  font-weight: 600;
  color: $cream;
  text-align: left;
  border: 1.5px solid rgba(245, 240, 231, 0.32);
  border-radius: $radius-xs;
  transition:
    color $dur $ease-out,
    background-color $dur $ease-out,
    border-color $dur $ease-out;

  :deep(.icon) {
    flex: none;
    width: 1.05rem;
    height: 1.05rem;
  }

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      color: $ink;
      background-color: $cream;
      border-color: $cream;
    }
  }
}

.mobile-menu__ornament {
  padding-bottom: 1.25rem;
  opacity: 0.6;
}

// Появление и исчезновение панели
.menu-enter-active,
.menu-leave-active {
  transition:
    opacity 0.3s $ease-out,
    transform 0.45s $ease-out;
}

.menu-enter-from,
.menu-leave-to {
  opacity: 0;
  transform: translateX(6%);
}
</style>
