<script setup lang="ts">
  import { computed } from 'vue';
  import Check from '../ui/Check.vue';
  import type { Habit } from '../../types';

  const props = defineProps<{
    habit: Habit;
    index?: number;
    variant?: 'line' | 'card';
  }>();

  const emit = defineEmits<{
    (e: 'toggle', id: string): void;
  }>();

  const isCard = computed(() => props.variant === 'card');
</script>

<template>
  <template v-if="isCard">
    <article
      class="card flex items-center gap-[12px] p-[15px] cursor-pointer transition-colors hover:border-lime/30"
      @click="emit('toggle', habit.id)"
    >
      <b class="number font-mono text-[12px] text-lime shrink-0">
        {{ String(index ?? 0 + 1).padStart(2, '0') }}
      </b>
      <span class="flex-1 grid gap-[5px]">
        <strong :class="{ 'line-through text-[#7e8980]': habit.done }">
          {{ habit.title }}
        </strong>
        <small class="text-[10px] text-muted">{{ habit.target }}</small>
      </span>
      <Check :checked="habit.done" :size="16" class="shrink-0" />
    </article>
  </template>

  <template v-else>
    <div
      class="flex items-center gap-[12px] px-0 py-[12px] border-b border-line cursor-pointer transition-colors hover:bg-[#293128]/50 last:border-0"
      @click="emit('toggle', habit.id)"
    >
      <Check :checked="habit.done" :size="21" />
      <span class="grid gap-[4px]">
        <strong :class="{ 'line-through text-[#7e8980]': habit.done }">
          {{ habit.title }}
        </strong>
        <small class="text-[10px] text-muted">{{ habit.target }}</small>
      </span>
    </div>
  </template>
</template>
