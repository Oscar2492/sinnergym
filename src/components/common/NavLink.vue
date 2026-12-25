<script setup lang="ts">
  import { RouterLink } from 'vue-router';
  import { computed } from 'vue';
  import type { NavLink } from '../../types';

  const props = defineProps<{
    link: NavLink;
    active: boolean;
  }>();

  const classes = computed(() =>
    [
      'flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-bold no-underline transition-colors',
      props.active ? 'bg-[#293128] text-lime' : 'text-[#aab1ab]',
    ].join(' '),
  );
</script>

<template>
  <RouterLink :to="link.to" :class="classes" exact>
    <component :is="link.icon" class="shrink-0" size="18" />
    <slot name="label">{{ link.label }}</slot>
  </RouterLink>
</template>
