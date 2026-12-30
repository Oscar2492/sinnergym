<script setup lang="ts">
  import Sidebar from './components/layout/Sidebar.vue';
  import MobileNav from './components/layout/MobileNav.vue';
  import AppHeader from './components/layout/AppHeader.vue';
  import AppFooter from './components/layout/AppFooter.vue';
  import ThemeCustomizer from './components/layout/ThemeCustomizer.vue';
  import { useTheme } from './composables/useTheme';

  useTheme();
</script>

<template>
  <div class="shell min-h-screen bg-bg">
    <Sidebar class="hidden md:flex" />
    <main
      class="page-padding-mobile page-pb-mobile md:ml-sidebar md:page-padding md:page-pb md:page-max-w lg:page-padding lg:page-pb"
    >
      <AppHeader />
      <RouterView />
      <AppFooter />
    </main>
    <MobileNav class="md:hidden" />
    <ThemeCustomizer />
  </div>
</template>
