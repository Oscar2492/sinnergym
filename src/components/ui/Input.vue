<script setup lang="ts">
  import { computed } from 'vue';

  defineProps<{
    modelValue: string | number;
    type?: string;
    placeholder?: string;
    disabled?: boolean;
    min?: string | number;
    max?: string | number;
    step?: string | number;
    required?: boolean;
  }>();

  const emit = defineEmits<{
    (e: 'update:modelValue', value: string): void;
  }>();

  const classes = computed(() =>
    'bg-[#111513] border border-line rounded text-text px-3 py-2 text-xs focus:border-lime outline-none transition-colors disabled:opacity-50'.trim(),
  );
</script>

<template>
  <input
    :type="type || 'text'"
    :placeholder="placeholder"
    :disabled="disabled"
    :min="min"
    :max="max"
    :step="step"
    :required="required"
    :value="modelValue"
    :class="classes"
    @input="(event: Event) => emit('update:modelValue', (event.target as HTMLInputElement).value)"
  />
</template>
