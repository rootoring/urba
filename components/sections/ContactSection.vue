<script setup lang="ts">
import { siteConfig } from '~/config/site';
import { whatsAppLink } from '~/utils/whatsapp';

const contactSteps = [
  'Напишите в WhatsApp, какая модель интересует и что планируете перерабатывать.',
  'Специалист уточнит стоимость, сроки и условия заказа.',
  'Обсудим доставку: по Дагестану — бесплатно, по России и за её пределы — транспортными компаниями. Доставляем и в другие страны, например в Азербайджан.',
];

const whatsappUrl = whatsAppLink(
  'Здравствуйте! Хочу узнать о мельнице на каменных жерновах для урбеча — подскажите, пожалуйста, с выбором модели, стоимостью и доставкой.',
);
</script>

<template>
  <section
    id="contact"
    class="contact section theme-dark"
    aria-labelledby="contact-title"
  >
    <div class="contact__bg" aria-hidden="true">
      <div v-parallax="0.14" class="contact__parallax">
        <img
          class="contact__image"
          src="/images/cta-khuchada.webp"
          width="1800"
          height="1201"
          alt=""
          loading="lazy"
          decoding="async"
        >
      </div>
      <div class="contact__overlay" />
    </div>

    <div class="contact__inner container">
      <div class="contact__layout">
        <div class="contact__copy">
          <SectionHeading
            v-reveal
            index="11"
            eyebrow="Связь с нами"
            title-id="contact-title"
            tone="light"
            title="Напишите в WhatsApp — подберём вашу мельницу"
          />

          <p v-reveal="1" class="contact__lead lead lead--light">
            Без анкет и ожидания: консультации, подбор модели и оформление заказа
            проходят напрямую в WhatsApp — в спокойном личном диалоге.
          </p>

          <ol class="contact__steps">
            <li
              v-for="(step, i) in contactSteps"
              :key="step"
              v-reveal="i + 1"
              class="contact__step"
            >
              <span class="contact__step-index numeral" aria-hidden="true">
                {{ String(i + 1).padStart(2, '0') }}
              </span>
              <span class="contact__step-text">{{ step }}</span>
            </li>
          </ol>

          <ul v-reveal="2" class="contact__meta">
            <li>
              <AppIcon name="truck" />
              <span>
                Дагестан — бесплатно · по России и за её пределы, например в Азербайджан
              </span>
            </li>
            <li>
              <AppIcon name="shield" />
              <span>Гарантия 1 год на всю продукцию</span>
            </li>
          </ul>
        </div>

        <aside v-reveal="2" class="contact__panel" aria-label="Официальные контакты">
          <div class="contact__panel-head">
            <p class="contact__panel-eyebrow">Официальные контакты</p>
            <span class="contact__panel-rule" aria-hidden="true" />
          </div>

          <div class="contact-card contact-card--wa">
            <div class="contact-card__head">
              <span class="contact-card__icon contact-card__icon--wa" aria-hidden="true">
                <AppIcon name="whatsapp" />
              </span>
              <div class="contact-card__titles">
                <h3 class="contact-card__name">WhatsApp</h3>
                <p class="contact-card__desc">
                  Консультация, подбор модели и оформление заказа
                </p>
              </div>
            </div>
            <AppButton
              :href="whatsappUrl"
              size="lg"
              icon="whatsapp"
              icon-left
              block
              class="contact-card__cta"
            >
              Написать в WhatsApp
            </AppButton>
          </div>

          <!-- Instagram скрыт на сайте. Чтобы вернуть — раскомментируйте этот блок
               и поля instagramHandle / instagramUrl в config/site.ts. -->
          <!--
          <div class="contact__divider" aria-hidden="true" />

          <a
            class="contact-card contact-card--ig"
            :href="siteConfig.contacts.instagramUrl"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span class="contact-card__icon contact-card__icon--ig" aria-hidden="true">
              <AppIcon name="instagram" />
            </span>
            <span class="contact-card__titles">
              <span class="contact-card__eyebrow">Instagram</span>
              <span class="contact-card__handle">{{ siteConfig.contacts.instagramHandle }}</span>
            </span>
            <span class="contact-card__arrow" aria-hidden="true">
              <AppIcon name="arrow-up-right" />
            </span>
          </a>
          -->

          <div class="contact__panel-foot">
            <a :href="siteConfig.contacts.phoneHref" class="contact__phone">
              <span class="contact__phone-icon" aria-hidden="true">
                <AppIcon name="phone" />
              </span>
              <span class="contact__phone-text">
                <small>Позвонить</small>
                <strong>{{ siteConfig.contacts.phoneDisplay }}</strong>
              </span>
            </a>
            <p class="contact__panel-note">Оформление заказа — в переписке WhatsApp.</p>
          </div>
        </aside>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.contact {
  position: relative;
  overflow: hidden;
  color: $on-dark;
  background-color: $night;
  isolation: isolate;
  --focus-color: #{$gold-soft};
}

.contact__bg {
  position: absolute;
  inset: 0;
  z-index: -1;
}

.contact__parallax {
  position: absolute;
  inset: -10% 0;
  will-change: transform;
}

.contact__image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 55%;
}

.contact__overlay {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse 62% 72% at 78% 44%, rgba($night, 0.46) 0%, rgba($night, 0.84) 100%),
    linear-gradient(180deg, rgba($night, 0.86) 0%, rgba($night, 0.76) 45%, rgba($night, 0.94) 100%);
}

.contact__layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: clamp(2.5rem, 5vw, 4rem);

  @include up('lg') {
    grid-template-columns: minmax(0, 1.08fr) minmax(21rem, 0.78fr);
    gap: clamp(2.5rem, 6vw, 6rem);
    align-items: center;
  }
}

.contact__lead {
  max-width: 35rem;
  margin-top: clamp(1.25rem, 2.4vw, 1.75rem);
}

.contact__steps {
  display: flex;
  flex-direction: column;
  gap: 0.95rem;
  max-width: 35rem;
  margin-top: clamp(1.75rem, 3.2vw, 2.5rem);
}

.contact__step {
  display: flex;
  gap: 0.9rem;
  align-items: flex-start;
  padding-bottom: 0.95rem;
  border-bottom: 1px solid $line-light;
}

.contact__step-index {
  flex: none;
  min-width: 1.9rem;
  font-size: 1.05rem;
  color: $gold-soft;
}

.contact__step-text {
  font-size: 0.95rem;
  line-height: 1.6;
  color: $on-dark-soft;
}

.contact__meta {
  display: flex;
  flex-wrap: wrap;
  gap: 0.65rem 1.75rem;
  max-width: 38rem;
  margin-top: clamp(1.5rem, 3vw, 2.15rem);

  li {
    display: flex;
    flex: 1 1 15rem;
    gap: 0.6rem;
    align-items: flex-start;
    font-size: 0.8125rem;
    line-height: 1.55;
    color: $on-dark-mute;
  }

  :deep(.icon) {
    flex: none;
    width: 1.1rem;
    height: 1.1rem;
    margin-top: 0.15rem;
    color: $gold-soft;
  }
}

// --- Панель официальных контактов -------------------------------------------

.contact__panel {
  position: relative;
  width: 100%;
  max-width: 29rem;
  padding: clamp(1.35rem, 2.6vw, 2.4rem);
  margin-inline: auto;
  overflow: hidden;
  color: $ink;
  background-color: $cream-soft;
  border-radius: $radius-md;
  box-shadow: $shadow-lg;

  // Мотив жернова: концентрические окружности, уходящие за край панели
  &::before {
    position: absolute;
    top: -6.5rem;
    right: -6.5rem;
    width: 15rem;
    height: 15rem;
    pointer-events: none;
    content: '';
    border: 1px solid rgba($gold, 0.32);
    border-radius: 50%;
    box-shadow:
      0 0 0 1.6rem rgba($gold, 0.07),
      inset 0 0 0 1.6rem rgba($gold, 0.07);
  }

  > * {
    position: relative;
    z-index: 1;
  }

  @include up('lg') {
    justify-self: end;
    margin-inline: 0;
  }

  @include down('md') {
    max-width: none;
  }
}

.contact__panel-head {
  display: flex;
  gap: 0.85rem;
  align-items: center;
  margin-bottom: clamp(1.15rem, 2vw, 1.5rem);
}

.contact__panel-eyebrow {
  font-size: $fs-eyebrow;
  font-weight: 600;
  color: $terracotta;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  white-space: nowrap;
}

.contact__panel-rule {
  flex: 1;
  height: 1px;
  background: linear-gradient(90deg, $line-strong, transparent);
}

.contact-card__head {
  display: flex;
  gap: 0.95rem;
  align-items: center;
}

.contact-card__icon {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 52px;
  height: 52px;
  border-radius: 50%;

  :deep(.icon) {
    width: 24px;
    height: 24px;
  }
}

.contact-card__icon--wa {
  color: $cream;
  background-color: $terracotta;
  box-shadow: 0 10px 22px -10px rgba($terracotta, 0.65);
}

.contact-card__icon--ig {
  color: $ink;
  background-color: $sand;
  border: 1px solid rgba($ink, 0.08);
}

.contact-card__titles {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.contact-card__name {
  font-family: $font-display;
  font-size: clamp(1.6rem, 1.4rem + 0.5vw, 1.95rem);
  font-weight: 400;
  line-height: 1.05;
  color: $ink;
}

.contact-card__desc {
  margin-top: 0.3rem;
  font-size: 0.85rem;
  line-height: 1.5;
  color: $ink-mute;
}

.contact-card__cta {
  margin-top: clamp(1rem, 2vw, 1.35rem);
}

.contact__divider {
  height: 1px;
  margin-block: clamp(1.1rem, 2.2vw, 1.5rem);
  background-color: $line;
}

.contact-card--ig {
  display: flex;
  gap: 0.95rem;
  align-items: center;
  min-height: 76px;
  padding: 0.85rem 0.95rem;
  color: $ink;
  border: 1px solid $line;
  border-radius: $radius-sm;
  transition:
    background-color $dur $ease-out,
    border-color $dur $ease-out;

  .contact-card__titles {
    flex: 1;
  }

  @include down('sm') {
    gap: 0.65rem;
    padding-inline: 0.7rem;

    .contact-card__arrow {
      width: 36px;
      height: 36px;
    }
  }

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      background-color: $cream-warm;
      border-color: $line-strong;

      .contact-card__handle {
        color: $terracotta-deep;
      }

      .contact-card__arrow {
        color: $cream;
        background-color: $terracotta;
        border-color: $terracotta;
        transform: translate(2px, -2px);
      }
    }
  }
}

.contact-card__eyebrow {
  font-size: 0.6875rem;
  font-weight: 600;
  color: $ink-mute;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.contact-card__handle {
  display: block;
  margin-top: 0.15rem;
  font-family: $font-display;
  font-size: clamp(1.1rem, 0.9rem + 0.75vw, 1.7rem);
  line-height: 1.15;
  color: $ink;
  white-space: nowrap;
  transition: color $dur $ease-out;
}

.contact-card__arrow {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  color: $ink-soft;
  border: 1px solid $line-strong;
  border-radius: 50%;
  transition:
    color $dur $ease-out,
    background-color $dur $ease-out,
    border-color $dur $ease-out,
    transform $dur $ease-out;

  :deep(.icon) {
    width: 17px;
    height: 17px;
  }
}

.contact__panel-foot {
  display: flex;
  flex-wrap: wrap;
  gap: 0.85rem 1.25rem;
  align-items: center;
  justify-content: space-between;
  padding-top: clamp(1rem, 2vw, 1.3rem);
  margin-top: clamp(1.1rem, 2.2vw, 1.45rem);
  border-top: 1px solid $line;
}

.contact__phone {
  display: inline-flex;
  gap: 0.6rem;
  align-items: center;
  min-height: 44px;
  border-radius: $radius-xs;

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      .contact__phone-icon {
        color: $cream;
        background-color: $terracotta;
      }

      .contact__phone-text strong {
        color: $terracotta-deep;
      }
    }
  }
}

.contact__phone-icon {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  color: $terracotta;
  background-color: rgba($terracotta, 0.09);
  border-radius: 50%;
  transition:
    color $dur $ease-out,
    background-color $dur $ease-out;

  :deep(.icon) {
    width: 16px;
    height: 16px;
  }
}

.contact__phone-text {
  display: flex;
  flex-direction: column;
  line-height: 1.25;

  small {
    font-size: 0.6875rem;
    font-weight: 600;
    color: $ink-mute;
    letter-spacing: 0.14em;
    text-transform: uppercase;
  }

  strong {
    font-size: 0.9rem;
    font-weight: 600;
    color: $ink;
    white-space: nowrap;
    transition: color $dur $ease-out;
  }
}

.contact__panel-note {
  max-width: 11rem;
  font-size: 0.78rem;
  line-height: 1.5;
  color: $ink-mute;
  text-align: right;
}

@include down('md') {
  .contact__panel-note {
    max-width: none;
    text-align: left;
  }
}
</style>
