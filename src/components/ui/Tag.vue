<script setup lang="ts">
  defineProps<{
    variant?: 'lime' | 'muted';
  }>();
</script>

<template>
  <span
    class="font-mono text-[9px] rounded border px-2 py-0.5 uppercase tracking-wider"
    :class="
      variant === 'muted' ? 'text-muted border-line/40' : 'text-lime bg-lime/10 border-lime/20'
    "
  >
    <slot />
  </span>
</template>
