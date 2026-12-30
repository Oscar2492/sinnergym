<script setup lang="ts">
  defineProps<{
    variant?: 'lime' | 'muted' | 'cyan' | 'magenta';
  }>();
</script>

<template>
  <span
    class="tag-base"
    :class="
      variant === 'muted'
        ? 'tag-muted'
        : variant === 'cyan'
          ? 'tag-cyan'
          : variant === 'magenta'
            ? 'tag-magenta'
            : 'tag-accent'
    "
  >
    <slot />
  </span>
</template>
