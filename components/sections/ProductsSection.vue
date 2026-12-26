<script setup lang="ts">
import { products } from '~/data/products';
</script>

<template>
  <section id="products" class="products section section--warm" aria-labelledby="products-title">
    <div class="container">
      <SectionHeading
        v-reveal
        index="05"
        eyebrow="Что можно производить"
        title-id="products-title"
        title="Урбеч и не только"
        lead="Жерновой помол раскрывает вкус семян и орехов. Вот что обычно готовят из перетёртого сырья."
      />

      <ul class="products__grid">
        <li
          v-for="(product, i) in products"
          :key="product.id"
          v-reveal="(i % 3) + 1"
          class="product-card"
        >
          <figure class="product-card__media">
            <img
              :src="product.image"
              :width="product.width"
              :height="product.height"
              :alt="product.alt"
              loading="lazy"
              decoding="async"
            >
          </figure>
          <div class="product-card__body">
            <span class="product-card__index numeral" aria-hidden="true">{{ product.index }}</span>
            <h3 class="product-card__name">{{ product.name }}</h3>
            <p class="product-card__text">{{ product.description }}</p>
          </div>
        </li>
      </ul>

      <div v-reveal class="products__disclaimer">
        <AppIcon name="chat" />
        <p>
          <strong>Важно:</strong> перечень носит ознакомительный характер. Возможность
          переработки конкретного сырья зависит от его свойств и исполнения мельницы —
          уточните у специалиста, подойдёт ли она для ваших задач.
        </p>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.products__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: clamp(2rem, 4vw, 2.75rem) clamp(1.25rem, 2.6vw, 2.25rem);
  margin-top: clamp(2.25rem, 4.5vw, 3.5rem);

  @include up('sm') {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @include up('lg') {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    padding-bottom: 2.75rem;
  }
}

.product-card {
  display: flex;
  flex-direction: column;

  @include up('sm') {
    &:nth-child(even) {
      margin-top: 2rem;
    }
  }

  @include up('lg') {
    &:nth-child(even) {
      margin-top: 0;
    }

    &:nth-child(3n + 2) {
      margin-top: 2.75rem;
    }
  }
}

.product-card__media {
  aspect-ratio: 4 / 5;
  margin: 0;
  overflow: hidden;
  background-color: $sand;
  border-radius: $radius-arch;
  box-shadow: $shadow-sm;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 1s $ease-out;
  }
}

@media (hover: hover) and (pointer: fine) {
  .product-card:hover .product-card__media img {
    transform: scale(1.055);
  }
}

.product-card__body {
  padding-inline: clamp(0.25rem, 1vw, 0.75rem);
  margin-top: clamp(1rem, 2vw, 1.35rem);
}

.product-card__index {
  display: inline-flex;
  gap: 0.6rem;
  align-items: center;
  font-size: 0.95rem;
  color: $terracotta;

  &::after {
    width: 1.5rem;
    height: 1px;
    content: '';
    background-color: $gold;
  }
}

.product-card__name {
  margin-top: 0.45rem;
  font-family: $font-display;
  font-size: clamp(1.5rem, 1.3rem + 0.7vw, 1.9rem);
  line-height: 1.14;
  color: $ink;
}

.product-card__text {
  max-width: 26rem;
  margin-top: 0.55rem;
  font-size: 0.95rem;
  line-height: 1.65;
  color: $ink-soft;
}

.products__disclaimer {
  display: flex;
  gap: 0.8rem;
  align-items: flex-start;
  max-width: 60rem;
  padding: clamp(1rem, 2vw, 1.35rem) clamp(1rem, 2.2vw, 1.5rem);
  margin-top: clamp(2.5rem, 5vw, 4rem);
  font-size: 0.875rem;
  line-height: 1.62;
  color: $ink-soft;
  background-color: $cream;
  border: 1px solid $line;
  border-radius: $radius-sm;

  :deep(.icon) {
    flex: none;
    width: 1.2rem;
    height: 1.2rem;
    margin-top: 0.16rem;
    color: $terracotta;
  }

  strong {
    font-weight: 600;
    color: $ink;
  }
}
</style>
