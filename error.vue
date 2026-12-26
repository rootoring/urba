<script setup lang="ts">
import type { NuxtError } from '#app';
import { siteConfig } from '~/config/site';

const props = defineProps<{
  error: NuxtError;
}>();

const isNotFound = computed(() => props.error.statusCode === 404);

useSeoMeta({
  title: isNotFound.value
    ? `Страница не найдена — ${siteConfig.brandName}`
    : `Ошибка — ${siteConfig.brandName}`,
  robots: 'noindex, follow',
});

useHead({
  htmlAttrs: { lang: 'ru' },
  link: [
    { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
    { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
  ],
});

function goHome() {
  clearError({ redirect: '/' });
}
</script>

<template>
  <div class="error-page theme-dark">
    <div class="container container--narrow error-page__inner">
      <NuxtLink to="/" class="error-page__logo" :aria-label="`${siteConfig.brandName} — на главную`">
        <SiteLogo tone="light" />
      </NuxtLink>

      <p class="error-page__code numeral" aria-hidden="true">
        {{ error.statusCode || '—' }}
      </p>

      <h1 class="error-page__title display display--l">
        {{ isNotFound ? 'Такой страницы нет' : 'Что-то пошло не так' }}
      </h1>

      <p class="error-page__text">
        {{
          isNotFound
            ? 'Возможно, ссылка устарела или в адресе опечатка. Вернитесь на главную — там всё о мельнице на каменных жерновах, моделях и урбече.'
            : 'Попробуйте обновить страницу. Если ошибка повторяется — напишите нам в WhatsApp, мы поможем.'
        }}
      </p>

      <div class="error-page__actions">
        <AppButton size="lg" icon="arrow-right" @click="goHome">На главную</AppButton>
        <AppButton
          :href="siteConfig.contacts.whatsappUrl"
          size="lg"
          variant="ghost-light"
          icon="whatsapp"
          icon-left
        >
          Написать в WhatsApp
        </AppButton>
      </div>

      <div class="error-page__ornament" aria-hidden="true">
        <OrnamentBand tone="light" />
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.error-page {
  display: flex;
  align-items: center;
  min-height: 100vh;
  min-height: 100svh;
  padding-block: clamp(2.5rem, 6vw, 5rem);
  color: $on-dark;
  background-color: $night;
  --focus-color: #{$gold-soft};
}

.error-page__inner {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.error-page__logo {
  display: inline-flex;
  border-radius: $radius-xs;
}

.error-page__code {
  margin-top: clamp(2.5rem, 6vw, 4.5rem);
  font-size: clamp(5.5rem, 3rem + 12vw, 13rem);
  line-height: 0.85;
  color: $gold-soft;
  opacity: 0.9;
}

.error-page__title {
  margin-top: clamp(1rem, 2.5vw, 1.75rem);
  color: $on-dark;
}

.error-page__text {
  max-width: 36rem;
  margin-top: 1.1rem;
  font-size: $fs-lead;
  line-height: 1.65;
  color: $on-dark-soft;
}

.error-page__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.85rem;
  margin-top: clamp(1.75rem, 3.5vw, 2.5rem);
}

.error-page__ornament {
  width: 100%;
  margin-top: clamp(2.5rem, 6vw, 4.5rem);
  opacity: 0.55;
}

@include down('sm') {
  .error-page__actions {
    width: 100%;
    flex-direction: column;
    align-items: stretch;
  }
}
</style>
