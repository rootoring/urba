<script setup lang="ts">
import { computed, useId } from 'vue';

/** Круглая печать «1 год гарантии» с вращающейся по кругу надписью. */
const rawId = useId();
const pathId = computed(() => `seal-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`);
</script>

<template>
  <svg class="seal" viewBox="0 0 160 160" aria-hidden="true" focusable="false">
    <circle cx="80" cy="80" r="76" class="seal__outer" fill="none" />
    <circle cx="80" cy="80" r="46" class="seal__inner" fill="none" />

    <g class="seal__rotor spin-slow">
      <path
        :id="pathId"
        d="M80 80m-59 0a59 59 0 1 1 118 0a59 59 0 1 1 -118 0"
        fill="none"
        stroke="none"
      />
      <text class="seal__ring-text">
        <textPath :href="`#${pathId}`" startOffset="0">
          ГАРАНТИЯ 1 ГОД • НАТУРАЛЬНЫЙ КАМЕНЬ •
        </textPath>
      </text>
    </g>

    <text x="80" y="88" text-anchor="middle" class="seal__number">1</text>
    <text x="80" y="103" text-anchor="middle" class="seal__unit">ГОД</text>
  </svg>
</template>

<style scoped lang="scss">
.seal {
  display: block;
  width: 100%;
  height: 100%;
  color: $cream;
}

.seal__outer {
  stroke: currentColor;
  stroke-width: 1.2;
  opacity: 0.55;
}

.seal__inner {
  stroke: $gold-soft;
  stroke-width: 1;
  opacity: 0.75;
}

.seal__rotor {
  transform-origin: 80px 80px;
}

.seal__ring-text {
  font-family: $font-body;
  font-size: 9.6px;
  font-weight: 600;
  letter-spacing: 1.45px;
  fill: currentColor;
  opacity: 0.92;
}

.seal__number {
  font-family: $font-display;
  font-size: 44px;
  fill: currentColor;
  letter-spacing: 0.5px;
}

.seal__unit {
  font-family: $font-body;
  font-size: 8.5px;
  font-weight: 600;
  letter-spacing: 3px;
  fill: $gold-soft;
}
</style>
