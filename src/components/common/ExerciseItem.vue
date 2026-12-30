<script setup lang="ts">
  import { useI18n } from 'vue-i18n';
  import type { RoutineItem } from '../../types';

  const { t } = useI18n();

  defineProps<{
    exercise: RoutineItem;
    index: number;
    done: boolean;
    load: string;
  }>();

  const emit = defineEmits<{
    (e: 'toggle'): void;
    (e: 'load-change', value: string): void;
  }>();
</script>

<template>
  <article class="card-surface flex gap-[15px] items-start p-[16px]">
    <b class="number font-mono text-[12px] text-lime pt-[2px] shrink-0">
      {{ String(index + 1).padStart(2, '0') }}
    </b>
    <div class="exercise-content flex-1">
      <h3 class="text-[13px] font-semibold m-0 mb-[5px] text-text-soft">{{ exercise.name }}</h3>
      <p class="m-0 mb-[4px] text-xs text-text">
        {{ exercise.sets }} {{ t('training.series') }} · {{ exercise.reps }}
        {{ t('training.reps') }} · {{ exercise.rest }} {{ t('training.rest') }}
      </p>
      <small class="text-[10px] text-muted block mb-[4px]">{{ exercise.note }}</small>
      <label class="field-label block mb-[6px] mt-[0]">
        {{ t('training.loadLabel') }}
      </label>
      <input
        :value="load"
        type="number"
        min="0"
        step=".5"
        :placeholder="t('training.loadPlaceholder')"
        class="block w-[160px] px-2.5 py-[7px] text-xs bg-field border border-line rounded-lg text-text transition-colors"
        @input="(e: Event) => emit('load-change', (e.target as HTMLInputElement).value)"
      />
    </div>
    <button
      class="glow-hover w-[31px] h-[31px] rounded-lg border border-line bg-field text-muted text-[17px] flex items-center justify-center"
      :class="{
        'bg-lime text-inverse border-lime': done,
      }"
      :aria-label="exercise.name"
      @click="emit('toggle')"
    >
      {{ done ? '✓' : '+' }}
    </button>
  </article>
</template>
