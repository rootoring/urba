<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { navLinks, siteConfig } from '~/config/site';

const route = useRoute();
const scrolled = ref(false);
const menuOpen = ref(false);

const isHome = computed(() => route.path === '/');
/** Плотная «кремовая» шапка: после прокрутки или на внутренних страницах */
const solid = computed(() => scrolled.value || !isHome.value);

let rafId = 0;
function handleScroll() {
  if (rafId) return;
  rafId = window.requestAnimationFrame(() => {
    rafId = 0;
    scrolled.value = window.scrollY > 24;
  });
}

onMounted(() => {
  handleScroll();
  window.addEventListener('scroll', handleScroll, { passive: true });
});

onBeforeUnmount(() => {
  window.removeEventListener('scroll', handleScroll);
  if (rafId) window.cancelAnimationFrame(rafId);
});

watch(
  () => route.fullPath,
  () => {
    menuOpen.value = false;
  },
);
</script>

<template>
  <header class="header" :class="{ 'header--solid': solid }">
    <div class="header__inner container">
      <NuxtLink
        to="/"
        class="header__brand"
        :aria-label="`${siteConfig.brandName} — на главную`"
      >
        <SiteLogo :tone="solid ? 'dark' : 'light'" />
      </NuxtLink>

      <nav class="header__nav" aria-label="Основная навигация">
        <template v-for="link in navLinks" :key="link.hash">
          <a v-if="isHome" :href="`#${link.hash}`" class="header__link">{{ link.label }}</a>
          <NuxtLink v-else :to="`/#${link.hash}`" class="header__link">
            {{ link.label }}
          </NuxtLink>
        </template>
      </nav>

      <div class="header__actions">
        <AppButton
          :href="siteConfig.contacts.whatsappUrl"
          size="sm"
          icon="whatsapp"
          icon-left
          class="header__cta"
        >
          Написать в WhatsApp
        </AppButton>

        <button
          type="button"
          class="header__burger"
          :aria-expanded="menuOpen"
          aria-controls="mobile-menu"
          :aria-label="menuOpen ? 'Закрыть меню' : 'Открыть меню'"
          @click="menuOpen = true"
        >
          <AppIcon name="menu" />
        </button>
      </div>
    </div>
  </header>

  <MobileMenu :open="menuOpen" @close="menuOpen = false" />
</template>

<style scoped lang="scss">
.header {
  position: fixed;
  top: 0;
  right: 0;
  left: 0;
  z-index: $z-header;
  height: $header-h;
  color: $cream;
  background: linear-gradient(180deg, rgba(22, 21, 16, 0.62) 0%, rgba(22, 21, 16, 0) 100%);
  border-bottom: 1px solid transparent;
  transition:
    color $dur $ease-out,
    background-color $dur $ease-out,
    border-color $dur $ease-out,
    box-shadow $dur $ease-out;
  --focus-color: #{$gold-soft};

  @supports (backdrop-filter: blur(1px)) {
    &.header--solid {
      background-color: rgba(245, 240, 231, 0.9);
      backdrop-filter: blur(16px) saturate(1.15);
    }
  }
}

.header--solid {
  color: $ink;
  background-color: rgba(245, 240, 231, 0.95);
  border-bottom-color: $line;
  box-shadow: 0 14px 34px -28px rgba(27, 26, 21, 0.55);
  --focus-color: #{$terracotta};
}

.header__inner {
  display: flex;
  align-items: center;
  gap: 1rem;
  height: 100%;
}

.header__brand {
  display: inline-flex;
  flex: none;
  align-items: center;
  min-height: 44px;
  border-radius: $radius-xs;
}

.header__nav {
  display: none;
  gap: clamp(1rem, 1.5vw, 1.75rem);
  align-items: center;
  margin-inline: auto;

  @include up('xl') {
    display: flex;
  }
}

.header__link {
  position: relative;
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 0 0.15rem;
  font-size: 0.875rem;
  font-weight: 500;
  line-height: 1.3;
  color: inherit;
  letter-spacing: 0.01em;
  white-space: nowrap;
  opacity: 0.88;
  transition:
    color $dur $ease-out,
    opacity $dur $ease-out;

  &::after {
    position: absolute;
    right: 0;
    bottom: 0.6rem;
    left: 0;
    height: 1.5px;
    content: '';
    background-color: $gold-soft;
    transform: scaleX(0);
    transform-origin: left center;
    transition: transform $dur $ease-out;
  }

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      opacity: 1;

      &::after {
        transform: scaleX(1);
      }
    }
  }

  &:focus-visible {
    opacity: 1;

    &::after {
      transform: scaleX(1);
    }
  }
}

.header--solid .header__link::after {
  background-color: $terracotta;
}

.header__actions {
  display: flex;
  gap: 0.65rem;
  align-items: center;
  margin-left: auto;

  @include up('xl') {
    margin-left: 0;
  }
}

.header__cta {
  display: none;

  @include up('md') {
    display: inline-flex;
  }
}

.header__burger {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 46px;
  height: 46px;
  color: inherit;
  border: 1.5px solid currentColor;
  border-radius: 50%;
  transition:
    color $dur $ease-out,
    background-color $dur $ease-out,
    border-color $dur $ease-out;

  :deep(.icon) {
    width: 22px;
    height: 22px;
  }

  @include up('xl') {
    display: none;
  }

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      color: $ink;
      background-color: $cream;
      border-color: $cream;
    }
  }
}

.header--solid .header__burger {
  @media (hover: hover) and (pointer: fine) {
    &:hover {
      color: $cream;
      background-color: $ink;
      border-color: $ink;
    }
  }
}
</style>
