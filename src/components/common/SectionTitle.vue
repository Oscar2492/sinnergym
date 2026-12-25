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
  <div class="flex items-end justify-between mb-[13px] mt-[30px]">
    <div>
      <small class="font-mono text-[10px] tracking-wider text-muted block">
        {{ label }}
      </small>
      <h3 class="text-[19px] mt-[5px]">{{ title }}</h3>
    </div>
    <template v-if="linkTo">
      <RouterLink
        :to="linkTo"
        class="flex items-center gap-[7px] text-lime text-decoration-none text-[10px] hover:underline"
      >
        {{ linkLabel }} <span>→</span>
      </RouterLink>
    </template>
    <template v-else>
      <slot name="right" />
    </template>
  </div>
</template>
