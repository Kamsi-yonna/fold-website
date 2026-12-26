<template>
  <div class="page-wrapper">
    <SiteNavbar :inert="isOpen" />
    <main class="main-wrapper" :inert="isOpen">
      <slot />
    </main>
    <SiteFooter :inert="isOpen" />
    <BagPanel />
    <ToastMessage />
    <PageCurtain />
    <CustomCursor />
  </div>
</template>

<script setup lang="ts">
// While the bag is open, the page behind it can't be clicked or reached with the keyboard
const { isOpen } = useBagPanel()
</script>
