import { computed } from 'vue';

const dateOptions: Intl.DateTimeFormatOptions = {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
};

export function useFormat() {
  const now = computed(() => new Date().toLocaleDateString('es-ES', dateOptions));

  const formatNumber = (value: number, options?: Intl.NumberFormatOptions): string =>
    value.toLocaleString('es-ES', options);

  const formatWeight = (value: number): string => `${value.toFixed(1)}`;

  const wordCount = (text: string): number => (text.trim() ? text.trim().split(/\s+/).length : 0);

  return {
    now,
    formatNumber,
    formatWeight,
    wordCount,
  };
}
