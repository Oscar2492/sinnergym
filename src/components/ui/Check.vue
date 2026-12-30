<script setup lang="ts">
  defineProps<{
    checked: boolean;
    size?: number;
  }>();
</script>

<template>
  <span
    class="grid place-items-center rounded-md flex-none transition-colors text-[11px] font-bold"
    :style="{ width: (size ?? 21) + 'px', height: (size ?? 21) + 'px' }"
    :class="
      checked
        ? 'neon-check border-0 bg-lime text-inverse'
        : 'border border-line text-transparent bg-field'
    "
  >
    {{ checked ? '✓' : '' }}
  </span>
</template>
