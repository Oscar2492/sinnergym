import { createRouter, createWebHistory } from 'vue-router';
import Dashboard from '../views/Dashboard.vue';
import Training from '../views/Training.vue';
import Nutrition from '../views/Nutrition.vue';
import Habits from '../views/Habits.vue';
import Journal from '../views/Journal.vue';
import Stats from '../views/Stats.vue';
export default createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: Dashboard },
    { path: '/training', component: Training },
    { path: '/nutrition', component: Nutrition },
    { path: '/habits', component: Habits },
    { path: '/journal', component: Journal },
    { path: '/stats', component: Stats },
  ],
});
