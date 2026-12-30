import { computed, toValue, type MaybeRefOrGetter } from 'vue';

export function useProgress(
  completed: MaybeRefOrGetter<number>,
  total: MaybeRefOrGetter<number>,
) {
  const percentage = computed(() => {
    const t = toValue(total);
    if (t <= 0) return 0;
    return Math.round((toValue(completed) / t) * 100);
  });

  const remaining = computed(() => Math.max(0, toValue(total) - toValue(completed)));

  return {
    percentage,
    remaining,
  };
}
