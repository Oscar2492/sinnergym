<script setup lang="ts">
  defineProps<{
    width: number;
    height?: string;
  }>();
</script>

<template>
  <div class="w-full rounded-full bg-track h-1.5">
    <div
      class="h-full neon-progress"
      :style="{
        width: `${width}%`,
      }"
    />
  </div>
</template>
