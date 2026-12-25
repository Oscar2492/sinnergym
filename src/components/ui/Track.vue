<script setup lang="ts">
  defineProps<{
    width: number;
    height?: string;
  }>();
</script>

<template>
  <div class="w-full rounded-[9px] bg-[#343c36] overflow-hidden h-1.5">
    <div
      class="h-full bg-lime rounded-[9px] transition-all duration-300"
      :style="{ width: `${width}%` }"
    />
  </div>
</template>
