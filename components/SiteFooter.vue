<script setup lang="ts">
import { footerNav, siteConfig } from '~/config/site';

const year = siteConfig.copyrightYear;
</script>

<template>
  <footer class="footer theme-dark">
    <div class="footer__ornament" aria-hidden="true">
      <OrnamentBand tone="gold" />
    </div>

    <div class="footer__inner container">
      <div class="footer__grid">
        <div class="footer__brand">
          <NuxtLink to="/" class="footer__logo" :aria-label="`${siteConfig.brandName} — на главную`">
            <SiteLogo tone="light" />
          </NuxtLink>
          <p class="footer__about">
            Мельница на каменных жерновах из натурального кремнистого песчаника для домашнего
            урбеча и небольших производств. Гарантия 1 год на всю продукцию.
          </p>
          <ul class="footer__contacts" aria-label="Связь с нами">
            <li>
              <a
                :href="siteConfig.contacts.whatsappUrl"
                class="footer__contact"
                target="_blank"
                rel="noopener noreferrer"
              >
                <AppIcon name="whatsapp" />
                <span>WhatsApp</span>
              </a>
            </li>
            <!-- Instagram скрыт на сайте. Чтобы вернуть — раскомментируйте блок
                 и поля instagramHandle / instagramUrl в config/site.ts. -->
            <!--
            <li>
              <a
                :href="siteConfig.contacts.instagramUrl"
                class="footer__contact"
                target="_blank"
                rel="noopener noreferrer"
                :aria-label="`Instagram — ${siteConfig.contacts.instagramHandle}`"
              >
                <AppIcon name="instagram" />
                <span>{{ siteConfig.contacts.instagramHandle }}</span>
              </a>
            </li>
            -->
            <li>
              <a :href="siteConfig.contacts.phoneHref" class="footer__contact">
                <AppIcon name="phone" />
                <span>{{ siteConfig.contacts.phoneDisplay }}</span>
              </a>
            </li>
          </ul>
        </div>

        <nav
          v-for="group in footerNav"
          :key="group.title"
          class="footer__nav"
          :aria-label="group.title"
        >
          <h2 class="footer__nav-title">{{ group.title }}</h2>
          <ul class="footer__nav-list">
            <li v-for="link in group.links" :key="link.hash">
              <NuxtLink :to="`/#${link.hash}`" class="footer__link">
                {{ link.label }}
              </NuxtLink>
            </li>
          </ul>
        </nav>

        <div class="footer__order">
          <h2 class="footer__nav-title">Связаться</h2>
          <p class="footer__order-text">
            Поможем выбрать модель, расскажем об условиях доставки и стоимости.
          </p>
          <AppButton
            :href="siteConfig.contacts.whatsappUrl"
            variant="light"
            size="sm"
            icon="whatsapp"
            icon-left
          >
            Написать в WhatsApp
          </AppButton>
          <ul class="footer__order-list">
            <li>
              <AppIcon name="truck" />
              <span>Дагестан — бесплатно</span>
            </li>
            <li>
              <AppIcon name="route" />
              <span>Другие регионы России — транспортными компаниями</span>
            </li>
          </ul>
        </div>
      </div>

      <p class="footer__legal">{{ siteConfig.legalNote }}</p>

      <div class="footer__bottom">
        <p class="footer__copyright">
          © {{ year }} {{ siteConfig.brandName }}. Название бренда и реквизиты — временные заглушки.
        </p>
        <ul class="footer__legal-links">
          <li>
            <NuxtLink to="/credits" class="footer__legal-link">Атрибуция фотографий</NuxtLink>
          </li>
        </ul>
      </div>
    </div>
  </footer>
</template>

<style scoped lang="scss">
.footer {
  position: relative;
  padding-bottom: clamp(1.5rem, 3vw, 2.25rem);
  color: $on-dark;
  background-color: $night;
  --focus-color: #{$gold-soft};
}

.footer__ornament {
  padding-block: 0.65rem;
  opacity: 0.5;
  border-bottom: 1px solid $line-light;
}

.footer__grid {
  display: grid;
  gap: 2.25rem clamp(1.5rem, 3.5vw, 3.5rem);
  padding-top: clamp(2.5rem, 4.5vw, 4rem);
  padding-bottom: clamp(2rem, 4vw, 3rem);
  border-bottom: 1px solid $line-light;

  @include up('sm') {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @include up('lg') {
    grid-template-columns: minmax(0, 1.45fr) minmax(0, 0.8fr) minmax(0, 0.9fr) minmax(0, 1.05fr);
  }
}

.footer__brand {
  @include up('sm') {
    grid-column: 1 / -1;
  }

  @include up('lg') {
    grid-column: auto;
  }
}

.footer__logo {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  border-radius: $radius-xs;
}

.footer__about {
  max-width: 24rem;
  margin-top: 1.1rem;
  font-size: 0.9rem;
  line-height: 1.68;
  color: $on-dark-soft;
}

.footer__contacts {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  margin-top: 1.25rem;
}

.footer__contact {
  display: inline-flex;
  gap: 0.5rem;
  align-items: center;
  min-height: 44px;
  padding: 0.5rem 0.95rem;
  font-size: 0.8125rem;
  font-weight: 600;
  color: $on-dark;
  border: 1px solid rgba($cream, 0.24);
  border-radius: $radius-pill;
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
      color: $ink;
      background-color: $cream;
      border-color: $cream;
    }
  }
}

.footer__nav-title {
  font-family: $font-body;
  font-size: 0.6875rem;
  font-weight: 600;
  color: $gold-soft;
  letter-spacing: 0.18em;
  text-transform: uppercase;
}

.footer__nav-list {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  margin-top: 0.75rem;
}

.footer__link {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  font-size: 0.9rem;
  color: $on-dark-soft;
  transition: color $dur-fast $ease-out;

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      color: $on-dark;
      text-decoration: underline;
      text-underline-offset: 0.25em;
    }
  }
}

.footer__order-text {
  margin-top: 0.75rem;
  font-size: 0.875rem;
  line-height: 1.6;
  color: $on-dark-soft;
}

.footer__order :deep(.btn) {
  margin-top: 1rem;
}

.footer__order-list {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-top: 1.25rem;

  li {
    display: flex;
    gap: 0.55rem;
    align-items: flex-start;
    font-size: 0.8125rem;
    line-height: 1.5;
    color: $on-dark-mute;
  }

  :deep(.icon) {
    flex: none;
    width: 1rem;
    height: 1rem;
    margin-top: 0.18rem;
    color: $gold-soft;
  }
}

.footer__legal {
  max-width: 52rem;
  padding-top: 1.5rem;
  font-size: 0.78rem;
  line-height: 1.6;
  color: $on-dark-mute;
}

.footer__bottom {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem 2rem;
  align-items: center;
  justify-content: space-between;
  padding-top: 1.25rem;
  margin-top: 1.25rem;
  border-top: 1px solid $line-light;
}

.footer__copyright {
  font-size: 0.78rem;
  line-height: 1.55;
  color: $on-dark-mute;
}

.footer__legal-links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem 1.5rem;
}

.footer__legal-link {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  font-size: 0.78rem;
  color: $on-dark-soft;
  text-decoration: underline;
  text-decoration-color: rgba($cream, 0.3);
  text-underline-offset: 0.2em;
  transition:
    color $dur-fast $ease-out,
    text-decoration-color $dur-fast $ease-out;

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      color: $on-dark;
      text-decoration-color: $gold-soft;
    }
  }
}
</style>
