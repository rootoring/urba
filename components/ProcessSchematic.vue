<script setup lang="ts">
/**
 * Четыре схематичные иллюстрации этапов жернового помола.
 * Это декоративные пиктограммы, поэтому они скрыты от скринридеров (aria-hidden),
 * а текстовое описание этапа идёт рядом в разметке.
 */
defineProps<{
  step: 1 | 2 | 3 | 4;
}>();
</script>

<template>
  <svg
    class="schematic"
    viewBox="0 0 96 96"
    fill="none"
    aria-hidden="true"
    focusable="false"
  >
    <!-- 01. Загрузка сырья в горловину -->
    <g v-if="step === 1">
      <path d="M28 12h40L55 33H41L28 12Z" class="schematic__cream" />
      <circle cx="44" cy="40" r="2" class="schematic__terra-fill" />
      <circle cx="52" cy="44" r="2" class="schematic__terra-fill" />
      <circle cx="48" cy="50" r="2" class="schematic__terra-fill" />
      <circle cx="48" cy="66" r="20" class="schematic__sand" />
      <circle cx="48" cy="66" r="5.5" class="schematic__ink-fill" />
      <path d="M33 78a20 20 0 0 0 30 0" class="schematic__gold" />
      <path d="M18 90h60" class="schematic__line" />
    </g>

    <!-- 02. Вращение верхнего камня -->
    <g v-else-if="step === 2">
      <defs>
        <marker
          id="schematic-arrow"
          viewBox="0 0 10 10"
          refX="6.5"
          refY="5"
          markerWidth="5.5"
          markerHeight="5.5"
          orient="auto-start-reverse"
        >
          <path d="M1 1.5 8 5 1 8.5" class="schematic__arrow-head" />
        </marker>
      </defs>
      <path
        d="M17.93 41.06 A32 32 0 0 1 78.07 41.06"
        class="schematic__accent"
        marker-end="url(#schematic-arrow)"
      />
      <path
        d="M78.07 62.94 A32 32 0 0 1 17.93 62.94"
        class="schematic__accent"
        marker-end="url(#schematic-arrow)"
      />
      <circle cx="48" cy="52" r="19" class="schematic__sand" />
      <circle cx="48" cy="52" r="5.5" class="schematic__ink-fill" />
      <g class="schematic__gold">
        <path d="M56 52h6M40 52h-6M48 44v-6M48 60v6M53.7 46.3l4.2-4.2M42.3 57.7l-4.2 4.2M42.3 46.3l-4.2-4.2M53.7 57.7l4.2 4.2" />
      </g>
    </g>

    <!-- 03. Перетирание между камнями -->
    <g v-else-if="step === 3">
      <path d="M22 46 A26 26 0 0 1 74 46 Z" class="schematic__cream" />
      <path d="M22 54 A26 26 0 0 0 74 54 Z" class="schematic__sand" />
      <circle cx="45" cy="50" r="1.9" class="schematic__terra-fill" />
      <circle cx="51" cy="50" r="1.9" class="schematic__terra-fill" />
      <circle cx="57" cy="50" r="1.9" class="schematic__terra-fill" />
      <path d="M48 8v12m-4.5-4.5L48 20l4.5-4.5" class="schematic__accent" />
      <path d="M48 88V76m-4.5 4.5L48 76l4.5 4.5" class="schematic__accent" />
    </g>

    <!-- 04. Готовый продукт в чаше -->
    <g v-else>
      <path
        d="M38 16c-2.4 3.4-3.8 5.4-3.8 7.6a3.8 3.8 0 0 0 7.6 0c0-2.2-1.4-4.2-3.8-7.6Z"
        class="schematic__terra-fill"
      />
      <path
        d="M50 5c-2.4 3.4-3.8 5.4-3.8 7.6a3.8 3.8 0 0 0 7.6 0C53.8 10.4 52.4 8.4 50 5Z"
        class="schematic__terra-fill"
      />
      <path
        d="M61 18c-2.4 3.4-3.8 5.4-3.8 7.6a3.8 3.8 0 0 0 7.6 0c0-2.2-1.4-4.2-3.8-7.6Z"
        class="schematic__terra-fill"
      />
      <path d="M20 40h56c0 19-12 31-28 31S20 59 20 40Z" class="schematic__cream" />
      <ellipse cx="48" cy="40" rx="28" ry="7" class="schematic__sand" />
      <ellipse cx="48" cy="41" rx="20" ry="4.6" class="schematic__terra-soft" />
      <path d="M37 41c4-2.6 18-2.6 22 0M43 39.4c2.4-1.2 7.6-1.2 10 0" class="schematic__cream-line" />
      <path d="M37 71h22l3 10H34l3-10Z" class="schematic__sand" />
    </g>
  </svg>
</template>

<style scoped lang="scss">
.schematic {
  display: block;
  width: 100%;
  height: 100%;
  overflow: visible;
}

.schematic__line,
.schematic__cream,
.schematic__sand,
.schematic__gold,
.schematic__accent,
.schematic__arrow-head,
.schematic__cream-line {
  stroke: $ink;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.schematic__cream {
  fill: $cream-soft;
}

.schematic__cream-line {
  fill: none;
  stroke: $cream;
  stroke-width: 1.5;
}

.schematic__sand {
  fill: $sand;
}

.schematic__terra-fill {
  fill: $terracotta;
}

.schematic__terra-soft {
  fill: $terracotta-soft;
  stroke: none;
}

.schematic__ink-fill {
  fill: $ink;
  stroke: none;
}

.schematic__gold {
  fill: none;
  stroke: $gold;
  stroke-width: 2.2;
}

.schematic__accent {
  fill: none;
  stroke: $terracotta;
  stroke-width: 2.2;
}

.schematic__arrow-head {
  fill: none;
  stroke: $terracotta;
  stroke-width: 2.4;
}
</style>
