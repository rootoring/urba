<template>
  <section id="heritage" class="heritage section section--cream" aria-labelledby="heritage-title">
    <div class="container">
      <div class="heritage__grid">
        <div class="heritage__copy">
          <SectionHeading
            v-reveal
            index="01"
            eyebrow="Традиция"
            title-id="heritage-title"
            title="Урбеч начинается с камня."
          />

          <div v-reveal="1" class="heritage__text">
            <p class="heritage__lead">
              В Дагестане урбеч готовили задолго до того, как он появился на полках больших
              городов. Ядра абрикосовых косточек, семена льна, конопли или тыквы перетирали
              на камне — неспешно, сохраняя всё, что дала земля.
            </p>
            <p>
              Каменные жернова — сердце этой традиции. Мы делаем их из натурального
              кремнистого песчаника: камню можно доверить вкус, а традиции — время.
            </p>
          </div>

          <blockquote v-reveal="2" class="heritage__quote">
            <p>Вкус урбеча — это вкус земли, камня и терпения.</p>
          </blockquote>

          <div v-reveal="3" class="heritage__badge">
            <span class="heritage__badge-icon">
              <AppIcon name="shield" />
            </span>
            <span class="heritage__badge-text">
              <strong class="numeral">1 год</strong>
              <span>гарантия на всю продукцию</span>
            </span>
          </div>
        </div>

        <div v-reveal="2" class="heritage__gallery">
          <figure class="heritage__figure heritage__figure--main">
            <div class="heritage__frame">
              <img
                src="/images/heritage-kubachi.webp"
                width="1400"
                height="933"
                alt="Посёлок Кубачи на горном склоне в Дагестане"
                loading="lazy"
                decoding="async"
              >
            </div>
            <figcaption>Кубачи · Дагестан</figcaption>
          </figure>

          <figure class="heritage__figure heritage__figure--secondary">
            <div class="heritage__frame">
              <img
                src="/images/heritage-gunib.webp"
                width="1400"
                height="933"
                alt="Село Гуниб в горах Дагестана"
                loading="lazy"
                decoding="async"
              >
            </div>
            <figcaption>Гуниб · Дагестан</figcaption>
          </figure>
        </div>
      </div>
    </div>

    <div v-reveal class="heritage__ornament container" aria-hidden="true">
      <OrnamentBand tone="gold" />
    </div>
  </section>
</template>

<style scoped lang="scss">
.heritage {
  overflow: hidden;
  background-color: $cream;
}

.heritage__grid {
  display: grid;
  gap: clamp(2.75rem, 6vw, 5rem);

  @include up('lg') {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.02fr);
    gap: clamp(3rem, 6vw, 6.5rem);
    align-items: center;
  }
}

.heritage__text {
  display: flex;
  flex-direction: column;
  gap: 1.05rem;
  max-width: 36rem;
  margin-top: clamp(1.5rem, 2.6vw, 2rem);
  font-size: 1.0625rem;
  line-height: 1.72;
  color: $ink-soft;
}

.heritage__lead {
  font-size: clamp(1.0625rem, 1rem + 0.25vw, 1.1875rem);
  color: $ink;
}

.heritage__quote {
  position: relative;
  max-width: 32rem;
  padding-left: clamp(1.1rem, 2vw, 1.75rem);
  margin-top: clamp(1.6rem, 3vw, 2.25rem);
  border-left: 2px solid $gold;

  p {
    font-family: $font-display;
    font-size: clamp(1.3rem, 1.1rem + 1.1vw, 1.95rem);
    line-height: 1.28;
    color: $ink;
    text-wrap: balance;
  }
}

.heritage__badge {
  display: inline-flex;
  gap: 0.9rem;
  align-items: center;
  align-self: flex-start;
  padding: 0.9rem 1.3rem 0.9rem 0.9rem;
  margin-top: clamp(1.6rem, 3vw, 2.25rem);
  background-color: $sand;
  border-radius: $radius-sm;
}

.heritage__badge-icon {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  color: $cream;
  background-color: $terracotta;
  border-radius: 50%;

  :deep(.icon) {
    width: 24px;
    height: 24px;
  }
}

.heritage__badge-text {
  display: flex;
  flex-direction: column;
  line-height: 1.25;

  strong {
    font-size: 1.65rem;
    color: $ink;
  }

  span {
    font-size: $fs-caption;
    color: $ink-soft;
  }
}

// --- Коллаж из фотографий ----------------------------------------------------

.heritage__gallery {
  position: relative;
  padding-bottom: clamp(1.5rem, 4vw, 3rem);

  &::before {
    position: absolute;
    top: clamp(1rem, 3vw, 2.5rem);
    right: -1rem;
    bottom: clamp(4rem, 9vw, 7rem);
    left: 28%;
    pointer-events: none;
    content: '';
    border: 1px solid $line-gold;
    border-radius: 4px;
  }
}

.heritage__figure {
  position: relative;
  margin: 0;

  figcaption {
    display: flex;
    gap: 0.5rem;
    align-items: center;
    margin-top: 0.75rem;
    font-size: 0.6875rem;
    font-weight: 600;
    color: $ink-mute;
    letter-spacing: 0.16em;
    text-transform: uppercase;

    &::before {
      flex: none;
      width: 1.5rem;
      height: 1px;
      content: '';
      background-color: $terracotta;
    }
  }
}

.heritage__frame {
  overflow: hidden;
  background-color: $sand;
  border-radius: 4px;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 1.1s $ease-out;
  }
}

.heritage__figure--main {
  width: 76%;

  .heritage__frame {
    aspect-ratio: 4 / 5;
    border-radius: $radius-arch;
    box-shadow: $shadow-md;
  }

  img {
    object-position: 50% 55%;
  }
}

.heritage__figure--secondary {
  position: absolute;
  right: 0;
  bottom: 0;
  z-index: 1;
  width: 47%;

  .heritage__frame {
    aspect-ratio: 4 / 3;
    padding: 0;
    overflow: hidden;
    border: 6px solid $cream;
    border-radius: 4px;
    box-shadow: $shadow-lg;
  }

  figcaption {
    justify-content: flex-end;
  }
}

@media (hover: hover) and (pointer: fine) {
  .heritage__figure {
    &:hover .heritage__frame img {
      transform: scale(1.045);
    }
  }
}

.heritage__ornament {
  margin-top: clamp(3rem, 6vw, 5rem);
  opacity: 0.55;
}

@include down('md') {
  .heritage__gallery {
    padding-bottom: 2rem;
    margin-inline: auto;
    max-width: 30rem;

    &::before {
      right: 0.25rem;
      left: 32%;
    }
  }

  .heritage__figure--secondary {
    width: 50%;

    figcaption {
      font-size: 0.625rem;
    }
  }
}
</style>
