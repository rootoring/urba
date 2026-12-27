<script setup lang="ts">
import { millModels } from '~/data/models';
import type { MillModel } from '~/types/content';
import { whatsAppLink } from '~/utils/whatsapp';

const { showModelSpecs } = useMillModelSelection();

function modelInquiry(model: MillModel): string {
  return whatsAppLink(
    `Здравствуйте! Интересует модель «${model.name}» (верхний камень ${model.upperStone} см, нижний — ${model.lowerStone} см). Подскажите, пожалуйста, стоимость и условия заказа.`,
  );
}
</script>

<template>
  <section id="models" class="models section section--sand" aria-labelledby="models-title">
    <div class="container">
      <SectionHeading
        v-reveal
        index="03"
        eyebrow="Модельный ряд"
        title-id="models-title"
        title="Две модели. Один камень."
        lead="Большая и Маленькая — две модели из натурального кремнистого песчаника. Главное отличие — диаметр жерновов; специалист поможет выбрать ту, что подойдёт вашим задачам."
      />

      <div class="models__grid">
        <article
          v-for="(model, i) in millModels"
          :key="model.id"
          v-reveal="i + 1"
          class="model-card"
          :class="[`model-card--${model.tone}`, `model-card--${model.id}`]"
        >
          <header class="model-card__head">
            <p class="model-card__eyebrow">{{ model.eyebrow }}</p>
            <p class="model-card__index">Модель {{ model.index }}</p>
          </header>

          <h3 class="model-card__name display display--m">{{ model.name }}</h3>

          <div class="model-card__diagram">
            <button
              type="button"
              class="model-card__diagram-btn"
              :aria-label="`Модель «${model.name}» — открыть характеристики`"
              @click="showModelSpecs(model.id)"
            >
              <MillstoneDiagram
                :upper="model.upperStone"
                :lower="model.lowerStone"
                :tone="model.tone"
                :label="`Схема модели «${model.name}»: верхний камень ${model.upperStone} см, нижний ${model.lowerStone} см`"
              />
            </button>
          </div>

          <dl class="model-card__stats">
            <div class="model-card__stat">
              <dt>Верхний камень</dt>
              <dd>
                <span class="numeral">{{ model.upperStone }}</span>
                <span class="model-card__unit">см</span>
              </dd>
            </div>
            <div class="model-card__stat">
              <dt>Нижний камень</dt>
              <dd>
                <span class="numeral">{{ model.lowerStone }}</span>
                <span class="model-card__unit">см</span>
              </dd>
            </div>
          </dl>

          <p class="model-card__summary">{{ model.summary }}</p>

          <div class="model-card__actions">
            <AppButton
              :href="modelInquiry(model)"
              :variant="model.tone === 'dark' ? 'light' : 'primary'"
              icon="whatsapp"
              icon-left
            >
              Узнать стоимость
            </AppButton>
            <a
              href="#specs"
              class="model-card__more"
              :aria-label="`Подробнее о модели «${model.name}» — перейти к характеристикам`"
              @click.prevent="showModelSpecs(model.id)"
            >
              <span>Подробнее</span>
              <AppIcon name="arrow-down" />
            </a>
          </div>
          <p class="model-card__hint">Откроется чат WhatsApp с готовым вопросом</p>
        </article>
      </div>

      <p v-reveal="2" class="models__note">
        <AppIcon name="chat" />
        <span>
          Нажмите «Подробнее» или на схему модели — её характеристики откроются в блоке
          «Характеристики». Стоимость и условия заказа уточните у специалиста.
        </span>
      </p>
    </div>
  </section>
</template>

<style scoped lang="scss">
.models {
  overflow: hidden;
}

.models__grid {
  display: grid;
  gap: clamp(1.25rem, 2.4vw, 2rem);
  margin-top: clamp(2.25rem, 4.5vw, 3.5rem);

  @include up('lg') {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.model-card {
  position: relative;
  display: flex;
  flex-direction: column;
  padding: clamp(1.35rem, 2.8vw, 2.5rem);
  overflow: hidden;
  color: $ink;
  background-color: $cream;
  border-radius: $radius-md;
  transition: .3s box-shadow;
  
  &:hover{
     box-shadow: $shadow-sm;
  }
}

.model-card--dark {
  color: $on-dark;
  background-color: $olive-deep;
  --focus-color: #{$gold-soft};
}

.model-card__head {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem 1rem;
  align-items: center;
  justify-content: space-between;
}

.model-card__eyebrow {
  font-size: 0.6875rem;
  font-weight: 600;
  color: $terracotta;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.model-card--dark .model-card__eyebrow {
  color: $gold-soft;
}

.model-card__index {
  font-size: $fs-caption;
  color: $ink-mute;
  letter-spacing: 0.04em;
}

.model-card--dark .model-card__index {
  color: $on-dark-mute;
}

.model-card__name {
  margin-top: 0.45rem;
}

.model-card__diagram {
  width: min(100%, 21.5rem);
  margin: clamp(0.75rem, 2vw, 1.25rem) auto 0.25rem;
}

.model-card__diagram-btn {
  display: block;
  width: 100%;
  border-radius: $radius-md;

  &:focus-visible {
    @include focus-ring(4px);
  }
}

.model-card__stats {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
  padding-top: clamp(1rem, 2vw, 1.35rem);
  margin-top: 0.5rem;
  border-top: 1px solid $line;
}

.model-card--dark .model-card__stats {
  border-top-color: $line-light;
}

.model-card__stat {
  dt {
    font-size: 0.6875rem;
    font-weight: 600;
    color: $ink-mute;
    letter-spacing: 0.15em;
    text-transform: uppercase;
  }

  dd {
    display: flex;
    gap: 0.4rem;
    align-items: baseline;
    margin-top: 0.25rem;

    .numeral {
      font-size: clamp(2.5rem, 1.9rem + 1.9vw, 3.5rem);
      line-height: 1;
      color: $terracotta;
    }
  }
}

.model-card--dark .model-card__stat {
  dt {
    color: $on-dark-mute;
  }

  dd .numeral {
    color: $gold-soft;
  }
}

.model-card__unit {
  font-size: 0.9375rem;
  font-weight: 500;
  color: $ink-soft;
}

.model-card--dark .model-card__unit {
  color: $on-dark-soft;
}

.model-card__summary {
  max-width: 30rem;
  margin-top: clamp(0.9rem, 1.8vw, 1.25rem);
  font-size: 0.975rem;
  line-height: 1.65;
  color: $ink-soft;
}

.model-card--dark .model-card__summary {
  color: $on-dark-soft;
}

.model-card__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem 1rem;
  align-items: center;
  margin-top: clamp(1.25rem, 2.6vw, 1.85rem);
}

.model-card__more {
  display: inline-flex;
  gap: 0.5rem;
  align-items: center;
  justify-content: center;
  min-height: 48px;
  padding: 0.65rem 1.15rem;
  font-size: $fs-button;
  font-weight: 600;
  line-height: 1.2;
  color: $ink;
  border: 1.5px solid $line-strong;
  border-radius: $radius-xs;
  transition:
    color $dur $ease-out,
    background-color $dur $ease-out,
    border-color $dur $ease-out;

  :deep(.icon) {
    width: 1.05rem;
    height: 1.05rem;
  }

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      color: $cream;
      background-color: $ink;
      border-color: $ink;
    }
  }
}

.model-card--dark .model-card__more {
  color: $on-dark;
  border-color: rgba($cream, 0.32);

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      color: $ink;
      background-color: $cream;
      border-color: $cream;
    }
  }
}

.model-card__hint {
  max-width: 22rem;
  margin-top: 0.85rem;
  font-size: 0.78rem;
  line-height: 1.4;
  color: $ink-mute;
}

.model-card--dark .model-card__hint {
  color: $on-dark-mute;
}

.models__note {
  display: flex;
  gap: 0.65rem;
  align-items: flex-start;
  max-width: 52rem;
  margin-top: clamp(1.5rem, 3vw, 2.25rem);
  font-size: 0.875rem;
  line-height: 1.6;
  color: $ink-soft;

  :deep(.icon) {
    flex: none;
    width: 1.15rem;
    height: 1.15rem;
    margin-top: 0.18rem;
    color: $terracotta;
  }
}
</style>
