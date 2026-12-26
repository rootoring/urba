<script setup lang="ts">
import { ref, useId } from 'vue';
import { siteConfig } from '~/config/site';
import { faqs } from '~/data/faq';

const openIndex = ref<number | null>(0);
const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');

function toggle(index: number) {
  openIndex.value = openIndex.value === index ? null : index;
}

function buttonId(index: number) {
  return `faq-button-${uid}-${index}`;
}

function panelId(index: number) {
  return `faq-panel-${uid}-${index}`;
}
</script>

<template>
  <section id="faq" class="faq section section--cream" aria-labelledby="faq-title">
    <div class="container">
      <div class="faq__grid">
        <div class="faq__intro">
          <SectionHeading
            v-reveal
            index="10"
            eyebrow="Вопросы и ответы"
            title-id="faq-title"
            title="Отвечаем прямо"
            lead="Собрали то, о чём спрашивают чаще всего. Не нашли ответ — напишите нам, ответит специалист."
          />

          <div v-reveal="1" class="faq__contact">
            <p class="faq__contact-text">Остались вопросы о мельнице?</p>
            <div class="faq__contact-actions">
              <AppButton
                :href="siteConfig.contacts.whatsappUrl"
                icon="whatsapp"
                icon-left
              >
                Написать в WhatsApp
              </AppButton>
              <AppButton
                :href="siteConfig.contacts.phoneHref"
                variant="secondary"
                icon="phone"
                icon-left
              >
                {{ siteConfig.contacts.phoneDisplay }}
              </AppButton>
            </div>
          </div>
        </div>

        <ul v-reveal="1" class="faq__list">
          <li
            v-for="(item, i) in faqs"
            :key="item.question"
            class="faq__item"
            :class="{ 'is-open': openIndex === i }"
          >
            <h3 class="faq__heading">
              <button
                :id="buttonId(i)"
                type="button"
                class="faq__trigger"
                :aria-expanded="openIndex === i"
                :aria-controls="panelId(i)"
                @click="toggle(i)"
              >
                <span class="faq__trigger-index numeral" aria-hidden="true">
                  {{ String(i + 1).padStart(2, '0') }}
                </span>
                <span class="faq__question">{{ item.question }}</span>
                <span class="faq__icon" aria-hidden="true">
                  <AppIcon :name="openIndex === i ? 'minus' : 'plus'" />
                </span>
              </button>
            </h3>

            <div
              :id="panelId(i)"
              class="faq__panel"
              role="region"
              :aria-labelledby="buttonId(i)"
              :aria-hidden="openIndex !== i ? 'true' : undefined"
              :inert="openIndex !== i"
            >
              <div class="faq__panel-inner">
                <p class="faq__answer">{{ item.answer }}</p>
              </div>
            </div>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.faq__grid {
  display: grid;
  gap: clamp(2.25rem, 5vw, 4rem);

  @include up('lg') {
    grid-template-columns: minmax(0, 0.78fr) minmax(0, 1.22fr);
    gap: clamp(3rem, 6vw, 6rem);
    align-items: start;
  }
}

.faq__intro {
  @include up('lg') {
    position: sticky;
    top: calc(#{$header-h} + 2rem);
  }
}

.faq__contact {
  padding-top: clamp(1.5rem, 3vw, 2rem);
  margin-top: clamp(1.75rem, 3.5vw, 2.25rem);
  border-top: 1px solid $line;
}

.faq__contact-text {
  font-family: $font-display;
  font-size: clamp(1.3rem, 1.15rem + 0.6vw, 1.65rem);
  line-height: 1.2;
  color: $ink;
}

.faq__contact-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.7rem;
  margin-top: 1.1rem;
}

.faq__list {
  border-top: 1px solid $line;
}

.faq__item {
  border-bottom: 1px solid $line;
}

.faq__heading {
  margin: 0;
}

.faq__trigger {
  display: flex;
  gap: 0.9rem;
  align-items: center;
  width: 100%;
  min-height: 64px;
  padding: clamp(0.95rem, 2vw, 1.3rem) 0.15rem;
  color: $ink;
  text-align: left;
  border-radius: $radius-xs;
  transition: color $dur $ease-out;

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      color: $terracotta-deep;

      .faq__icon {
        color: $cream;
        background-color: $terracotta;
        border-color: $terracotta;
      }
    }
  }
}

.faq__trigger-index {
  flex: none;
  width: 1.7rem;
  font-size: 0.95rem;
  color: $terracotta;
}

.faq__question {
  flex: 1;
  font-family: $font-display;
  font-size: clamp(1.18rem, 1.05rem + 0.55vw, 1.5rem);
  font-weight: 400;
  line-height: 1.25;
  text-wrap: pretty;
}

.faq__icon {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  color: $ink;
  border: 1px solid $line-strong;
  border-radius: 50%;
  transition:
    color $dur $ease-out,
    background-color $dur $ease-out,
    border-color $dur $ease-out;

  :deep(.icon) {
    width: 17px;
    height: 17px;
  }
}

.faq__item.is-open .faq__icon {
  color: $cream;
  background-color: $terracotta;
  border-color: $terracotta;
}

.faq__panel {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.45s $ease-out;
}

.faq__item.is-open .faq__panel {
  grid-template-rows: 1fr;
}

.faq__panel-inner {
  min-height: 0;
  overflow: hidden;
}

.faq__answer {
  max-width: 44rem;
  padding: 0 2.9rem 1.45rem 2.6rem;
  font-size: 0.96rem;
  line-height: 1.7;
  color: $ink-soft;
}

@include down('md') {
  .faq__answer {
    padding-right: 0.25rem;
    padding-left: 2.6rem;
  }
}

@include down('sm') {
  .faq__trigger-index {
    width: 1.45rem;
  }

  .faq__answer {
    padding-left: 2.35rem;
  }
}
</style>
