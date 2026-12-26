<script setup lang="ts">
import { equipmentHighlights } from '~/data/equipment';
</script>

<template>
  <section
    id="equipment"
    class="equipment section section--night section--textured theme-dark"
    aria-labelledby="equipment-title"
  >
    <div class="container">
      <div class="equipment__grid">
        <div class="equipment__content">
          <SectionHeading
            v-reveal
            index="02"
            eyebrow="Оборудование"
            title-id="equipment-title"
            tone="light"
            title="Мельница, в которой всё решает камень."
          />

          <p v-reveal="1" class="equipment__lead lead lead--light">
            Основа конструкции — два жернова из натурального кремнистого песчаника.
            Верхний камень вращается, нижний остаётся неподвижным, а сырьё между ними
            превращается в однородную пасту.
          </p>

          <ul class="equipment__list">
            <li
              v-for="(item, i) in equipmentHighlights"
              :key="item.title"
              v-reveal="i + 1"
              class="equipment__item"
            >
              <span class="equipment__item-icon">
                <AppIcon :name="item.icon" />
              </span>
              <div class="equipment__item-body">
                <h3 class="equipment__item-title">{{ item.title }}</h3>
                <p class="equipment__item-text">{{ item.text }}</p>
              </div>
            </li>
          </ul>
        </div>

        <div v-reveal="2" class="equipment__media">
          <figure class="equipment__figure">
            <div class="equipment__frame">
              <img
                src="/images/millstones-pair.webp"
                width="1600"
                height="905"
                alt="Два круглых каменных жернова с радиальными бороздами, вид сверху"
                loading="lazy"
                decoding="async"
              >
              <span class="equipment__tag">
                <span class="equipment__tag-dot" aria-hidden="true" />
                Кремнистый песчаник
              </span>
            </div>
            <figcaption>Иллюстративное фото жерновов</figcaption>
          </figure>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.equipment {
  overflow: hidden;
}

.equipment__grid {
  display: grid;
  gap: clamp(2.5rem, 5vw, 4rem);

  @include up('lg') {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.04fr);
    gap: clamp(3rem, 5.5vw, 5.5rem);
    align-items: center;
  }
}

.equipment__lead {
  max-width: 36rem;
  margin-top: clamp(1.25rem, 2.2vw, 1.75rem);
}

.equipment__list {
  display: flex;
  flex-direction: column;
  margin-top: clamp(1.75rem, 3vw, 2.5rem);
}

.equipment__item {
  display: flex;
  gap: 1rem;
  align-items: flex-start;
  padding-block: 1.05rem;
  border-top: 1px solid $line-light;

  &:last-child {
    border-bottom: 1px solid $line-light;
  }
}

.equipment__item-icon {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 46px;
  height: 46px;
  color: $gold-soft;
  border: 1px solid rgba($gold, 0.45);
  border-radius: 50%;

  :deep(.icon) {
    width: 22px;
    height: 22px;
  }
}

.equipment__item-title {
  font-family: $font-display;
  font-size: clamp(1.25rem, 1.12rem + 0.45vw, 1.5rem);
  line-height: 1.2;
  color: $on-dark;
}

.equipment__item-text {
  margin-top: 0.2rem;
  font-size: 0.9375rem;
  line-height: 1.55;
  color: $on-dark-soft;
}

// --- Фотография ---------------------------------------------------------------

.equipment__media {
  position: relative;
}

.equipment__figure {
  position: relative;
  padding: 0 clamp(0.75rem, 2vw, 1.25rem) clamp(0.75rem, 2vw, 1.25rem) 0;
  margin: 0;

  &::before {
    position: absolute;
    inset: clamp(0.75rem, 2vw, 1.25rem) 0 0 clamp(0.75rem, 2vw, 1.25rem);
    pointer-events: none;
    content: '';
    border: 1px solid $line-gold;
    border-radius: 4px;
  }
}

.equipment__frame {
  position: relative;
  overflow: hidden;
  background-color: $night-soft;
  border-radius: 4px;
  box-shadow: $shadow-lg;

  img {
    width: 100%;
    aspect-ratio: 16 / 10;
    object-fit: cover;
    transition: transform 1.1s $ease-out;
  }
}

.equipment__tag {
  position: absolute;
  top: 1rem;
  left: 1rem;
  display: inline-flex;
  gap: 0.5rem;
  align-items: center;
  min-height: 36px;
  padding: 0.4rem 0.85rem;
  font-size: 0.75rem;
  font-weight: 600;
  color: $cream;
  letter-spacing: 0.04em;
  background-color: rgba($night, 0.72);
  border: 1px solid rgba($cream, 0.16);
  border-radius: $radius-pill;
  backdrop-filter: blur(8px);
}

.equipment__tag-dot {
  width: 6px;
  height: 6px;
  background-color: $gold-soft;
  border-radius: 50%;
}

.equipment__figure figcaption {
  display: flex;
  gap: 0.5rem;
  align-items: center;
  justify-content: flex-end;
  margin-top: 0.85rem;
  font-size: 0.75rem;
  color: $on-dark-mute;
  letter-spacing: 0.04em;

  &::before {
    width: 1.25rem;
    height: 1px;
    content: '';
    background-color: $gold;
  }
}

@media (hover: hover) and (pointer: fine) {
  .equipment__figure:hover img {
    transform: scale(1.035);
  }
}
</style>
