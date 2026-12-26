<script setup lang="ts">
import { processNote, processSteps } from '~/data/process';
</script>

<template>
  <section id="process" class="process section section--cream" aria-labelledby="process-title">
    <div class="container">
      <div class="process__grid">
        <div class="process__intro">
          <SectionHeading
            v-reveal
            index="04"
            eyebrow="Принцип работы"
            title-id="process-title"
            title="Как зерно становится урбечем"
            lead="Четыре этапа — от загрузки сырья до готовой пасты. В основе всё тот же каменный жерновой помол."
          />

          <figure v-reveal="1" class="process__figure">
            <div class="process__frame">
              <img
                src="/images/millstone-grinding.webp"
                width="1400"
                height="933"
                alt="Каменный жернов перетирает сырьё в пасту"
                loading="lazy"
                decoding="async"
              >
            </div>
            <figcaption>Каменный жернов в работе · иллюстративное фото</figcaption>
          </figure>
        </div>

        <ol class="process__steps">
          <li
            v-for="(step, i) in processSteps"
            :key="step.index"
            v-reveal="i + 1"
            class="process__step"
          >
            <div class="process__step-art" aria-hidden="true">
              <ProcessSchematic :step="step.art" />
            </div>
            <div class="process__step-body">
              <div class="process__step-heading">
                <span class="process__step-index numeral" aria-hidden="true">{{ step.index }}</span>
                <h3 class="process__step-title">{{ step.title }}</h3>
              </div>
              <p class="process__step-text">{{ step.text }}</p>
            </div>
          </li>
        </ol>
      </div>

      <p v-reveal class="process__note">
        <span class="process__note-mark" aria-hidden="true">i</span>
        <span>{{ processNote }}</span>
      </p>
    </div>
  </section>
</template>

<style scoped lang="scss">
.process__grid {
  display: grid;
  gap: clamp(2.5rem, 5vw, 4.5rem);

  @include up('lg') {
    grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
    gap: clamp(3rem, 6vw, 6rem);
    align-items: start;
  }
}

.process__intro {
  @include up('lg') {
    position: sticky;
    top: calc(#{$header-h} + 2rem);
  }
}

.process__figure {
  max-width: 28rem;
  margin: clamp(2rem, 4vw, 3rem) 0 0;

  figcaption {
    display: flex;
    gap: 0.5rem;
    align-items: center;
    margin-top: 0.85rem;
    font-size: 0.75rem;
    color: $ink-mute;
    letter-spacing: 0.03em;

    &::before {
      flex: none;
      width: 1.25rem;
      height: 1px;
      content: '';
      background-color: $terracotta;
    }
  }
}

.process__frame {
  overflow: hidden;
  background-color: $sand;
  border-radius: clamp(7rem, 16vw, 12rem) clamp(7rem, 16vw, 12rem) 4px 4px;
  box-shadow: $shadow-md;

  img {
    width: 100%;
    aspect-ratio: 4 / 3;
    object-fit: cover;
    transition: transform 1.1s $ease-out;
  }
}

@media (hover: hover) and (pointer: fine) {
  .process__figure:hover img {
    transform: scale(1.04);
  }
}

.process__steps {
  display: flex;
  flex-direction: column;
}

.process__step {
  display: grid;
  grid-template-columns: 72px minmax(0, 1fr);
  gap: clamp(1rem, 2.4vw, 1.75rem);
  align-items: center;
  padding-block: clamp(1.35rem, 3vw, 2.1rem);
  border-top: 1px solid $line;

  &:last-child {
    border-bottom: 1px solid $line;
  }

  @include up('md') {
    grid-template-columns: 100px minmax(0, 1fr);
  }
}

.process__step-art {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 72px;
  height: 72px;
  padding: 9px;
  background-color: $cream-soft;
  border: 1px solid $line;
  border-radius: 50%;
  transition:
    border-color $dur $ease-out,
    transform $dur $ease-out,
    box-shadow $dur $ease-out;

  @include up('md') {
    width: 100px;
    height: 100px;
    padding: 13px;
  }
}

@media (hover: hover) and (pointer: fine) {
  .process__step:hover .process__step-art {
    border-color: $gold;
    box-shadow: $shadow-sm;
    transform: scale(1.035);
  }
}

.process__step-heading {
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem 0.75rem;
  align-items: baseline;
}

.process__step-index {
  font-size: 0.95rem;
  color: $terracotta;
  letter-spacing: 0.04em;
}

.process__step-title {
  font-family: $font-display;
  font-size: clamp(1.4rem, 1.2rem + 0.85vw, 1.95rem);
  line-height: 1.14;
  color: $ink;
}

.process__step-text {
  max-width: 32rem;
  margin-top: 0.5rem;
  font-size: 0.96rem;
  line-height: 1.65;
  color: $ink-soft;
}

.process__note {
  display: flex;
  gap: 0.75rem;
  align-items: flex-start;
  max-width: 56rem;
  padding: 1rem 1.25rem;
  margin-top: clamp(2rem, 4vw, 3rem);
  font-size: 0.875rem;
  line-height: 1.6;
  color: $ink-soft;
  background-color: $cream-warm;
  border-radius: $radius-sm;
}

.process__note-mark {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  margin-top: 0.12rem;
  font-family: Georgia, 'Times New Roman', serif;
  font-size: 0.8rem;
  font-weight: 700;
  font-style: italic;
  color: $cream;
  background-color: $olive;
  border-radius: 50%;
}
</style>
