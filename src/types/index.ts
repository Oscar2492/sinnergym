export type Habit = {
  id: string;
  title: string;
  target: string;
  done: boolean;
};

export type Meal = {
  id: string;
  name: string;
  description: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
};

export type MealIdea = Omit<Meal, 'id'>;

export type RoutineItem = {
  name: string;
  sets: number;
  reps: string;
  rest: string;
  note: string;
};

export type Routine = {
  id: string;
  name: string;
  focus: string;
  items: RoutineItem[];
};

export type Win = string;

export type NavLink = {
  to: string;
  label: string;
  icon: unknown;
};
