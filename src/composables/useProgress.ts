import { computed } from 'vue';

export function useProgress(completed: number, total: number) {
  const percentage = computed(() => {
    if (total <= 0) return 0;
    return Math.round((completed / total) * 100);
  });

  const remaining = computed(() => Math.max(0, total - completed));

  return {
    percentage,
    remaining,
  };
}
