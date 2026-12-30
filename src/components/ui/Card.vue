<script setup lang="ts">
  defineProps<{
    padded?: boolean;
  }>();
</script>

<template>
  <article class="card-surface" :class="{ 'p-5': padded === true }">
    <slot />
  </article>
</template>
