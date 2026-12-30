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
    'bg-field border border-line rounded-lg text-text px-3 py-2 text-xs transition-colors disabled:opacity-50'.trim(),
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
