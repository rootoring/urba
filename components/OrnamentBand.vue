<script setup lang="ts">
import { computed, useId } from 'vue';

/**
 * Геометрический дагестанский орнамент: ромбы, ступени и точки.
 * Тянется на всю ширину, высота фиксирована (24px в координатах SVG).
 */
const props = withDefaults(
  defineProps<{
    tone?: 'gold' | 'ink' | 'light' | 'terracotta';
  }>(),
  { tone: 'gold' },
);

const rawId = useId();
const patternId = computed(() => `orn-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`);
</script>

<template>
  <svg
    class="ornament"
    :class="`ornament--${props.tone}`"
    viewBox="0 0 400 24"
    preserveAspectRatio="none"
    aria-hidden="true"
    focusable="false"
  >
    <defs>
      <pattern :id="patternId" width="64" height="24" patternUnits="userSpaceOnUse">
        <g fill="none" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round">
          <path d="M0 12 6 6l6 6-6 6-6-6Z" />
          <path d="M12 12h9M43 12h9" />
          <path d="M32 3 43 12 32 21 21 12 32 3Z" />
          <path d="M32 7.5 37.5 12 32 16.5 26.5 12 32 7.5Z" />
          <path d="M52 12l6-6 6 6-6 6-6-6Z" />
        </g>
        <circle cx="32" cy="12" r="1.5" fill="currentColor" />
      </pattern>
    </defs>
    <rect width="400" height="24" :fill="`url(#${patternId})`" />
  </svg>
</template>

<style scoped lang="scss">
.ornament {
  display: block;
  width: 100%;
  height: 24px;
  color: $gold;
}

.ornament--gold {
  color: $gold;
}

.ornament--ink {
  color: $ink;
  opacity: 0.35;
}

.ornament--light {
  color: $gold-soft;
  opacity: 0.8;
}

.ornament--terracotta {
  color: $terracotta;
  opacity: 0.75;
}
</style>
