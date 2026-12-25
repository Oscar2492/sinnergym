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
  <article class="card flex gap-[15px] items-start">
    <b class="number font-mono text-[12px] text-lime pt-[2px] shrink-0">
      {{ String(index + 1).padStart(2, '0') }}
    </b>
    <div class="exercise-content flex-1">
      <h3 class="text-[13px] m-0 mb-[5px]">{{ exercise.name }}</h3>
      <p class="m-0 mb-[4px] text-xs text-text">
        {{ exercise.sets }} {{ t('training.series') }} · {{ exercise.reps }}
        {{ t('training.reps') }} · {{ exercise.rest }} {{ t('training.rest') }}
      </p>
      <small class="text-[10px] text-muted block mb-[4px]">{{ exercise.note }}</small>
      <label class="field-label block font-mono text-[10px] text-muted mb-[6px] mt-[0]">
        {{ t('training.loadLabel') }}
      </label>
      <input
        :value="load"
        type="number"
        min="0"
        step=".5"
        :placeholder="t('training.loadPlaceholder')"
        class="block w-[160px] px-2 py-[7px] text-xs bg-[#111513] border border-line rounded text-text focus:border-lime outline-none"
        @input="(e: Event) => emit('load-change', (e.target as HTMLInputElement).value)"
      />
    </div>
    <button
      class="w-[31px] h-[31px] rounded-lg border border-line bg-[#111513] text-[#929b94] text-[17px] flex items-center justify-center transition-colors"
      :class="{
        'bg-lime text-inverse border-lime': done,
      }"
      @click="emit('toggle')"
    >
      {{ done ? '✓' : '+' }}
    </button>
  </article>
</template>
