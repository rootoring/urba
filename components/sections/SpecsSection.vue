<script setup lang="ts">
import { computed, nextTick } from 'vue';
import { millModels, specRows } from '~/data/models';
import type { MillModel, MillModelId, SpecDefinition } from '~/types/content';

const { selectedId: activeId } = useMillModelSelection();

const activeModel = computed<MillModel>(
  () => millModels.find((model) => model.id === activeId.value) ?? millModels[0]!,
);

function rowValue(row: SpecDefinition): string | undefined {
  return row.byModel?.[activeModel.value.id];
}

function selectModel(id: MillModelId) {
  activeId.value = id;
}

async function onTabKeydown(event: KeyboardEvent, index: number) {
  let nextIndex: number | null = null;

  if (event.key === 'ArrowRight') nextIndex = (index + 1) % millModels.length;
  else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + millModels.length) % millModels.length;
  else if (event.key === 'Home') nextIndex = 0;
  else if (event.key === 'End') nextIndex = millModels.length - 1;

  if (nextIndex === null) return;

  event.preventDefault();
  const model = millModels[nextIndex]!;
  activeId.value = model.id;

  await nextTick();
  document.getElementById(`specs-tab-${model.id}`)?.focus();
}
</script>

<template>
  <section id="specs" class="specs section section--sand" aria-labelledby="specs-title">
    <div class="container">
      <div class="specs__top">
        <SectionHeading
          v-reveal
          index="08"
          eyebrow="Характеристики"
          title-id="specs-title"
          title="Только то, что известно точно"
          lead="Выберите Большую или Маленькую модель — в таблице останутся только её характеристики."
        />

        <div
          v-reveal="1"
          class="specs__tabs"
          role="tablist"
          aria-label="Модель мельницы"
        >
          <button
            v-for="(model, index) in millModels"
            :id="`specs-tab-${model.id}`"
            :key="model.id"
            type="button"
            role="tab"
            class="specs__tab"
            :class="{ 'is-active': activeId === model.id }"
            :aria-selected="activeId === model.id"
            aria-controls="specs-panel"
            :tabindex="activeId === model.id ? 0 : -1"
            :data-specs-model="activeId === model.id ? '' : undefined"
            @click="selectModel(model.id)"
            @keydown="onTabKeydown($event, index)"
          >
            {{ model.name }}
          </button>
        </div>
      </div>

      <div
        id="specs-panel"
        v-reveal="2"
        class="specs__panel"
        role="tabpanel"
        :aria-labelledby="`specs-tab-${activeModel.id}`"
        tabindex="0"
      >
        <table class="specs__table">
          <caption class="sr-only">
            Характеристики модели «{{ activeModel.name }}»
          </caption>
          <thead>
            <tr>
              <th scope="col">Характеристика</th>
              <th scope="col">Значение</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="row in specRows"
              :key="row.id"
              :class="{ 'is-placeholder': !row.confirmed }"
            >
              <th scope="row">{{ row.label }}</th>
              <td>
                <template v-if="row.byModel">{{ rowValue(row) }}</template>
                <ul v-else-if="row.items" class="specs__list">
                  <li v-for="item in row.items" :key="item">{{ item }}</li>
                </ul>
                <span
                  v-else
                  :class="{ 'specs__value--placeholder': !row.confirmed }"
                >
                  {{ row.value }}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.specs__top {
  display: flex;
  flex-wrap: wrap;
  gap: 1.25rem 2rem;
  align-items: flex-start;
  justify-content: space-between;
}

.specs__tabs {
  display: inline-flex;
  flex: none;
  gap: 0.25rem;
  padding: 0.25rem;
  margin-left: auto;
  background-color: rgba($cream-soft, 0.7);
  border: 1px solid $line;
  border-radius: $radius-md;
}

.specs__tab {
  min-height: 44px;
  padding: 0.6rem 1.35rem;
  font-size: 0.875rem;
  font-weight: 600;
  line-height: 1.2;
  color: $ink-soft;
  letter-spacing: 0.01em;
  white-space: nowrap;
  border-radius: $radius-md;
  transition:
    color $dur $ease-out,
    background-color $dur $ease-out,
    box-shadow $dur $ease-out;

  @media (hover: hover) and (pointer: fine) {
    &:hover:not(.is-active) {
      color: $ink;
      background-color: rgba($cream, 0.85);
    }
  }

  &:focus-visible {
    @include focus-ring(2px);
  }

  &.is-active {
    color: $cream;
    background-color: $ink;
    box-shadow: 0 8px 18px -10px rgba($night, 0.7);
  }
}

.specs__panel {
  margin-top: clamp(2.25rem, 4.5vw, 3.5rem);
  overflow: hidden;
  background-color: $cream-soft;
  border: 1px solid $line;
  border-radius: $radius-md;
  box-shadow: $shadow-sm;

  &:focus-visible {
    @include focus-ring(4px);
  }
}

.specs__table {
  width: 100%;
  border-collapse: collapse;
  font-variant-numeric: tabular-nums;
  text-align: left;

  thead th {
    padding: 0.85rem clamp(1rem, 2.4vw, 2rem);
    font-size: 0.6875rem;
    font-weight: 600;
    color: $ink-mute;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    background-color: $cream-warm;
    border-bottom: 1px solid $line;

    &:first-child {
      width: 38%;
    }
  }

  tbody th,
  tbody td {
    padding: clamp(0.85rem, 1.7vw, 1.1rem) clamp(1rem, 2.4vw, 2rem);
    line-height: 1.55;
    vertical-align: top;
  }

  tbody tr {
    border-bottom: 1px solid $line;

    &:last-child {
      border-bottom: 0;
    }

    @media (hover: hover) and (pointer: fine) {
      &:hover {
        background-color: rgba($cream, 0.65);
      }
    }
  }

  tbody th {
    font-size: 0.9rem;
    font-weight: 500;
    color: $ink-mute;
  }

  tbody td {
    font-size: 0.95rem;
    font-weight: 600;
    color: $ink;
  }
}

.specs__value--placeholder {
  font-weight: 400;
  font-style: italic;
  color: $ink-mute;
}

.specs__list {
  display: grid;
  gap: 0.25rem;
  padding: 0;
  margin: 0;
  font-weight: 500;
  color: $ink;
  list-style: none;

  li {
    position: relative;
    padding-left: 0.9rem;
  }

  li::before {
    position: absolute;
    top: 0.62em;
    left: 0.1rem;
    width: 0.3rem;
    height: 0.3rem;
    content: '';
    background-color: $terracotta;
    border-radius: 50%;
  }
}

@include down('sm') {
  .specs__tabs {
    width: 100%;
  }

  .specs__tab {
    flex: 1;
    padding-inline: 1rem;
  }

  .specs__table {
    thead th {
      padding-block: 0.7rem;

      &:first-child {
        width: 42%;
      }
    }

    tbody th,
    tbody td {
      padding: 0.8rem 1rem;
      font-size: 0.85rem;
    }
  }
}
</style>
