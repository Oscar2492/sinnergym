<script setup lang="ts">
  defineProps<{
    icon: unknown;
    label: string;
    value: string | number;
    unit?: string;
    caption?: string;
    percentage?: number;
    showTrack?: boolean;
  }>();
</script>

<template>
  <article class="card p-[16px]">
    <div class="flex items-center gap-[7px] mb-[12px]">
      <component :is="icon" class="w-[14px] text-lime shrink-0" />
      <small class="font-mono text-[10px] text-muted">{{ label }}</small>
    </div>
    <strong class="block font-mono text-[24px] mb-[8px]">
      {{ value
      }}<template v-if="unit"
        ><i class="font-mono text-[10px] text-muted">{{ unit }}</i></template
      >
    </strong>
    <template v-if="caption">
      <span class="text-xs text-muted block mb-[4px]">{{ caption }}</span>
    </template>
    <template v-if="showTrack && percentage !== undefined">
      <div class="h-[6px] rounded-[9px] bg-[#343c36] overflow-hidden mt-[12px]">
        <div class="h-full bg-lime rounded-[9px]" :style="{ width: `${percentage}%` }" />
      </div>
    </template>
    <slot />
  </article>
</template>
