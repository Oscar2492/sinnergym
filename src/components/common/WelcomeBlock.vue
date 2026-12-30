<script setup lang="ts">
  defineProps<{
    label: string;
    title: string;
    highlight: string;
    description: string;
    day?: string;
  }>();
</script>

<template>
  <div class="flex justify-between items-center mb-[24px] gap-4">
    <div class="min-w-0">
      <small class="font-mono text-[10px] tracking-wider text-muted block">
        {{ label }}
      </small>
      <h2 class="text-[clamp(25px,_3vw,_34px)] tracking-tight font-bold mt-[8px] text-text-soft">
        {{ title }} <em class="accent-text font-bold">{{ highlight }}</em>
      </h2>
      <p class="text-[12px] text-muted m-0 leading-[1.7]">{{ description }}</p>
    </div>
    <template v-if="day">
      <div
        class="border border-line rounded-xl p-[10px_14px] font-mono text-[11px] text-muted shrink-0 bg-panel"
      >
        <b class="text-lime text-[18px]">{{ day }}</b>
      </div>
    </template>
  </div>
</template>
