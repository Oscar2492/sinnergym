<script setup lang="ts">
  import { useRoute } from 'vue-router';
  import { computed } from 'vue';
  import { useI18n } from 'vue-i18n';
  import { navLinks } from '../../constants/nav';
  import NavLink from '../common/NavLink.vue';

  const route = useRoute();
  const { t } = useI18n();

  const path = computed(() => route.path);

  const brandClasses =
    'block text-text-soft text-decoration-none text-[22px] font-extrabold tracking-tighter';
</script>

<template>
  <aside
    class="fixed inset-y-0 left-0 z-50 flex flex-col sidebar-width bg-panel border-r border-line p-[30px_19px]"
  >
    <RouterLink to="/" :class="brandClasses">
      <span class="text-text-soft font-extrabold text-[22px] tracking-tighter">PROJECT</span>
      <b class="text-lime font-extrabold text-[22px] tracking-tighter">CUT.</b>
      <small class="block font-mono text-[10px] tracking-wider text-muted mt-[9px] leading-none">
        {{ t('app.subtitle') }}
      </small>
    </RouterLink>

    <nav class="grid gap-[7px] mt-[55px]">
      <NavLink v-for="link in navLinks" :key="link.to" :link="link" :active="path === link.to" />
    </nav>

    <div class="mt-auto font-mono text-[10px] tracking-wider text-muted">
      ● {{ t('common.activeChallenge') }}
      <b class="text-lime float-right">{{ t('common.day', { day: '01' }) }}</b>
    </div>
  </aside>
</template>
