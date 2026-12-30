<script setup lang="ts">
  import { RouterLink } from 'vue-router';
  import { computed } from 'vue';
  import type { NavLink as NavLinkItem } from '../../types';

  const props = defineProps<{
    link: NavLinkItem;
    active: boolean;
    mobile?: boolean;
  }>();

  const classes = computed(() =>
    [
      'nav-link no-underline font-semibold',
      props.mobile
        ? 'flex flex-col items-center justify-center gap-[3px] px-2.5 py-1.5 rounded-lg text-[10px]'
        : 'flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs',
      props.active ? 'nav-link-active' : '',
    ].join(' '),
  );
</script>

<template>
  <RouterLink :to="link.to" :class="classes" exact>
    <component :is="link.icon" class="shrink-0" :size="mobile ? 18 : 18" />
    <slot name="label">{{ link.label }}</slot>
  </RouterLink>
</template>
