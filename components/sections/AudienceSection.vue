<script setup lang="ts">
import { siteConfig } from '~/config/site';
import { audiences } from '~/data/audiences';
</script>

<template>
  <section id="audience" class="audience section section--cream" aria-labelledby="audience-title">
    <div class="container">
      <SectionHeading
        v-reveal
        index="07"
        eyebrow="Кому подойдёт"
        title-id="audience-title"
        title="Для дома, для дела, для души"
        lead="Три сценария — от семейной кухни до небольшого производства и подарка ценителю традиций."
      />

      <div class="audience__grid">
        <article
          v-for="(item, i) in audiences"
          :key="item.id"
          v-reveal="i + 1"
          class="aud-card"
        >
          <figure class="aud-card__media">
            <img
              :src="item.image"
              :width="item.width"
              :height="item.height"
              :alt="item.alt"
              loading="lazy"
              decoding="async"
            >
          </figure>

          <div class="aud-card__body">
            <p class="aud-card__meta">
              <span class="aud-card__tag">
                <AppIcon :name="item.icon" />
                {{ item.tag }}
              </span>
              <span class="aud-card__index numeral" aria-hidden="true">{{ item.index }}</span>
            </p>
            <h3 class="aud-card__title">{{ item.title }}</h3>
            <p class="aud-card__text">{{ item.text }}</p>
          </div>
        </article>
      </div>

      <div v-reveal class="audience__cta theme-dark">
        <p class="audience__cta-text">
          Не уверены, какая модель подойдёт?
          <span>Расскажите о задаче — подскажем.</span>
        </p>
        <div class="audience__cta-actions">
          <AppButton
            :href="siteConfig.contacts.whatsappUrl"
            icon="whatsapp"
            icon-left
          >
            Написать в WhatsApp
          </AppButton>
          <AppButton to="#contact" variant="ghost-light" icon="arrow-right">
            Все контакты
          </AppButton>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.audience__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: clamp(2.25rem, 4vw, 2.5rem) clamp(1.25rem, 2.6vw, 2.25rem);
  margin-top: clamp(2.25rem, 4.5vw, 3.5rem);

  @include up('lg') {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

.aud-card {
  display: flex;
  flex-direction: column;
  max-width: 34rem;
  margin-inline: auto;
  width: 100%;

  @include up('lg') {
    max-width: none;

    &:nth-child(2) {
      margin-top: 2.75rem;
    }
  }
}

.aud-card__media {
  aspect-ratio: 4 / 3;
  margin: 0;
  overflow: hidden;
  background-color: $sand;
  border-radius: 4px;
  box-shadow: $shadow-md;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 1.05s $ease-out;
  }
}

@media (hover: hover) and (pointer: fine) {
  .aud-card:hover .aud-card__media img {
    transform: scale(1.05);
  }
}

.aud-card__body {
  margin-top: clamp(1rem, 2vw, 1.3rem);
}

.aud-card__meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.aud-card__tag {
  display: inline-flex;
  gap: 0.45rem;
  align-items: center;
  font-size: 0.6875rem;
  font-weight: 600;
  color: $terracotta;
  letter-spacing: 0.16em;
  text-transform: uppercase;

  :deep(.icon) {
    width: 1.05rem;
    height: 1.05rem;
  }
}

.aud-card__index {
  font-size: 1rem;
  color: $ink-mute;
}

.aud-card__title {
  margin-top: 0.7rem;
  font-family: $font-display;
  font-size: clamp(1.55rem, 1.35rem + 0.7vw, 1.95rem);
  line-height: 1.14;
  color: $ink;
}

.aud-card__text {
  max-width: 27rem;
  margin-top: 0.6rem;
  font-size: 0.96rem;
  line-height: 1.68;
  color: $ink-soft;
}

.audience__cta {
  display: flex;
  flex-wrap: wrap;
  gap: 1.25rem 2rem;
  align-items: center;
  justify-content: space-between;
  padding: clamp(1.4rem, 3vw, 2.25rem) clamp(1.35rem, 3vw, 2.5rem);
  margin-top: clamp(2.75rem, 5.5vw, 4.5rem);
  color: $on-dark;
  background-color: $night;
  border-radius: $radius-md;
  --focus-color: #{$gold-soft};

  @include up('lg') {
    margin-top: clamp(3.5rem, 6vw, 5.5rem);
  }
}

.audience__cta-text {
  font-family: $font-display;
  font-size: clamp(1.45rem, 1.15rem + 1.15vw, 2.1rem);
  line-height: 1.18;
  text-wrap: balance;

  span {
    display: block;
    margin-top: 0.4rem;
    font-family: $font-body;
    font-size: 0.95rem;
    line-height: 1.55;
    color: $on-dark-soft;
  }
}

.audience__cta-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;

  @include down('sm') {
    width: 100%;
    flex-direction: column;
    align-items: stretch;
  }
}
</style>
