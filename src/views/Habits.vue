<script setup lang="ts">
  import { useAppStore } from '../stores/app';
  import { useProgress } from '../composables/useProgress';
  import { useI18n } from 'vue-i18n';
  import WelcomeBlock from '../components/common/WelcomeBlock.vue';
  import Card from '../components/ui/Card.vue';
  import Track from '../components/ui/Track.vue';
  import HabitItem from '../components/common/HabitItem.vue';

  const { t } = useI18n();
  const s = useAppStore();
  const { percentage } = useProgress(
    () => s.completed,
    () => s.habits.length,
  );

  function toggleHabit(id: string) {
    const habit = s.habits.find((h) => h.id === id);
    if (habit) habit.done = !habit.done;
  }
</script>

<template>
  <section class="mx-auto max-w-[1120px]">
    <WelcomeBlock
      :label="t('habits.title')"
      :title="t('habits.headline')"
      :highlight="t('habits.headlineAccent')"
      :description="t('habits.description')"
    />

    <Card class="habit-summary p-[20px]">
      <div class="flex items-end justify-between gap-[20px] flex-wrap">
        <div>
          <small class="font-mono text-[10px] tracking-wider text-muted block">
            {{ t('habits.completionTitle') }}
          </small>
          <strong class="font-mono text-[31px] block mt-[6px]">
            {{ s.completed }}
            <small class="text-[13px] text-muted">{{
              t('common.of', { total: s.habits.length })
            }}</small>
          </strong>
        </div>
        <div class="flex-1 min-w-[180px] max-w-[360px]">
          <b class="font-mono text-[20px] text-lime block text-right mb-[8px]"
            >{{ percentage }}%</b
          >
          <Track :width="percentage" />
        </div>
      </div>
    </Card>

    <div class="grid grid-cols-1 gap-[9px] mt-[13px] md:grid-cols-2">
      <HabitItem
        v-for="(h, i) in s.habits"
        :key="h.id"
        :index="i"
        :habit="h"
        variant="card"
        @toggle="toggleHabit"
      />
    </div>

    <div
      class="notice-card mt-[16px] p-[14px_16px] text-[11px] leading-[1.65]"
    >
      {{ t('habits.notice') }}
    </div>
  </section>
</template>
