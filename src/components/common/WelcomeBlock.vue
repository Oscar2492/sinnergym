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
  <div class="flex justify-between items-center mb-[24px]">
    <div>
      <small class="font-mono text-[10px] tracking-wider text-muted block">
        {{ label }}
      </small>
      <h2 class="text-[clamp(25px,_3vw,_34px)] tracking-tighter mt-[8px]">
        {{ title }} <em class="text-lime font-normal">{{ highlight }}</em>
      </h2>
      <p class="text-[12px] text-muted m-0 line-height-[1.7]">{{ description }}</p>
    </div>
    <template v-if="day">
      <div class="border border-line rounded-lg p-[10px_13px] font-mono text-[11px] text-muted">
        <b class="text-lime text-[19px]">{{ day }}</b>
      </div>
    </template>
  </div>
</template>
