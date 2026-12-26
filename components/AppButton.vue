<script setup lang="ts">
import { computed, resolveComponent } from 'vue';
import type { IconName } from '~/types/content';

type ButtonVariant = 'primary' | 'secondary' | 'light' | 'ghost-light' | 'outline';
type ButtonSize = 'sm' | 'md' | 'lg';

const props = withDefaults(
  defineProps<{
    /** Внутренняя ссылка: якорь «#models» или маршрут «/credits» */
    to?: string;
    /** Внешняя ссылка (откроется в новой вкладке) */
    href?: string;
    type?: 'button' | 'submit';
    variant?: ButtonVariant;
    size?: ButtonSize;
    icon?: IconName;
    iconLeft?: boolean;
    block?: boolean;
    disabled?: boolean;
    ariaLabel?: string;
  }>(),
  {
    to: undefined,
    href: undefined,
    type: 'button',
    variant: 'primary',
    size: 'md',
    icon: undefined,
    iconLeft: false,
    block: false,
    disabled: false,
    ariaLabel: undefined,
  },
);

const NuxtLinkComponent = resolveComponent('NuxtLink');

const isExternal = computed(() => {
  const target = props.href ?? props.to ?? '';
  return /^(https?:|mailto:|tel:)/.test(target);
});

const isHashLink = computed(() => Boolean(props.to?.startsWith('#')));

const tag = computed(() => {
  if (props.href || props.to) {
    if (isExternal.value || isHashLink.value) return 'a';
    return NuxtLinkComponent;
  }
  return 'button';
});

const opensNewTab = computed(() => /^https?:/.test(props.href ?? props.to ?? ''));

const bindings = computed(() => {
  if (tag.value === 'a') {
    const target = props.href ?? props.to ?? '#';
    return {
      href: target,
      target: opensNewTab.value ? '_blank' : undefined,
      rel: opensNewTab.value ? 'noopener noreferrer' : undefined,
    };
  }
  if (tag.value === 'button') {
    return {
      type: props.type,
      disabled: props.disabled || undefined,
    };
  }
  return { to: props.to };
});

const classes = computed(() => [
  `btn--${props.variant}`,
  `btn--${props.size}`,
  { 'btn--block': props.block },
]);

const shiftIcon = computed(() => props.icon === 'arrow-right');
</script>

<template>
  <component
    :is="tag"
    v-bind="bindings"
    class="btn"
    :class="classes"
    :aria-label="ariaLabel"
  >
    <AppIcon v-if="icon && iconLeft" :name="icon" class="btn__icon" />
    <span class="btn__label"><slot /></span>
    <AppIcon
      v-if="icon && !iconLeft"
      :name="icon"
      class="btn__icon"
      :class="{ 'btn__icon--shift': shiftIcon }"
    />
  </component>
</template>

<style scoped lang="scss">
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.65rem;
  min-height: 48px;
  padding: 0.8rem 1.5rem;
  font-family: $font-body;
  font-size: $fs-button;
  font-weight: 600;
  line-height: 1.2;
  letter-spacing: 0.01em;
  text-align: center;
  white-space: nowrap;
  border: 1.5px solid transparent;
  border-radius: $radius-xs;
  transition:
    background-color $dur $ease-out,
    border-color $dur $ease-out,
    color $dur $ease-out,
    transform $dur $ease-out,
    box-shadow $dur $ease-out;

  &:active {
    transform: translateY(0);
  }

  &:focus-visible {
    @include focus-ring(3px);
  }
}

.btn--block {
  width: 100%;
}

.btn__label {
  display: inline-block;
}

.btn__icon {
  width: 1.2em;
  height: 1.2em;
  transition: transform $dur $ease-out;
}

@media (hover: hover) and (pointer: fine) {
  .btn:hover .btn__icon--shift {
    transform: translateX(4px);
  }
}

// --- Варианты ---------------------------------------------------------------

.btn--primary,
.btn--secondary,
.btn--light,
.btn--ghost-light,
.btn--outline {
  @media (hover: hover) and (pointer: fine) {
    &:hover {
      transform: translateY(-2px);
    }
  }
}

.btn--primary {
  color: $cream;
  background-color: $terracotta;
  box-shadow: $shadow-accent;

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      background-color: $terracotta-deep;
    }
  }
}

.btn--secondary {
  color: $ink;
  background-color: transparent;
  border-color: $line-strong;

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      color: $cream;
      background-color: $ink;
      border-color: $ink;
    }
  }
}

.btn--light {
  color: $ink;
  background-color: $cream;

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      background-color: $sand;
    }
  }
}

.btn--ghost-light {
  color: $on-dark;
  background-color: transparent;
  border-color: rgba(245, 240, 231, 0.38);

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      color: $ink;
      background-color: $cream;
      border-color: $cream;
    }
  }
}

.btn--outline {
  color: $terracotta-deep;
  background-color: transparent;
  border-color: rgba(126, 54, 37, 0.4);

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      color: $cream;
      background-color: $terracotta;
      border-color: $terracotta;
    }
  }
}

// --- Размеры ----------------------------------------------------------------

.btn--sm {
  min-height: 44px;
  padding: 0.65rem 1.15rem;
  font-size: $fs-small;
}

.btn--lg {
  min-height: 56px;
  padding: 1rem 1.9rem;
  font-size: 1rem;
}

.btn:disabled,
.btn[disabled] {
  cursor: not-allowed;
  opacity: 0.6;
  transform: none;
  box-shadow: none;
}
</style>
