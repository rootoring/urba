<script setup lang="ts">
import { computed, useId } from 'vue';

const props = withDefaults(
  defineProps<{
    /** Номер раздела, например «01» */
    index?: string;
    eyebrow: string;
    /** Текст заголовка (или используйте слот #title для разметки) */
    title?: string;
    lead?: string;
    /** id для заголовка h2 — связывается с секцией через aria-labelledby */
    titleId?: string;
    align?: 'left' | 'center';
    tone?: 'dark' | 'light';
  }>(),
  {
    index: undefined,
    title: undefined,
    lead: undefined,
    titleId: undefined,
    align: 'left',
    tone: 'dark',
  },
);

const generatedId = useId();
const headingId = computed(() => props.titleId ?? `heading-${generatedId}`);
</script>

<template>
  <header
    class="section-heading"
    :class="[`section-heading--${align}`, `section-heading--${tone}`]"
  >
    <p class="section-heading__eyebrow">
      <span v-if="index" class="section-heading__index numeral" aria-hidden="true">
        {{ index }}
      </span>
      <span class="section-heading__rule" aria-hidden="true" />
      <span class="section-heading__label">{{ eyebrow }}</span>
    </p>
    <h2 :id="headingId" class="section-heading__title display display--l">
      <slot name="title">{{ title }}</slot>
    </h2>
    <div v-if="lead || $slots.lead" class="section-heading__lead lead">
      <slot name="lead">{{ lead }}</slot>
    </div>
  </header>
</template>

<style scoped lang="scss">
.section-heading {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  max-width: 56rem;
}

.section-heading--center {
  align-items: center;
  margin-inline: auto;
  text-align: center;
}

.section-heading__eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 0.85rem;
  margin-bottom: clamp(1.1rem, 2vw, 1.6rem);
  font-size: $fs-eyebrow;
  font-weight: 600;
  line-height: 1.4;
  color: $terracotta;
  letter-spacing: 0.18em;
  text-transform: uppercase;
}

.section-heading--light .section-heading__eyebrow {
  color: $gold-soft;
}

.section-heading__index {
  font-family: $font-display;
  font-size: 1.05rem;
  font-weight: 400;
  line-height: 1;
  letter-spacing: 0.04em;
  opacity: 0.9;
}

.section-heading__rule {
  width: 2rem;
  height: 1px;
  background-color: currentColor;
  opacity: 0.65;
}

.section-heading__label {
  padding-top: 1px;
}

.section-heading__title {
  color: $ink;
}

.section-heading--light .section-heading__title {
  color: $on-dark;
}

.section-heading__lead {
  max-width: 42rem;
  margin-top: clamp(1rem, 2vw, 1.5rem);
  color: $ink-soft;
}

.section-heading--light .section-heading__lead {
  color: $on-dark-soft;
}
</style>
