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
    'inline-flex items-center justify-center gap-2 font-sans rounded-lg transition-colors disabled:opacity-50 disabled:pointer-events-none';

  const variants = computed(() => {
    const v: Record<string, string> = {
      primary: 'glow-primary bg-lime text-inverse font-bold text-xs px-4 py-2.5',
      secondary:
        'bg-panel border border-line text-lime text-xs px-3 py-1.5 glow-hover hover:border-lime accent-bg-hover active:brightness-95',
      ghost: 'bg-transparent text-muted text-xs hover:text-lime active:opacity-70',
      icon: 'w-8 h-8 rounded-lg bg-field border border-line text-muted glow-hover hover:bg-lime hover:text-inverse hover:border-lime active:brightness-95',
      tab: 'bg-panel text-muted border border-line text-xs px-4 py-2.5 glow-hover hover:text-lime accent-bg-hover active:opacity-80',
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
