<script setup lang="ts">
import type { IconName } from '~/types/content';

defineProps<{
  name: IconName;
}>();
</script>

<template>
  <svg class="icon" aria-hidden="true" focusable="false" width="24" height="24">
    <use :href="`#i-${name}`" />
  </svg>
</template>

<style scoped lang="scss">
.icon {
  flex: none;
  width: 1.25em;
  height: 1.25em;
}
</style>
