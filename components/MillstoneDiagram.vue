<script setup lang="ts">
import { computed } from 'vue';

/**
 * Схема жернова сверху: нижний и верхний камни в масштабе реальных диаметров.
 * Используется в карточках моделей.
 */
const props = withDefaults(
  defineProps<{
    upper: number;
    lower: number;
    /** light — для светлой карточки, dark — для тёмной */
    tone?: 'light' | 'dark';
    label?: string;
  }>(),
  { tone: 'light', label: undefined },
);

const CX = 200;
const CY = 200;
const SCALE = 1.72; // px на сантиметр
const FURROWS = 8;

const lowerRadius = computed(() => props.lower * SCALE);
const upperRadius = computed(() => props.upper * SCALE);
const dialRadius = computed(() => lowerRadius.value + 12);

const furrowPath = computed(() => {
  const r0 = upperRadius.value * 0.26;
  const r1 = upperRadius.value * 0.94;
  const rm = (r0 + r1) / 2;
  const x0 = CX + r0;
  const y0 = CY - r0 * 0.06;
  const x1 = CX + r1 * 0.96;
  const y1 = CY + r1 * 0.28;
  const cx = CX + rm * 1.02;
  const cy = CY + rm * 0.04;
  return `M${x0.toFixed(1)} ${y0.toFixed(1)} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}`;
});

const furrowAngles = computed(() =>
  Array.from({ length: FURROWS }, (_, index) => (360 / FURROWS) * index),
);
</script>

<template>
  <svg
    class="mill-diagram"
    :class="`mill-diagram--${tone}`"
    viewBox="0 0 400 400"
    role="img"
    :aria-label="label"
  >
    <!-- Разметочная шкала -->
    <circle
      :cx="CX"
      :cy="CY"
      :r="dialRadius"
      class="mill-diagram__dial"
      fill="none"
      stroke-dasharray="2 7"
    />

    <!-- Нижний (неподвижный) камень -->
    <circle :cx="CX" :cy="CY" :r="lowerRadius" class="mill-diagram__stone mill-diagram__stone--lower" />

    <!-- Верхний (вращающийся) камень -->
    <g class="mill-diagram__rotor">
      <circle :cx="CX" :cy="CY" :r="upperRadius" class="mill-diagram__stone mill-diagram__stone--upper" />
      <g class="mill-diagram__furrows">
        <path
          v-for="angle in furrowAngles"
          :key="angle"
          :d="furrowPath"
          :transform="`rotate(${angle} ${CX} ${CY})`"
        />
      </g>
    </g>

    <!-- Центральное отверстие -->
    <circle :cx="CX" :cy="CY" r="17" class="mill-diagram__eye" />
    <circle :cx="CX" :cy="CY" r="6.5" class="mill-diagram__eye-core" />
  </svg>
</template>

<style scoped lang="scss">
.mill-diagram {
  display: block;
  width: 100%;
  height: auto;
  max-width: 420px;
  margin-inline: auto;
  overflow: visible;
}

.mill-diagram__dial {
  color: $ink;
  stroke: currentColor;
  stroke-width: 2.4;
  opacity: 0.4;
}

.mill-diagram--dark .mill-diagram__dial {
  color: $cream;
  opacity: 0.36;
}

.mill-diagram__stone {
  stroke-width: 2;
}

.mill-diagram__stone--lower {
  fill: $sand-deep;
  stroke: $ink;
}

.mill-diagram--dark .mill-diagram__stone--lower {
  fill: #c7b18d;
  stroke: $ink;
}

.mill-diagram__stone--upper {
  fill: $cream;
  stroke: $ink;
}

.mill-diagram--dark .mill-diagram__stone--upper {
  fill: #efe7da;
  stroke: $ink;
}

.mill-diagram__furrows path {
  fill: none;
  stroke: $terracotta;
  stroke-width: 2.4;
  stroke-linecap: round;
  opacity: 0.85;
}

.mill-diagram__eye {
  fill: $ink;
  stroke: $gold;
  stroke-width: 1.6;
}

.mill-diagram__eye-core {
  fill: $gold;
}
</style>
