<script setup lang="ts">
import { iconSprite } from '~/utils/icons';
</script>

<template>
  <!-- Статичный спрайт проекта: строка собрана в utils/icons.ts, пользовательских данных здесь нет -->
  <!-- eslint-disable vue/no-v-html -->
  <svg
    xmlns="http://www.w3.org/2000/svg"
    class="icon-sprite"
    aria-hidden="true"
    focusable="false"
    v-html="iconSprite"
  />
  <!-- eslint-enable vue/no-v-html -->
</template>

<style scoped lang="scss">
.icon-sprite {
  position: absolute;
  width: 0;
  height: 0;
  overflow: hidden;
  pointer-events: none;
}
</style>
