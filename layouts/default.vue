<template>
  <div class="site">
    <AppIconSprite />
    <SiteHeader />
    <main id="main-content" class="site__main" tabindex="-1">
      <slot />
    </main>
    <SiteFooter />
    <FloatingContact />
  </div>
</template>

<style scoped lang="scss">
.site {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  min-height: 100dvh;
}

.site__main {
  flex: 1;
  outline: none;
}
</style>
