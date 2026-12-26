<script setup lang="ts">
import { whatsAppLink } from '~/utils/whatsapp';

const facts = [
  { value: '2', label: 'модели — Большая и Маленькая' },
  { value: '1', label: 'год гарантии на всю продукцию' },
  { value: '0 ₽', label: 'доставка по Дагестану — бесплатно' },
];

const whatsappUrl = whatsAppLink(
  'Здравствуйте! Хочу узнать о мельнице на каменных жерновах для урбеча — подскажите, пожалуйста, по модели, стоимости и доставке.',
);
</script>

<template>
  <section id="hero" class="hero theme-dark" aria-labelledby="hero-title">
    <div class="hero__bg" aria-hidden="true">
      <div v-parallax="0.16" class="hero__parallax">
        <img
          class="hero__image"
          src="/images/hero-sulak.webp"
          width="2200"
          height="1468"
          alt=""
          fetchpriority="high"
          decoding="async"
        >
      </div>
      <div class="hero__overlay" />
    </div>

    <div class="hero__inner container">
      <div class="hero__content">
        <p class="hero__eyebrow hero-enter" data-enter="1">
          <span class="hero__eyebrow-dot" aria-hidden="true" />
           Дагестан · мельница на каменных жерновах
        </p>

        <h1 id="hero-title" class="hero__title display display--xl hero-enter" data-enter="2">
          <span class="hero__line">Мельница</span>
          <span class="hero__line hero__line--product">на каменных жерновах</span>
          <span class="hero__line hero__line--accent">для настоящего урбеча</span>
        </h1>

        <p class="hero__lead hero-enter" data-enter="3">
          Жернова из натурального кремнистого песчаника для тех, кто хочет готовить урбеч
          и ореховые пасты из проверенных ингредиентов. Две модели, гарантия 1 год
          и доставка по всей России.
        </p>

        <div class="hero__actions hero-enter" data-enter="4">
          <AppButton :href="whatsappUrl" size="lg" icon="whatsapp" icon-left>
            Написать в WhatsApp
          </AppButton>
          <AppButton to="#models" size="lg" variant="ghost-light" icon="arrow-down">
            Смотреть модели
          </AppButton>
        </div>
      </div>

      <div class="hero__seal hero-enter" data-enter="5" aria-hidden="true">
        <CircularSeal />
      </div>

      <div class="hero__meta hero-enter" data-enter="6">
        <ul class="hero__facts" aria-label="Коротко о главном">
          <li v-for="fact in facts" :key="fact.label" class="hero__fact">
            <strong class="hero__fact-value numeral">{{ fact.value }}</strong>
            <span class="hero__fact-label">{{ fact.label }}</span>
          </li>
        </ul>

        <a href="#heritage" class="hero__scroll" aria-label="Листайте вниз — к разделу о традициях">
          <span>Листайте</span>
          <AppIcon name="arrow-down" class="hero__scroll-icon" />
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.hero {
  position: relative;
  display: flex;
  min-height: 100vh;
  min-height: 100svh;
  padding-top: calc(#{$header-h} + clamp(1.75rem, 5vw, 4rem));
  padding-bottom: clamp(1.25rem, 3vw, 2.25rem);
  overflow: hidden;
  isolation: isolate;
  color: $on-dark;
  background-color: $night;
  --focus-color: #{$gold-soft};
}

@supports (min-height: 100dvh) {
  .hero {
    min-height: 100dvh;
  }
}

.hero__bg {
  position: absolute;
  inset: 0;
  z-index: -1;
}

.hero__parallax {
  position: absolute;
  inset: -10% 0;
  will-change: transform;
}

.hero__image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 42%;
  animation: hero-zoom 2.6s $ease-out both;
}

.hero__overlay {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse 70% 60% at 18% 48%, rgba($night, 0.62) 0%, rgba($night, 0) 70%),
    linear-gradient(
      180deg,
      rgba($night, 0.66) 0%,
      rgba($night, 0.3) 34%,
      rgba($night, 0.56) 66%,
      rgba($night, 0.92) 100%
    );
}

.hero__inner {
  position: relative;
  z-index: 1;
  display: flex;
  flex: 1;
  flex-direction: column;
  justify-content: flex-end;
}

.hero__content {
  max-width: 62rem;
  padding-bottom: clamp(1.75rem, 5vh, 4rem);
}

.hero__eyebrow {
  display: inline-flex;
  gap: 0.7rem;
  align-items: center;
  font-size: $fs-eyebrow;
  font-weight: 600;
  line-height: 1.4;
  color: $gold-soft;
  letter-spacing: 0.2em;
  text-transform: uppercase;
}

.hero__eyebrow-dot {
  flex: none;
  width: 7px;
  height: 7px;
  background-color: $terracotta-soft;
  border-radius: 50%;
  box-shadow: 0 0 0 5px rgba($terracotta-soft, 0.22);
}

.hero__title {
  margin-top: clamp(1.15rem, 2.2vw, 1.9rem);
  color: $on-dark;
  text-wrap: initial;
}

.hero__line {
  display: block;
}

.hero__line--product {
  font-size: 0.82em;
  line-height: 0.98;
  letter-spacing: -0.018em;
}

.hero__line--accent {
  margin-top: 0.12em;
  font-size: 0.6em;
  line-height: 1.08;
  color: $sand;
  letter-spacing: 0;
  white-space: nowrap;
}

.hero__lead {
  max-width: 35rem;
  margin-top: clamp(1.15rem, 2vw, 1.65rem);
  font-size: $fs-lead;
  line-height: 1.62;
  color: $on-dark-soft;
}

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.85rem;
  margin-top: clamp(1.6rem, 3vw, 2.2rem);
}

.hero__seal {
  position: absolute;
  right: clamp(1.25rem, 4.2vw, 3.5rem);
  bottom: clamp(6.5rem, 13vh, 9.5rem);
  display: none;
  width: clamp(8.25rem, 10vw, 10.5rem);
  aspect-ratio: 1;
  filter: drop-shadow(0 14px 26px rgba($night, 0.45));

  @include up('lg') {
    display: block;
  }
}

.hero__meta {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem 2rem;
  align-items: flex-end;
  justify-content: space-between;
  padding-top: clamp(1rem, 2vw, 1.5rem);
  border-top: 1px solid rgba($cream, 0.2);
}

.hero__facts {
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: 0.6rem;
  min-width: 0;

  @include up('md') {
    flex-direction: row;
    flex-wrap: wrap;
    gap: 0.85rem clamp(1.5rem, 3.2vw, 3.25rem);
    align-items: baseline;
  }
}

.hero__fact {
  display: flex;
  gap: 0.65rem;
  align-items: baseline;
}

.hero__fact-value {
  flex: none;
  min-width: 1.6rem;
  font-size: clamp(1.6rem, 1.3rem + 0.9vw, 2.2rem);
  color: $sand;
}

.hero__fact-label {
  max-width: 13rem;
  font-size: $fs-caption;
  line-height: 1.4;
  color: $on-dark-soft;
}

.hero__scroll {
  display: none;
  gap: 0.55rem;
  align-items: center;
  min-height: 44px;
  padding: 0.5rem 0.25rem;
  font-size: 0.6875rem;
  font-weight: 600;
  color: $gold-soft;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  border-radius: $radius-xs;

  @include up('md') {
    display: inline-flex;
  }

  @media (hover: hover) and (pointer: fine) {
    &:hover .hero__scroll-icon {
      animation-duration: 0.9s;
    }
  }
}

.hero__scroll-icon {
  width: 1.05rem;
  height: 1.05rem;
  animation: arrow-nudge 2.4s $ease-in-out infinite;
}

@include down('sm') {
  .hero__actions {
    flex-direction: column;
    align-items: stretch;
  }
}
</style>
