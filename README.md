# PROJECT CUT — Vue 3 + TypeScript

MVP local preparado para continuar en OpenCode.

## Requisitos

- Node.js 20.19+ o 22.12+
- npm

## Arranque

```bash
npm install
npm run dev
```

Abre la URL que indique Vite (habitualmente http://localhost:5173).

## Build

```bash
npm run build
npm run preview
```

## Incluye

- Dashboard con peso, calorías, agua, pasos y avance diario.
- Rutinas Upper A / Lower A / Upper B / Lower B, con series, repeticiones, descansos, RIR orientativo, registro de cargas y guardado de sesión.
- Nutrición: objetivo calórico editable, macros, ejemplos de comidas y registro manual.
- Los 10 hábitos originales del reto de 90 días.
- Diario y cinco victorias.
- Estadísticas básicas.
- Diseño responsive para escritorio y móvil.
- Persistencia local con localStorage.

## Límites conocidos de este MVP

- Datos guardados únicamente en el navegador; no hay login, nube ni sincronización.
- Los datos diarios aún no están separados por fecha; falta calendario e histórico.
- No hay histórico de peso ni gráficas reales.
- Los valores de alimentos son ejemplos estimados, no datos nutricionales exactos.
- 2.000 kcal y 3 litros de agua son valores iniciales editables, no prescripciones universales.
- Se conservan los 10 hábitos originales. Las 300 flexiones diarias pueden ser excesivas junto al trabajo de fuerza y deben revisarse según recuperación y molestias.
- Rutina conservadora de readaptación; ajustar cargas y rango según tolerancia. No entrenar con dolor articular/tendinoso.

## Próximos pasos recomendados

1. Añadir registro por fecha y calendario de 90 días.
2. Crear histórico de peso, medidas y gráficas.
3. Exportación/importación y copias de seguridad.
4. CRUD completo de rutinas, ejercicios y comidas.
5. Tests y validación.
6. Integrar Capacitor cuando la versión web esté estable.

Stack: Vue 3, TypeScript, Vite, Pinia, Vue Router, lucide-vue-next.
