<script setup lang="ts">
  import { useI18n } from 'vue-i18n';

  const { t } = useI18n();
</script>

<template>
  <footer
    class="text-center text-muted font-mono text-[9px] tracking-wider mb-[10px] mt-[45px] flex items-center justify-center gap-2"
  >
    <span class="w-1 h-1 rounded-full bg-lime/70" aria-hidden="true"></span>
    {{ t('app.name') }} · {{ t('app.tagline') }}
  </footer>
</template>
