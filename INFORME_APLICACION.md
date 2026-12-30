# SinnerGym Aplicación Completa - Informe Detallado

## 📊 Resumen General
Aplicación Vue 3 + Tailwind CSS v4 para seguimiento de fitness y disciplina personal. 6 vistas, 15+ componentes reutilizables, sistema de almacenamiento en localStorage.

---

## 🗂️ Estructura de Rutas

| Ruta | Componente | Título i18n |
|------|-----------|-------------|
| `/` | `Dashboard.vue` | `PANEL DE CONTROL` |
| `/training` | `Training.vue` | `Fuerza con control` |
| `/nutrition` | `Nutrition.vue` | `NUTRICIÓN · ADHERENCIA · CONTROL` |
| `/habits` | `Habits.vue` | `DISCIPLINA DIARIA · 90 DÍAS` |
| `/journal` | `Journal.vue` | `REFLEXIÓN · RESPONSABILIDAD` |
| `/stats` | `Stats.vue` | `DATOS · EVOLUCIÓN · CONSISTENCIA` |

---

## 📍 Vistas Completas

### 1. `Dashboard.vue` - Panel Principal
**Componentes anidados:**
- `WelcomeBlock` - Cabecera con título/día
- `Card` (x2) - Progress card y peso
- `Track` - Barra de progreso
- `MetricCard` (x4) - Hábitos, calorías, agua, pasos
- `SectionTitle` - Con enlace a hábitos
- `HabitItem` (varios) - Lista de hábitos
- `Card` - Promoción de entrenamiento
- `RouterLink` - Enlace a entrenamiento

**Interactividad:**
- Input numérico para peso
- Button para añadir agua
- Input para pasos
- toggle en hábitos

**Colores usados:**
- `bg-panel`, `text-lime`, `text-muted`, `border-line`
- `bg-lime` en tags y botones
- `bg-[#111513]` en inputs

### 2. `Habits.vue` - Seguimiento de Hábitos
**Componentes anidados:**
- `WelcomeBlock`
- `Card` - Resumen con Track
- `HabitItem` (varios, variante card y line)
- `div` notice - mensaje informativo

**Interactividad:**
- toggle hábito (marcar como done)
- vista card y line variant

**Colores usados:**
- `bg-[#242a22]` en notice
- `border-[#4a563c]`
- `text-[#c5cfbf]`
- `bg-lime` en percentage

### 3. `Journal.vue` - Diario Personal
**Componentes anidados:**
- `WelcomeBlock`
- `Card` - journal con textarea
- `Tag` variante lime
- `Card` - wins con inputs

**Interactividad:**
- textarea multi-línea para escritura
- inputs para 5 "víctories"
- Tag muestra conteo de palabras

**Colores usados:**
- `bg-[#111513]` en textarea
- `border-border-line`
- `text-text` y `text-muted`

### 4. `Nutrition.vue` - Registro de Comidas
**Componentes anidados:**
- `WelcomeBlock`
- `Card` - calorías con progreso visual
- `Card` - macros (protein/carbs/fat)
- `button` v-for mealIdeas - tarjetas comida
- `form` custom - registro manual
- `Input` x4 - nombre, kcal, protein, carbs, fat
- `Button` primary - añadir comida
- `div` empty - cuando no hay comidas
- `MealRow` v-for meals - lista de comidas registradas

**Interactividad:**
- Formulario completo con validación
- Botón añadir comida
- Each MealRow tiene botón eliminar
- Progress bar lime en calorías

**Colores usados:**
- `bg-lime` en progreso calorías
- `border-line` en borders
- `text-muted` en textos secundarios
- `bg-[#343c36]` en tracks internos

### 5. `Stats.vue` - Estadísticas y Evolución
**Componentes anidados:**
- `WelcomeBlock`
- `Card` stat (x3) - peso, hábitos, calorías
- `Card` empty-chart - placeholder para gráfica
- `div` notice - aviso de almacenamiento

**Interactividad:**
- Solo display de datos almacenados
- placeholder para futura gráfica

**Colores usados:**
- `text-lime` en íconos y títulos
- `bg-[#242a22]` en notice
- `border-[#4a563c]`
- `bg-panel` en cards stat

### 6. `Training.vue` - Rutinas de Ejercicio
**Componentes anidados:**
- `WelcomeBlock`
- `div` notice - información sobre RIR
- `div` tabs - botones para cambiar rutina (upperA, lowerA, upperB, lowerB)
- `ExerciseItem` v-for ejercicios
- `div` save-row - contador y botón guardar
- `div` notice - aviso cardio

**Interactividad:**
- Seleccionar rutina (toggle tabs)
- Marcar ejercicios como done
- Input carga utilizada
- Guardar sesión en localStorage
- Tracking de series/reps/descanso

**Colores usados:**
- `bg-[#1b201d]` en tabs seleccionados
- `text-muted` / `text-lime`
- `border-border-line`
- `bg-[#242a22]` en notices
- `bg-lime/16` en estado lime/16

---

## 🧩 Componentes Principales

### Layout
- **App.vue** - Concha principal con Sidebar + Main + MobileNav
- **Sidebar.vue** - Menú lateral fijo con enlaces navegación
- **AppHeader.vue** - Header superior con fecha
- **AppFooter.vue** - Footer inferior
- **MobileNav.vue** - Navegador para móvil

### Common (components comunes)
- **WelcomeBlock** - Título/highlight/description/día
- **SectionTitle** - Título de sección con enlace opcional
- **NavLink** - Enlace de navegación con estado active
- **ExerciseItem** - Fila de ejercicio con input de carga
- **HabitItem** - Ítem de hábito (variante card/line)
- **MealRow** - Fila de comida en Nutrition
- **MetricCard** - Card métrico con icono/valor/rastreador

### UI (primitivas)
- **Button** - Botones con variantes primary/secondary/ghost/icon/tab
- **Tag** - Etiqueta pequeña (lime/muted)
- **Check** - Cuadro de verificación
- **Input** - Campo de input estilado
- **Track** - Barra de progreso horizontal
- **Card** - Contenedor con panel background

---

## 💾 Almacenamiento (Pinia Store - useAppStore)

**Datos persistentes en localStorage:**
- `pc-habits` - Array de hábitos con estado done
- `pc-weight` - Peso número
- `pc-target` - Objetivo calórico diario
- `pc-water` - Agua en litros
- `pc-steps` - Número de pasos
- `pc-meals` - Array de comidas registradas
- `pc-journal` - Texto del diario
- `pc-wins` - Array de 5 victorias

**Computed derivados:**
- `completed` - Número de hábitos marcados
- `calories` - Suma total de calorías de meals
- `protein`, `carbs`, `fat` - Suma de macros

**Actions:**
- `addMeal()` - Agregar comida de ideas predefinidas
- `removeMeal(id)` - Quitar comida
- Guardado automático via watch en cada valor

---

## 🌈 Paleta de Colores Actual

| Variable | Hex | Uso |
|---|---|---|
| `--bg` | `#101211` | Fondo página |
| `--color-panel` | `#191d1b` | Cards/surfaces |
| `--color-line` | `#2c332f` | Borders |
| `--color-muted` | `#929b94` | Texto secundario |
| `--color-text` | `#eef0eb` | Texto primary |
| `--color-text-soft` | `#f5f6f1` | Texto suave |
| `--color-lime` | `#b9f35a` | Acento primary |
| `--color-lime-dark` | `#829e50` | Lime oscuro |
| `--color-inverse` | `#151a12` | Inverse |

**Hex usados hardcoded en componentes:**
- `#101211`, `#191d1b`, `#2c332f`, `#929b94`, `#eef0eb`, `#f5f6f1`
- `#b9f35a` (lime principal)
- `#829e50` (lime dark)
- `#111513` (fondo inputs)
- `#343c36` (track background)
- `#242a22` (notice bg)
- `#4a563c` (notice border)
- `#c5cfbf` (notice text)
- `#1b201d` (tab active)
- `#293128` (nav link active)
- `#aab1ab` (nav link inactive)
- `#7e8980` (line-through text)
- `#b4beb4` (secondary muted)

---

## 🔄 Flujo de Datos Principales

1. **Usuario interactúa** con inputs, buttons, habit toggles
2. **Pinia store** actualiza estado reactivo
3. **localStorage** persiste cambios automáticamente
4. **Vistas** se re-renderizan con nuevos valores
5. **Progress calculations** use `useProgress()` composable

---

## 🎯 Oportunidades de Mejora para Tema Cyberpunk

Basado en el análisis completo, aquí tienes las áreas clave para el tema neon:

### Colores que transformar:
- `--bg`: de `#101211` a negro más profundo con tono cibernético
- `--color-lime`: de `#b9f35a` a lime eléctrico `#c8ff00`
- Añadir: `--color-cyan`, `--color-magenta`, `--color-purple`
- Efectos glow en texts y borders

### Componentes que necesitan update:
- **Button.vue** - Todas las variantes con shadows neon
- **Track.vue** - Barra progreso con glow
- **MetricCard.vue** - Barra progreso interna
- **All Card components** - Border glow neon
- **Inputs** - Focus glow neon
- **Navlinks** - Estado active con cian/magenta
- **Sidebar** - Accent cyan en lugar de lime

### Nuevas capacidades:
- Theme toggle (cyberpunk/dark/forest)
- Accent color user-selectable
- Reduce motion media query
- Contrast accessibility checks