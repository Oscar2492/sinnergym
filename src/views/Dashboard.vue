<script setup lang="ts">
  import { computed } from 'vue';
  import { useAppStore } from '../stores/app';
  import { useProgress } from '../composables/useProgress';
  import { useI18n } from 'vue-i18n';
  import { RouterLink } from 'vue-router';
  import {
    ArrowUpRight,
    Dumbbell,
    Flame,
    Droplets,
    Footprints,
    CheckCircle2,
  } from 'lucide-vue-next';
  import WelcomeBlock from '../components/common/WelcomeBlock.vue';
  import MetricCard from '../components/common/MetricCard.vue';
  import SectionTitle from '../components/common/SectionTitle.vue';
  import HabitItem from '../components/common/HabitItem.vue';
  import Card from '../components/ui/Card.vue';
  import Tag from '../components/ui/Tag.vue';
  import Track from '../components/ui/Track.vue';
  import Button from '../components/ui/Button.vue';
  import Input from '../components/ui/Input.vue';

  const { t } = useI18n();
  const s = useAppStore();
  const { percentage } = useProgress(
    () => s.completed,
    () => s.habits.length,
  );
  const left = computed(() => Math.max(0, s.calorieTarget - s.calories));

  function toggleHabit(id: string) {
    const habit = s.habits.find((h) => h.id === id);
    if (habit) habit.done = !habit.done;
  }
</script>

<template>
  <section class="mx-auto max-w-[1120px]">
    <WelcomeBlock
      :label="t('dashboard.title')"
      :title="t('dashboard.headline')"
      :highlight="t('dashboard.headlineAccent')"
      :description="t('dashboard.description')"
      :day="t('common.day', { day: '01' })"
    />

    <div class="grid grid-cols-1 md:grid-cols-[1.6fr_1fr] gap-[13px]">
      <Card class="p-[20px]">
        <div class="flex items-center justify-between mb-[22px]">
          <span class="font-mono text-[10px] tracking-wider text-muted">
            {{ t('dashboard.progressTitle') }}
          </span>
          <Tag variant="cyan">{{ t('dashboard.progressTag') }}</Tag>
        </div>
        <div class="flex items-center gap-[20px] mb-[22px]">
          <strong class="font-mono text-[48px] tracking-tighter shrink-0 whitespace-nowrap">
            01 <small class="text-[18px] text-muted">/90</small>
          </strong>
          <span class="grid gap-[5px] text-[13px]">
            <b class="text-text">Un comienzo.</b>
            <small class="text-[10px] text-muted">
              La consistencia supera a la intensidad puntual.
            </small>
          </span>
        </div>
        <Track :width="1.1" />
        <div class="flex justify-between mt-[10px] font-mono text-[9px] text-muted">
          <span>{{ t('dashboard.startDay') }}</span>
          <span>{{ t('dashboard.goalDay') }}</span>
        </div>
      </Card>

      <Card class="p-[20px]">
        <small class="font-mono text-[10px] tracking-wider text-muted block">
          {{ t('dashboard.weightTitle') }}
        </small>
        <div class="font-mono text-[43px] mb-[16px]">
          {{ s.weight.toFixed(1) }}
          <small class="text-[11px] text-lime">{{ t('dashboard.weightUnit') }}</small>
        </div>
        <label class="field-label block font-mono text-[10px] text-muted mb-[6px] mt-[0]">
          {{ t('dashboard.weightLabel') }}
        </label>
        <Input
          v-model.number="s.weight"
          type="number"
          step=".1"
          min="30"
          max="300"
          class="w-full"
        />
      </Card>
    </div>

    <div class="grid gap-[12px] mt-[13px] md:grid-cols-2 lg:grid-cols-4">
      <MetricCard
        :icon="CheckCircle2"
        :label="t('dashboard.habitsTitle')"
        :value="s.completed"
        :unit="t('common.of', { total: s.habits.length })"
        :show-track="true"
        :percentage="percentage"
      />
      <MetricCard
        :icon="Flame"
        :label="t('dashboard.caloriesTitle')"
        :value="s.calories"
        :unit="t('common.of', { total: s.calorieTarget })"
        :caption="t('common.remaining', { remaining: left })"
      />
      <MetricCard
        :icon="Droplets"
        :label="t('dashboard.waterTitle')"
        :value="s.water.toFixed(1)"
        :unit="t('dashboard.waterUnit')"
      >
        <template #default>
          <Button
            variant="secondary"
            size="sm"
            @click="s.water = Math.min(5, Math.round((s.water + 0.25) * 100) / 100)"
          >
            {{ t('dashboard.waterAdd') }}
          </Button>
        </template>
      </MetricCard>
      <MetricCard
        :icon="Footprints"
        :label="t('dashboard.stepsTitle')"
        :value="s.steps.toLocaleString('es-ES')"
        :unit="t('dashboard.stepsUnit')"
      >
        <template #default>
          <Input
            v-model.number="s.steps"
            type="number"
            min="0"
            :placeholder="t('dashboard.stepsPlaceholder')"
            class="compact w-[105px]"
          />
        </template>
      </MetricCard>
    </div>

    <SectionTitle
      :label="t('dashboard.dayTitle')"
      :title="t('dashboard.dayPlan')"
      link-to="/habits"
      :link-label="t('dashboard.viewHabits')"
    />

    <div class="grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-[13px]">
      <Card class="p-[20px]">
        <div class="flex items-center justify-between">
          <span class="font-mono text-[10px] tracking-wider text-muted">
            {{ t('dashboard.priorityHabits') }}
          </span>
          <RouterLink
            to="/habits"
            class="flex items-center gap-[7px] text-lime no-underline text-[10px] hover:underline"
          >
            {{ t('dashboard.viewAllHabits') }}
          </RouterLink>
        </div>
        <div class="mt-[13px]">
          <HabitItem
            v-for="h in s.habits.slice(0, 5)"
            :key="h.id"
            :habit="h"
            variant="line"
            @toggle="toggleHabit"
          />
        </div>
      </Card>

      <Card class="p-[20px] training-promo flex flex-col">
        <Dumbbell class="text-lime mb-[16px] mt-[16px]" />
        <h3 class="m-0">{{ t('dashboard.trainingTitle') }}</h3>
        <p class="text-[11px] text-muted leading-[1.7] mb-0">
          {{ t('dashboard.trainingDescription') }}
        </p>
        <RouterLink
          to="/training"
          class="glow-primary mt-auto inline-flex items-center gap-[7px] bg-lime text-inverse font-bold text-xs px-4 py-2.5 rounded-lg no-underline"
        >
          {{ t('dashboard.openTraining') }}
          <ArrowUpRight :size="15" />
        </RouterLink>
      </Card>
    </div>
  </section>
</template>
