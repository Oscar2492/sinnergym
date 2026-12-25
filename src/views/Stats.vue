<script setup lang="ts">
  import { useAppStore } from '../stores/app';
  import { useI18n } from 'vue-i18n';
  import { TrendingUp, Target, CalendarDays } from 'lucide-vue-next';
  import WelcomeBlock from '../components/common/WelcomeBlock.vue';
  import Card from '../components/ui/Card.vue';

  const { t } = useI18n();
  const s = useAppStore();
</script>

<template>
  <section class="mx-auto max-w-[1120px]">
    <WelcomeBlock
      :label="t('stats.title')"
      :title="t('stats.headline')"
      :highlight="t('stats.headlineAccent')"
      :description="t('stats.description')"
    />

    <div class="grid grid-cols-3 gap-[12px] md:grid-cols-3 lg:grid-cols-3">
      <Card class="stat p-[16px] grid gap-[10px]">
        <TrendingUp class="text-lime shrink-0" />
        <small class="font-mono text-[10px] text-muted">{{ t('stats.weightTitle') }}</small>
        <strong class="font-mono text-[29px]">
          {{ s.weight.toFixed(1) }}
          <i class="font-mono text-[11px] text-muted">{{ t('stats.weightUnit') }}</i>
        </strong>
        <p class="text-[11px] text-muted m-0">{{ t('stats.weightNote') }}</p>
      </Card>
      <Card class="stat p-[16px] grid gap-[10px]">
        <Target class="text-lime shrink-0" />
        <small class="font-mono text-[10px] text-muted">{{ t('stats.habitsTitle') }}</small>
        <strong class="font-mono text-[29px]">
          {{ s.completed }}
          <i class="font-mono text-[11px] text-muted">{{
            t('common.of', { total: s.habits.length })
          }}</i>
        </strong>
        <p class="text-[11px] text-muted m-0">{{ t('stats.habitsNote') }}</p>
      </Card>
      <Card class="stat p-[16px] grid gap-[10px]">
        <CalendarDays class="text-lime shrink-0" />
        <small class="font-mono text-[10px] text-muted">{{ t('stats.caloriesTitle') }}</small>
        <strong class="font-mono text-[29px]">
          {{ s.calories }}
          <i class="font-mono text-[11px] text-muted">{{ t('stats.caloriesUnit') }}</i>
        </strong>
        <p class="text-[11px] text-muted m-0">{{ t('stats.caloriesNote') }}</p>
      </Card>
    </div>

    <Card class="empty-chart p-[28px] mt-[14px]">
      <small class="font-mono text-[10px] tracking-wider text-muted block">
        {{ t('stats.chartTitle') }}
      </small>
      <h3 class="text-[19px] mt-[12px]">{{ t('stats.chartHeadline') }}</h3>
      <p class="text-[11px] text-muted line-height-[1.7] m-0 max-w-[600px]">
        {{ t('stats.chartNote') }}
      </p>
    </Card>

    <div
      class="notice mt-[16px] p-[14px_16px] rounded-[9px] bg-[#242a22] border border-[#4a563c] text-[#c5cfbf] text-[11px] line-height-[1.65]"
    >
      {{ t('stats.storageNotice') }}
    </div>
  </section>
</template>
