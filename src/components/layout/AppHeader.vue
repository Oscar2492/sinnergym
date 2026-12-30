<script setup lang="ts">
  import { Palette } from 'lucide-vue-next';
  import { useI18n } from 'vue-i18n';
  import { useFormat } from '../../composables/useFormat';
  import { useTheme } from '../../composables/useTheme';

  const { t } = useI18n();
  const { now } = useFormat();
  const { customizerOpen } = useTheme();
</script>

<template>
  <header
    class="h-[72px] md:h-[92px] border-b border-line flex items-center justify-between md:mb-[32px] mb-[22px] gap-3"
  >
    <div class="min-w-0">
      <small class="font-mono text-[10px] tracking-wider text-muted block md:text-[9px] truncate">
        {{ t('app.motto') }}
      </small>
      <h1 class="text-[19px] font-bold tracking-tight mt-[5px]">
        PROJECT <em class="text-lime font-bold">CUT.</em>
      </h1>
    </div>

    <div class="flex items-center gap-2.5 shrink-0">
      <span
        class="hidden sm:flex items-center gap-2 font-mono text-[10px] text-muted capitalize"
      >
        <span
          class="w-1.5 h-1.5 rounded-full bg-lime"
          style="box-shadow: 0 0 6px var(--neon-glow-strong)"
        ></span>
        {{ now }}
      </span>

      <button
        class="icon-btn"
        :aria-label="t('customizer.open')"
        :title="t('customizer.open')"
        @click="customizerOpen = true"
      >
        <Palette :size="17" />
      </button>
    </div>
  </header>
</template>
