<script setup lang="ts">
  import { computed } from 'vue';

  const props = defineProps<{
    variant?: 'primary' | 'secondary' | 'ghost' | 'icon' | 'tab';
    size?: 'sm' | 'md';
    disabled?: boolean;
    type?: 'button' | 'submit' | 'reset';
  }>();

  const emit = defineEmits<{
    (e: 'click', event: MouseEvent): void;
  }>();

  const base =
    'inline-flex items-center justify-center gap-2 font-sans rounded transition-colors disabled:opacity-50 disabled:pointer-events-none disabled:hover:none';

  const variants = computed(() => {
    const v: Record<string, string> = {
      primary:
        'bg-lime text-inverse font-bold text-xs px-4 py-2.5 hover:bg-lime/90 active:bg-lime/80',
      secondary:
        'bg-panel border border-line text-lime text-xs px-3 py-1.5 hover:bg-[#293128] active:bg-[#1f2522]',
      ghost: 'bg-transparent text-muted text-xs hover:text-lime active:text-lime/80',
      icon: 'w-8 h-8 rounded bg-[#111513] border border-line text-muted hover:bg-lime hover:text-inverse active:bg-lime/80',
      tab: 'bg-[#1b201d] text-muted border border-line text-xs px-4 py-2.5 hover:bg-lime/10 hover:text-lime active:bg-lime/20',
    };
    return v[props.variant ?? 'primary'];
  });

  const classes = computed(() => `${base} ${variants.value}`.trim());
</script>

<template>
  <button
    :type="type ?? 'button'"
    :disabled="disabled"
    :class="classes"
    @click="emit('click', $event)"
  >
    <slot />
  </button>
</template>
