import { defineStore } from 'pinia';
import { computed, ref, watch } from 'vue';
import { habits as initialHabits, mealIdeas } from '../data';
const read = <T>(key: string, fallback: T): T => {
  try {
    const v = localStorage.getItem(key);
    return v ? (JSON.parse(v) as T) : fallback;
  } catch {
    return fallback;
  }
};
export const useAppStore = defineStore('app', () => {
  const habits = ref(
    initialHabits.map(([id, title, target]) => ({ id, title, target, done: false })),
  );
  const savedHabits = read<typeof habits.value>('pc-habits', habits.value);
  habits.value = savedHabits;
  const weight = ref(read('pc-weight', 104));
  const calorieTarget = ref(read('pc-target', 2000));
  const water = ref(read('pc-water', 0));
  const steps = ref(read('pc-steps', 0));
  const meals = ref(
    read<
      {
        id: string;
        name: string;
        description: string;
        calories: number;
        protein: number;
        carbs: number;
        fat: number;
      }[]
    >('pc-meals', []),
  );
  const journal = ref(read('pc-journal', ''));
  const wins = ref(read('pc-wins', ['', '', '', '', '']));
  const completed = computed(() => habits.value.filter((h) => h.done).length);
  const calories = computed(() => meals.value.reduce((s, m) => s + m.calories, 0));
  const protein = computed(() => meals.value.reduce((s, m) => s + m.protein, 0));
  const carbs = computed(() => meals.value.reduce((s, m) => s + m.carbs, 0));
  const fat = computed(() => meals.value.reduce((s, m) => s + m.fat, 0));
  for (const [key, value] of [
    ['pc-habits', habits],
    ['pc-weight', weight],
    ['pc-target', calorieTarget],
    ['pc-water', water],
    ['pc-steps', steps],
    ['pc-meals', meals],
    ['pc-journal', journal],
    ['pc-wins', wins],
  ] as const)
    watch(value, (v) => localStorage.setItem(key, JSON.stringify(v)), { deep: true });
  function addMeal(meal: (typeof mealIdeas)[number]) {
    meals.value.push({ ...meal, id: crypto.randomUUID() });
  }
  function removeMeal(id: string) {
    meals.value = meals.value.filter((m) => m.id !== id);
  }
  return {
    habits,
    weight,
    calorieTarget,
    water,
    steps,
    meals,
    journal,
    wins,
    completed,
    calories,
    protein,
    carbs,
    fat,
    mealIdeas,
    addMeal,
    removeMeal,
  };
});
