<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue';
import { siteConfig } from '~/config/site';

const visible = ref(false);
const open = ref(false);
const rootRef = ref<HTMLElement | null>(null);
const triggerRef = ref<HTMLButtonElement | null>(null);

let rafId = 0;

function handleScroll() {
  if (rafId) return;
  rafId = window.requestAnimationFrame(() => {
    rafId = 0;
    const next = window.scrollY > 460;
    visible.value = next;
    if (!next) open.value = false;
  });
}

function close() {
  open.value = false;
}

function handlePointerDown(event: PointerEvent) {
  if (!open.value) return;
  const target = event.target as Node | null;
  if (rootRef.value && target && !rootRef.value.contains(target)) close();
}

function handleKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && open.value) {
    close();
    triggerRef.value?.focus();
  }
}

onMounted(() => {
  handleScroll();
  window.addEventListener('scroll', handleScroll, { passive: true });
  document.addEventListener('pointerdown', handlePointerDown);
  document.addEventListener('keydown', handleKeydown);
});

onBeforeUnmount(() => {
  window.removeEventListener('scroll', handleScroll);
  document.removeEventListener('pointerdown', handlePointerDown);
  document.removeEventListener('keydown', handleKeydown);
  if (rafId) window.cancelAnimationFrame(rafId);
});
</script>

<template>
  <Transition name="fc">
    <div
      v-if="visible"
      ref="rootRef"
      class="floating-contact"
      :class="{ 'is-open': open }"
    >
      <Transition name="fc-panel">
        <div
          v-if="open"
          id="floating-contact-panel"
          class="floating-contact__panel"
          role="group"
          aria-label="Способы связи"
        >
          <p class="floating-contact__title">Напишите нам</p>
          <p class="floating-contact__text">
            Подскажем по моделям, стоимости и доставке.
          </p>
          <ul class="floating-contact__list">
            <li>
              <a
                :href="siteConfig.contacts.whatsappUrl"
                class="floating-contact__link"
                target="_blank"
                rel="noopener noreferrer"
                @click="close"
              >
                <span class="floating-contact__icon floating-contact__icon--wa">
                  <AppIcon name="whatsapp" />
                </span>
                <span class="floating-contact__link-text">
                  <strong>WhatsApp</strong>
                  <small>Написать в мессенджер</small>
                </span>
              </a>
            </li>
            <!-- Instagram скрыт на сайте. Чтобы вернуть — раскомментируйте блок
                 и поля instagramHandle / instagramUrl в config/site.ts. -->
            <!--
            <li>
              <a
                :href="siteConfig.contacts.instagramUrl"
                class="floating-contact__link"
                target="_blank"
                rel="noopener noreferrer"
                @click="close"
              >
                <span class="floating-contact__icon floating-contact__icon--ig">
                  <AppIcon name="instagram" />
                </span>
                <span class="floating-contact__link-text">
                  <strong>Instagram</strong>
                  <small>{{ siteConfig.contacts.instagramHandle }}</small>
                </span>
              </a>
            </li>
            -->
            <li>
              <a
                :href="siteConfig.contacts.phoneHref"
                class="floating-contact__link"
                @click="close"
              >
                <span class="floating-contact__icon floating-contact__icon--phone">
                  <AppIcon name="phone" />
                </span>
                <span class="floating-contact__link-text">
                  <strong>Позвонить</strong>
                  <small>{{ siteConfig.contacts.phoneDisplay }}</small>
                </span>
              </a>
            </li>
          </ul>
        </div>
      </Transition>

      <button
        ref="triggerRef"
        type="button"
        class="floating-contact__trigger"
        :aria-expanded="open"
        aria-controls="floating-contact-panel"
        :aria-label="open ? 'Скрыть способы связи' : 'Связаться с нами'"
        @click="open = !open"
      >
        <AppIcon :name="open ? 'close' : 'chat'" class="floating-contact__trigger-icon" />
        <span class="floating-contact__trigger-label">Связаться</span>
      </button>
    </div>
  </Transition>
</template>

<style scoped lang="scss">
.floating-contact {
  position: fixed;
  right: max(1.25rem, env(safe-area-inset-right));
  bottom: max(1.25rem, env(safe-area-inset-bottom));
  z-index: $z-floating;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
}

.floating-contact__trigger {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  min-height: 54px;
  padding: 0.7rem 1.3rem 0.7rem 1.1rem;
  font-size: 0.9375rem;
  font-weight: 600;
  line-height: 1;
  color: $cream;
  background-color: $terracotta;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: $radius-pill;
  box-shadow: $shadow-accent;
  transition:
    background-color $dur $ease-out,
    transform $dur $ease-out,
    box-shadow $dur $ease-out;

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      background-color: $terracotta-deep;
      transform: translateY(-2px);
      box-shadow: 0 20px 40px -14px rgba(126, 54, 37, 0.55);
    }
  }
}

.floating-contact__trigger-icon {
  width: 22px;
  height: 22px;
}

.floating-contact__panel {
  width: min(19.5rem, calc(100vw - 2.5rem));
  padding: 1.15rem;
  margin-bottom: 0.85rem;
  color: $ink;
  background-color: $cream-soft;
  border: 1px solid $line;
  border-radius: $radius-md;
  box-shadow: $shadow-lg;
  transform-origin: right bottom;
}

.floating-contact__title {
  font-family: $font-display;
  font-size: 1.45rem;
  line-height: 1.15;
}

.floating-contact__text {
  margin-top: 0.3rem;
  font-size: 0.85rem;
  line-height: 1.5;
  color: $ink-mute;
}

.floating-contact__list {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  margin-top: 0.85rem;
}

.floating-contact__link {
  display: flex;
  gap: 0.75rem;
  align-items: center;
  min-height: 54px;
  padding: 0.5rem 0.65rem;
  border: 1px solid transparent;
  border-radius: $radius-sm;
  transition:
    background-color $dur-fast $ease-out,
    border-color $dur-fast $ease-out;

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      background-color: rgba(229, 214, 190, 0.45);
      border-color: $line;
    }
  }
}

.floating-contact__icon {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  color: $cream;
  border-radius: 50%;
}

.floating-contact__icon--wa {
  background-color: $olive;
}

.floating-contact__icon--ig {
  background-color: $ink;
}

.floating-contact__icon--phone {
  background-color: $terracotta;
}

.floating-contact__link-text {
  display: flex;
  flex-direction: column;
  min-width: 0;
  line-height: 1.3;

  strong {
    font-size: 0.9rem;
    font-weight: 600;
  }

  small {
    font-size: 0.78rem;
    color: $ink-mute;
  }
}

// Появление кнопки после прокрутки
.fc-enter-active,
.fc-leave-active {
  transition:
    opacity 0.3s $ease-out,
    transform 0.35s $ease-out;
}

.fc-enter-from,
.fc-leave-to {
  opacity: 0;
  transform: translateY(14px) scale(0.96);
}

// Появление панели
.fc-panel-enter-active,
.fc-panel-leave-active {
  transition:
    opacity 0.22s $ease-out,
    transform 0.28s $ease-out;
}

.fc-panel-enter-from,
.fc-panel-leave-to {
  opacity: 0;
  transform: translateY(8px) scale(0.97);
}

@include down('sm') {
  .floating-contact__trigger {
    width: 54px;
    padding: 0;
    justify-content: center;
  }

  .floating-contact__trigger-label {
    @include visually-hidden;
  }
}
</style>
