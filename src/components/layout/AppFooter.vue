<script setup lang="ts">
  import { useI18n } from 'vue-i18n';

  const { t } = useI18n();
</script>

<template>
  <footer class="text-center text-muted font-mono text-[9px] tracking-wider mb-[10px] mt-[45px]">
    {{ t('app.name') }} · {{ t('app.tagline') }}
  </footer>
</template>
