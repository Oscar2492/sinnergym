<script setup lang="ts">
  import { useRoute } from 'vue-router';
  import { computed } from 'vue';
  import { navLinks } from '../../constants/nav';
  import NavLink from '../common/NavLink.vue';

  const route = useRoute();
  const path = computed(() => route.path);
</script>

<template>
  <nav
    class="fixed inset-x-0 bottom-0 z-[10] flex justify-around bg-[#171c19] border-t border-line px-2 py-[7px] pb-[calc(7px+env(safe-area-inset-bottom))] md:hidden"
  >
    <NavLink v-for="link in navLinks" :key="link.to" :link="link" :active="path === link.to">
      <template #label>
        <component :is="link.icon" class="shrink-0" size="18" />
        <small class="text-[8px]">{{ link.label }}</small>
      </template>
    </NavLink>
  </nav>
</template>
