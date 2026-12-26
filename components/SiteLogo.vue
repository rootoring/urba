<script setup lang="ts">
import { siteConfig } from '~/config/site';

withDefaults(
  defineProps<{
    /** light — светлый логотип на тёмном фоне, dark — тёмный на светлом */
    tone?: 'light' | 'dark';
  }>(),
  { tone: 'dark' },
);
</script>

<template>
  <span class="logo" :class="`logo--${tone}`">
    <span class="logo__mark" aria-hidden="true">
      <svg viewBox="0 0 48 48" focusable="false">
        <circle cx="24" cy="24" r="21" fill="none" class="logo__ring" stroke-width="1.6" />
        <circle cx="24" cy="24" r="16" class="logo__stone" />
        <g class="logo__furrows">
          <path
            v-for="angle in [0, 45, 90, 135, 180, 225, 270, 315]"
            :key="angle"
            d="M30 24h6"
            :transform="`rotate(${angle} 24 24)`"
          />
        </g>
        <circle cx="24" cy="24" r="5.5" class="logo__eye" />
        <circle cx="24" cy="24" r="2" class="logo__core" />
      </svg>
    </span>
    <span class="logo__text">
      <span class="logo__name">{{ siteConfig.brandName }}</span>
      <span class="logo__sub">{{ siteConfig.brandSubtitle }}</span>
    </span>
  </span>
</template>

<style scoped lang="scss">
.logo {
  display: inline-flex;
  align-items: center;
  gap: 0.8rem;
  color: $ink;
  transition: color $dur $ease-out;
}

.logo--light {
  color: $cream;
}

.logo__mark {
  flex: none;
  width: clamp(2.5rem, 2.2rem + 0.6vw, 2.9rem);
  height: clamp(2.5rem, 2.2rem + 0.6vw, 2.9rem);

  svg {
    width: 100%;
    height: 100%;
  }
}

.logo__ring {
  stroke: $gold;
}

.logo__stone {
  fill: $terracotta;
}

.logo__furrows path {
  fill: none;
  stroke: $cream;
  stroke-width: 2;
  stroke-linecap: round;
}

.logo__eye {
  fill: $ink;
}

.logo__core {
  fill: $gold;
}

.logo__text {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  min-width: 0;
}

.logo__name {
  font-family: $font-display;
  font-size: clamp(1.25rem, 1.1rem + 0.45vw, 1.5rem);
  font-weight: 400;
  line-height: 1.05;
  letter-spacing: 0.01em;
  white-space: nowrap;
}

.logo__sub {
  font-size: 0.625rem;
  font-weight: 500;
  line-height: 1.3;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  white-space: nowrap;
  opacity: 0.72;
}

@include down('xs') {
  .logo__sub {
    letter-spacing: 0.08em;
  }
}
</style>
