<script setup lang="ts">
  import { useI18n } from 'vue-i18n';
  import { useFormat } from '../../composables/useFormat';

  const { t } = useI18n();
  const { now } = useFormat();
</script>

<template>
  <header
    class="h-[72px] md:h-[92px] border-b border-line flex items-center justify-between md:mb-[32px] mb-[22px]"
  >
    <div>
      <small class="font-mono text-[10px] tracking-wider text-muted block md:text-[9px]">
        {{ t('app.motto') }}
      </small>
      <h1 class="text-[19px] mt-[5px]">PROJECT <em class="text-lime font-normal">CUT.</em></h1>
    </div>
    <span class="font-mono text-[9px] md:text-[10px] text-muted capitalize">
      {{ now }}
    </span>
  </header>
</template>
