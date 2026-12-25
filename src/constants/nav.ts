import {
  LayoutDashboard,
  Dumbbell,
  Apple,
  CheckCircle2,
  BookOpen,
  ChartNoAxesCombined,
} from 'lucide-vue-next';
import type { NavLink } from '../types';

export const navLinks: NavLink[] = [
  { to: '/', label: 'Inicio', icon: LayoutDashboard },
  { to: '/training', label: 'Entrenamiento', icon: Dumbbell },
  { to: '/nutrition', label: 'Nutrición', icon: Apple },
  { to: '/habits', label: 'Hábitos', icon: CheckCircle2 },
  { to: '/journal', label: 'Diario', icon: BookOpen },
  { to: '/stats', label: 'Progreso', icon: ChartNoAxesCombined },
];
