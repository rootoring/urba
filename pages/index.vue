<script setup lang="ts">
import { siteConfig } from '~/config/site';
import { faqs } from '~/data/faq';

const pageTitle = 'Мельница на каменных жерновах для урбеча из Дагестана — жернова из песчаника';
const pageDescription =
  'Мельница на каменных жерновах для урбеча из натурального кремнистого песчаника. Две модели, гарантия 1 год, бесплатная доставка по Дагестану и отправка по России.';

const pageUrl = `${siteConfig.siteUrl}/`;
const ogImage = `${siteConfig.siteUrl}/images/og-cover.jpg`;

useSeoMeta({
  title: pageTitle,
  description: pageDescription,
  ogType: 'website',
  ogLocale: 'ru_RU',
  ogSiteName: siteConfig.brandName,
  ogTitle: pageTitle,
  ogDescription: pageDescription,
  ogUrl: pageUrl,
  ogImage,
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt: 'Мельница на каменных жерновах для урбеча · Гарантия 1 год · Кремнистый песчаник',
  twitterCard: 'summary_large_image',
  twitterTitle: pageTitle,
  twitterDescription: pageDescription,
  twitterImage: ogImage,
  robots: 'index, follow',
});

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${siteConfig.siteUrl}/#website`,
      name: siteConfig.brandName,
      description: pageDescription,
      url: pageUrl,
      inLanguage: 'ru-RU',
      publisher: { '@id': `${siteConfig.siteUrl}/#organization` },
    },
    {
      '@type': 'Organization',
      '@id': `${siteConfig.siteUrl}/#organization`,
      name: siteConfig.brandName,
      description: 'Мельница на каменных жерновах для урбеча из натурального кремнистого песчаника.',
      url: siteConfig.siteUrl,
      // Instagram скрыт на сайте; чтобы вернуть — раскомментируйте строку и блоки в компонентах.
      // sameAs: [siteConfig.contacts.instagramUrl],
    },
    {
      '@type': 'FAQPage',
      '@id': `${pageUrl}#faq`,
      mainEntity: faqs.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    },
  ],
};

useHead({
  link: [{ rel: 'canonical', href: pageUrl }],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
    },
  ],
});
</script>

<template>
  <div class="home">
    <HeroSection />
    <HeritageSection />
    <EquipmentSection />
    <ModelsSection />
    <ProcessSection />
    <ProductsSection />
    <AdvantagesSection />
    <AudienceSection />
    <SpecsSection />
    <GallerySection />
    <FaqSection />
    <ContactSection />
  </div>
</template>
