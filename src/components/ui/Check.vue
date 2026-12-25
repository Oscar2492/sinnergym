<script setup lang="ts">
  defineProps<{
    checked: boolean;
    size?: number;
  }>();
</script>

<template>
  <span
    class="grid place-items-center rounded flex-none transition-colors text-[11px]"
    :style="{ width: (size ?? 21) + 'px', height: (size ?? 21) + 'px' }"
    :class="
      checked ? 'border-0 bg-lime text-inverse' : 'border border-[#59645b] rounded-md text-[#111]'
    "
  >
    {{ checked ? '✓' : '' }}
  </span>
</template>
