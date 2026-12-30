<script setup lang="ts">
  import { useRoute } from 'vue-router';
  import { computed } from 'vue';
  import { useI18n } from 'vue-i18n';
  import { navLinks } from '../../constants/nav';
  import NavLink from '../common/NavLink.vue';

  const route = useRoute();
  const { t } = useI18n();

  const path = computed(() => route.path);
</script>

<template>
  <aside
    class="fixed inset-y-0 left-0 z-50 flex flex-col sidebar-width bg-panel border-r border-line p-[26px_18px]"
  >
    <RouterLink to="/" class="block no-underline">
      <span class="text-text-soft font-extrabold text-[21px] tracking-tight">PROJECT</span
      ><b class="text-lime font-extrabold text-[21px] tracking-tight"> CUT.</b>
      <small class="block font-mono text-[9px] tracking-[0.16em] text-muted mt-[8px] leading-none">
        {{ t('app.subtitle') }}
      </small>
    </RouterLink>

    <nav class="grid gap-[6px] mt-[46px]">
      <NavLink v-for="link in navLinks" :key="link.to" :link="link" :active="path === link.to" />
    </nav>

    <div
      class="mt-auto pt-4 border-t border-line font-mono text-[9px] tracking-wider text-muted flex items-center justify-between gap-2"
    >
      <span class="flex items-center gap-2 min-w-0">
        <span
          class="w-1.5 h-1.5 rounded-full bg-lime shrink-0"
          style="box-shadow: 0 0 6px var(--neon-glow-strong)"
        ></span>
        <span class="truncate">{{ t('common.activeChallenge') }}</span>
      </span>
      <b class="text-lime shrink-0">{{ t('common.day', { day: '01' }) }}</b>
    </div>
  </aside>
</template>
