<script setup lang="ts">
import { computed } from 'vue';
import { millModels, specRows } from '~/data/models';
import type { MillModel, SpecDefinition } from '~/types/content';
import { whatsAppLink } from '~/utils/whatsapp';

const { selectedId: activeId } = useMillModelSelection();

const activeModel = computed<MillModel>(
  () => millModels.find((model) => model.id === activeId.value) ?? millModels[0]!,
);

function rowValue(row: SpecDefinition): string | undefined {
  return row.byModel?.[activeModel.value.id];
}

const inquiryUrl = computed(() =>
  whatsAppLink(
    `Здравствуйте! Интересует модель «${activeModel.value.name}» (верхний камень ${activeModel.value.upperStone} см, нижний — ${activeModel.value.lowerStone} см). Подскажите, пожалуйста, стоимость, сроки и условия заказа.`,
  ),
);
</script>

<template>
  <section id="specs" class="specs section section--sand" aria-labelledby="specs-title">
    <div class="container">
      <SectionHeading
        v-reveal
        index="08"
        eyebrow="Характеристики"
        title-id="specs-title"
        title="Только то, что известно точно"
        lead="Выберите Большую или Маленькую модель в карточках выше — здесь появятся её схема жерновов и характеристики."
      />

      <div class="specs__grid">
        <div v-reveal="1" class="specs__panel">
          <article class="specs__model">
            <div class="specs__visual">
              <p class="specs__model-kicker">Выбранная модель</p>
              <h3 class="specs__model-name" data-specs-model tabindex="-1">
                {{ activeModel.name }} мельница
              </h3>
              <div class="specs__diagram">
                <MillstoneDiagram
                  :upper="activeModel.upperStone"
                  :lower="activeModel.lowerStone"
                  tone="light"
                  :label="`Схема модели «${activeModel.name}»: верхний камень ${activeModel.upperStone} см, нижний — ${activeModel.lowerStone} см`"
                />
              </div>
              <p class="specs__diagram-caption">
                Верхний камень — <strong>{{ activeModel.upperStone }} см</strong>,
                нижний — <strong>{{ activeModel.lowerStone }} см</strong>
              </p>
            </div>

            <dl class="specs__specs">
              <div
                v-for="row in specRows"
                :key="row.id"
                class="specs__row"
                :class="{ 'is-placeholder': !row.confirmed }"
              >
                <dt class="specs__label">{{ row.label }}</dt>
                <dd class="specs__value">
                  <template v-if="row.byModel">{{ rowValue(row) }}</template>
                  <ul v-else-if="row.items" class="specs__list">
                    <li v-for="item in row.items" :key="item">{{ item }}</li>
                  </ul>
                  <span
                    v-else
                    :class="{ 'specs__value--placeholder': !row.confirmed }"
                  >
                    {{ row.value }}
                  </span>
                </dd>
              </div>
            </dl>
          </article>

          <p class="specs__footnote">
            Производительность указана в зависимости от продукта и степени обжарки. Данные на
            странице не являются публичной офертой.
          </p>
        </div>

        <aside v-reveal="2" class="specs__aside" aria-label="Вопрос специалисту">
          <div class="specs__card theme-dark">
            <span class="specs__card-icon">
              <AppIcon name="chat" />
            </span>
            <h3 class="specs__card-title">Нужны точные цифры под вашу задачу?</h3>
            <p class="specs__card-text">
              Расскажите, что планируете перерабатывать и в каких объёмах, — специалист
              ответит на вопросы и поможет с выбором модели.
            </p>
            <div class="specs__card-actions">
              <AppButton :href="inquiryUrl" block icon="whatsapp" icon-left>
                Написать в WhatsApp
              </AppButton>
              <p class="specs__card-note">
                Вопрос о модели «{{ activeModel.name }}» уже будет готов в чате.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.specs__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: clamp(1.25rem, 2.5vw, 2rem);
  margin-top: clamp(2.25rem, 4.5vw, 3.5rem);

  @include up('lg') {
    grid-template-columns: minmax(0, 1.62fr) minmax(17rem, 0.72fr);
    align-items: start;
  }
}

.specs__panel {
  min-width: 0;
  padding: clamp(1rem, 2.4vw, 2rem);
  background-color: $cream-soft;
  border: 1px solid $line;
  border-radius: $radius-md;
  box-shadow: $shadow-sm;
}

.specs__model {
  display: grid;
  gap: clamp(1.25rem, 2.5vw, 2rem);

  @include up('xl') {
    grid-template-columns: minmax(15rem, 0.78fr) minmax(0, 1.22fr);
    gap: clamp(1.75rem, 3vw, 2.5rem);
    align-items: start;
  }
}

.specs__visual {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  max-width: 28rem;
  padding: clamp(1rem, 2.2vw, 1.6rem);
  margin-inline: auto;
  text-align: center;
  background-color: $cream;
  border: 1px solid $line;
  border-radius: $radius-md;
}

.specs__model-kicker {
  font-size: 0.6875rem;
  font-weight: 600;
  color: $terracotta;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.specs__model-name {
  margin-top: 0.45rem;
  font-family: $font-display;
  font-size: clamp(1.65rem, 1.4rem + 1vw, 2.15rem);
  font-weight: 400;
  line-height: 1.05;
  color: $ink;
  text-wrap: balance;

  &:focus {
    outline: none;
  }

  &:focus-visible {
    @include focus-ring(4px);
  }
}

.specs__diagram {
  width: min(100%, 17.5rem);
  margin-top: clamp(0.75rem, 2vw, 1.15rem);
}

.specs__diagram-caption {
  margin-top: 0.5rem;
  font-size: 0.8125rem;
  line-height: 1.55;
  color: $ink-mute;

  strong {
    font-weight: 600;
    color: $ink;
  }
}

.specs__specs {
  display: flex;
  flex-direction: column;
  margin: 0;
}

.specs__row {
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  gap: 0.5rem 1rem;
  align-items: start;
  padding-block: 0.7rem;
  border-bottom: 1px solid $line;

  &:first-child {
    border-top: 1px solid $line;
  }

  &:last-child {
    border-bottom: 0;
  }
}

.specs__label {
  font-size: 0.84rem;
  font-weight: 500;
  line-height: 1.5;
  color: $ink-mute;
}

.specs__value {
  margin: 0;
  font-size: 0.95rem;
  font-weight: 600;
  line-height: 1.5;
  color: $ink;
}

.specs__value--placeholder {
  font-weight: 400;
  font-style: italic;
  color: $ink-mute;
}

.specs__list {
  display: grid;
  gap: 0.3rem;
  padding: 0;
  margin: 0;
  font-weight: 500;
  color: $ink;
  list-style: none;

  li {
    position: relative;
    padding-left: 0.9rem;
  }

  li::before {
    position: absolute;
    top: 0.62em;
    left: 0.1rem;
    width: 0.32rem;
    height: 0.32rem;
    content: '';
    background-color: $terracotta;
    border-radius: 50%;
  }
}

.specs__footnote {
  padding-top: 1rem;
  margin-top: 1rem;
  font-size: 0.8125rem;
  line-height: 1.6;
  color: $ink-mute;
  border-top: 1px dashed $line-strong;
}

.specs__aside {
  @include up('lg') {
    position: sticky;
    top: calc(#{$header-h} + 2rem);
  }
}

.specs__card {
  position: relative;
  padding: clamp(1.4rem, 2.6vw, 2.1rem);
  overflow: hidden;
  color: $on-dark;
  background-color: $night;
  border-radius: $radius-md;
  box-shadow: $shadow-md;
  --focus-color: #{$gold-soft};

  &::before {
    position: absolute;
    top: -4rem;
    right: -4rem;
    width: 12rem;
    height: 12rem;
    pointer-events: none;
    content: '';
    border: 1px solid rgba($gold, 0.28);
    border-radius: 50%;
    box-shadow:
      0 0 0 1.5rem rgba($gold, 0.06),
      inset 0 0 0 1.5rem rgba($gold, 0.06);
  }
}

.specs__card-icon {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  color: $gold-soft;
  border: 1px solid rgba($gold, 0.45);
  border-radius: 50%;
}

.specs__card-title {
  position: relative;
  margin-top: 1.15rem;
  font-family: $font-display;
  font-size: clamp(1.5rem, 1.3rem + 0.8vw, 1.95rem);
  line-height: 1.15;
  text-wrap: balance;
}

.specs__card-text {
  position: relative;
  margin-top: 0.7rem;
  font-size: 0.93rem;
  line-height: 1.65;
  color: $on-dark-soft;
}

.specs__card-actions {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
  margin-top: 1.5rem;
}

.specs__card-note {
  font-size: 0.78rem;
  line-height: 1.5;
  color: $on-dark-mute;
}

@include down('sm') {
  .specs__row {
    grid-template-columns: 1fr;
    gap: 0.2rem;
  }
}
</style>
