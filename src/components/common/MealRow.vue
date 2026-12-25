<script setup lang="ts">
  import { useI18n } from 'vue-i18n';
  import { Trash2 } from 'lucide-vue-next';
  import type { Meal } from '../../types';

  const { t } = useI18n();

  defineProps<{
    meal: Meal;
  }>();

  const emit = defineEmits<{
    (e: 'remove', id: string): void;
  }>();
</script>

<template>
  <article class="card flex items-center justify-between gap-[10px] mb-[8px]">
    <div class="grid gap-[5px]">
      <b>{{ meal.name }}</b>
      <small class="text-[10px] text-muted">{{ meal.description }}</small>
      <span class="text-[10px] text-muted">
        {{ meal.calories }} {{ t('nutrition.caloriesUnit') }} · P {{ meal.protein }}g · C
        {{ meal.carbs }}g · G {{ meal.fat }}g
      </span>
    </div>
    <button
      class="bg-transparent border-none text-muted p-0 text-xs hover:text-lime transition-colors"
      @click="emit('remove', meal.id)"
    >
      <Trash2 :size="17" />
    </button>
  </article>
</template>
