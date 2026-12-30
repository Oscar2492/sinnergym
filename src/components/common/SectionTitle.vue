<script setup lang="ts">
  import { RouterLink } from 'vue-router';

  defineProps<{
    label: string;
    title: string;
    linkTo?: string;
    linkLabel?: string;
  }>();
</script>

<template>
  <div class="flex items-end justify-between mb-[13px] mt-[30px] gap-3">
    <div>
      <small class="font-mono text-[10px] tracking-wider text-muted block">
        {{ label }}
      </small>
      <h3 class="text-[18px] font-semibold tracking-tight mt-[5px] text-text-soft">{{ title }}</h3>
    </div>
    <template v-if="linkTo">
      <RouterLink
        :to="linkTo"
        class="flex items-center gap-[6px] text-lime no-underline text-[10px] font-semibold hover:underline shrink-0"
      >
        {{ linkLabel }} <span aria-hidden="true">→</span>
      </RouterLink>
    </template>
    <template v-else>
      <slot name="right" />
    </template>
  </div>
</template>
