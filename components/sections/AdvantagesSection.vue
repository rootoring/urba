<script setup lang="ts">
import { advantages } from '~/data/advantages';
</script>

<template>
  <section
    id="advantages"
    class="advantages section section--olive section--textured theme-dark"
    aria-labelledby="advantages-title"
  >
    <div class="container">
      <SectionHeading
        v-reveal
        index="06"
        eyebrow="Преимущества"
        title-id="advantages-title"
        tone="light"
        title="Почему выбирают каменные жернова"
        lead="Всё главное о мельнице — коротко и без прикрас."
      />

      <div class="advantages__grid">
        <article
          v-for="(item, i) in advantages"
          :key="item.id"
          v-reveal="(i % 3) + 1"
          class="adv-card"
          :class="[`adv-card--${item.variant}`, `adv-card--${item.area}`]"
        >
          <div class="adv-card__top">
            <span class="adv-card__icon">
              <AppIcon :name="item.icon" />
            </span>
          </div>

          <div v-if="item.stat" class="adv-card__stat">
            <span class="adv-card__stat-value numeral">{{ item.stat }}</span>
            <span class="adv-card__stat-label">{{ item.statLabel }}</span>
          </div>

          <div class="adv-card__content">
            <h3 class="adv-card__title">{{ item.title }}</h3>
            <p class="adv-card__text">{{ item.text }}</p>
          </div>

          <div v-if="item.id === 'models'" class="adv-card__stones" aria-hidden="true">
            <span />
            <span />
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.advantages__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: clamp(0.85rem, 1.6vw, 1.35rem);
  margin-top: clamp(2.25rem, 4.5vw, 3.5rem);
}

@include up('md') {
  .advantages__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .adv-card--a,
  .adv-card--f {
    grid-column: span 2;
  }
}

@include up('lg') {
  .advantages__grid {
    grid-template-columns: repeat(12, minmax(0, 1fr));
  }

  .adv-card--a {
    grid-column: span 5;
  }

  .adv-card--b {
    grid-column: span 4;
  }

  .adv-card--c {
    grid-column: span 3;
  }

  .adv-card--d,
  .adv-card--e,
  .adv-card--f {
    grid-column: span 4;
  }
}

.adv-card {
  position: relative;
  display: flex;
  flex-direction: column;
  min-height: clamp(14rem, 20vw, 17.5rem);
  padding: clamp(1.3rem, 2.3vw, 2.1rem);
  overflow: hidden;
  color: $ink;
  border-radius: $radius-sm;
  transition:
    transform $dur $ease-out,
    box-shadow $dur $ease-out;

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      box-shadow: 0 26px 50px -26px rgba($night, 0.6);
      transform: translateY(-4px);
    }
  }
}

.adv-card__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1.25rem;
}

.adv-card__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border: 1px solid rgba($ink, 0.22);
  border-radius: 50%;

  :deep(.icon) {
    width: 23px;
    height: 23px;
  }
}

.adv-card__content {
  margin-top: auto;
}

.adv-card__title {
  font-family: $font-display;
  font-size: clamp(1.4rem, 1.2rem + 0.75vw, 1.85rem);
  line-height: 1.14;
  text-wrap: balance;
}

.adv-card__text {
  max-width: 26rem;
  margin-top: 0.5rem;
  font-size: 0.94rem;
  line-height: 1.6;
}

// --- Варианты карточек --------------------------------------------------------

.adv-card--cream {
  background-color: $cream;

  .adv-card__text {
    color: $ink-soft;
  }
}

.adv-card--sand {
  background-color: $sand;
  --focus-color: #{$terracotta};

  .adv-card__text {
    color: $ink-soft;
  }
}

.adv-card--terracotta {
  color: $cream;
  background-color: $terracotta;
  --focus-color: #{$gold-soft};

  .adv-card__icon {
    color: $gold-soft;
    border-color: rgba($cream, 0.34);
  }

  .adv-card__text {
    color: rgba($cream, 0.86);
  }

  &::before {
    position: absolute;
    top: -3.5rem;
    right: -3.5rem;
    width: 13rem;
    height: 13rem;
    pointer-events: none;
    content: '';
    border: 1px solid rgba($cream, 0.16);
    border-radius: 50%;
    box-shadow:
      0 0 0 1.4rem rgba($cream, 0.05),
      inset 0 0 0 1.4rem rgba($cream, 0.05);
  }
}

.adv-card--outline {
  color: $on-dark;
  background-color: transparent;
  border: 1px solid rgba($cream, 0.24);

  .adv-card__icon {
    color: $gold-soft;
    border-color: rgba($gold, 0.5);
  }

  .adv-card__text {
    color: $on-dark-soft;
  }

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      background-color: rgba($cream, 0.05);
    }
  }
}

.adv-card--olive {
  color: $cream;
  background-color: $olive;
  --focus-color: #{$gold-soft};
  background-image: radial-gradient(
    circle at 108% 118%,
    transparent 0 4.25rem,
    rgba($cream, 0.12) 4.25rem 4.32rem,
    transparent 4.32rem 6.9rem,
    rgba($cream, 0.1) 6.9rem 6.97rem,
    transparent 6.97rem 9.8rem,
    rgba($cream, 0.08) 9.8rem 9.87rem,
    transparent 9.87rem
  );

  .adv-card__icon {
    color: $gold-soft;
    border-color: rgba($cream, 0.3);
  }

  .adv-card__text {
    color: rgba($cream, 0.86);
  }
}

// --- Крупная цифра «1 год» ---------------------------------------------------

.adv-card__stat {
  display: flex;
  gap: 0.9rem;
  align-items: flex-end;
  margin-top: 0.25rem;
}

.adv-card__stat-value {
  font-size: clamp(4.75rem, 3.6rem + 4.4vw, 7.5rem);
  line-height: 0.82;
  color: $cream;
}

.adv-card__stat-label {
  max-width: 7rem;
  padding-bottom: 0.35rem;
  font-size: 0.8125rem;
  font-weight: 600;
  line-height: 1.35;
  color: $gold-soft;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

// --- Декоративные «жернова» на карточке с моделями -----------------------------

.adv-card--c {
  padding-right: 5.25rem;
}

.adv-card__stones {
  position: absolute;
  top: 50%;
  right: -1.75rem;
  width: 7rem;
  height: 7rem;
  pointer-events: none;
  border: 1px solid rgba($ink, 0.16);
  border-radius: 50%;
  transform: translateY(-50%);

  span {
    position: absolute;
    inset: 1.2rem;
    border: 1px solid rgba($ink, 0.2);
    border-radius: 50%;

    &:last-child {
      inset: 2.45rem;
      background-color: rgba($terracotta, 0.75);
      border-color: transparent;
    }
  }
}

@include down('lg') {
  .adv-card--c {
    padding-right: clamp(1.3rem, 2.3vw, 2.1rem);
  }

  .adv-card__stones {
    display: none;
  }
}
</style>
