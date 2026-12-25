<script setup lang="ts">
  defineProps<{
    padded?: boolean;
  }>();
</script>

<template>
  <article
    class="bg-panel border border-line rounded-xl p-5 transition-colors hover:border-lime/30"
    :class="{ 'p-5': padded !== false }"
  >
    <slot />
  </article>
</template>
