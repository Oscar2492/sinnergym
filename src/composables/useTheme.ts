import { reactive, ref, watch } from 'vue';

export type ThemeFont = 'manrope' | 'grotesk' | 'chakra' | 'system';

export type ThemeConfig = {
  accent: string;
  bg: string;
  text: string;
  font: ThemeFont;
  glow: number;
};

export type ThemePreset = {
  id: string;
  accent: string;
  bg: string;
  text: string;
  font: ThemeFont;
  glow: number;
};

export const FONTS: Record<ThemeFont, { label: string; stack: string }> = {
  manrope: { label: 'Manrope', stack: "'Manrope', system-ui, sans-serif" },
  grotesk: { label: 'Space Grotesk', stack: "'Space Grotesk', 'Manrope', system-ui, sans-serif" },
  chakra: { label: 'Chakra Petch', stack: "'Chakra Petch', 'Manrope', system-ui, sans-serif" },
  system: { label: 'Sistema', stack: "system-ui, -apple-system, 'Segoe UI', sans-serif" },
};

export const PRESETS: ThemePreset[] = [
  { id: 'cyber', accent: '#c8ff00', bg: '#070a12', text: '#e6edf7', font: 'manrope', glow: 55 },
  { id: 'cyan', accent: '#00e5ff', bg: '#040a12', text: '#e6f4f8', font: 'grotesk', glow: 55 },
  { id: 'synthwave', accent: '#ff3df2', bg: '#0d0618', text: '#f3e8ff', font: 'chakra', glow: 65 },
  { id: 'matrix', accent: '#00ff88', bg: '#030a06', text: '#d8ffe9', font: 'chakra', glow: 55 },
  { id: 'solar', accent: '#ffb300', bg: '#0f0a05', text: '#f6ecdc', font: 'grotesk', glow: 45 },
];

export const DEFAULT_THEME: ThemeConfig = {
  accent: PRESETS[0].accent,
  bg: PRESETS[0].bg,
  text: PRESETS[0].text,
  font: PRESETS[0].font,
  glow: PRESETS[0].glow,
};

const STORAGE_KEY = 'pc-theme';

function loadTheme(): ThemeConfig {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_THEME };
    const parsed = JSON.parse(raw) as Partial<ThemeConfig>;
    return {
      ...DEFAULT_THEME,
      ...parsed,
      font: (parsed.font && parsed.font in FONTS ? parsed.font : DEFAULT_THEME.font) as ThemeFont,
    };
  } catch {
    return { ...DEFAULT_THEME };
  }
}

function parseHex(hex: string): { r: number; g: number; b: number } {
  let h = (hex || '#000000').replace('#', '').trim();
  if (h.length === 3) {
    h = h
      .split('')
      .map((c) => c + c)
      .join('');
  }
  if (h.length !== 6 || /[^0-9a-f]/i.test(h)) h = '000000';
  const n = parseInt(h, 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}

function toHex({ r, g, b }: { r: number; g: number; b: number }): string {
  const c = (v: number) =>
    Math.max(0, Math.min(255, Math.round(v)))
      .toString(16)
      .padStart(2, '0');
  return `#${c(r)}${c(g)}${c(b)}`;
}

function mix(a: string, b: string, amount: number): string {
  const A = parseHex(a);
  const B = parseHex(b);
  return toHex({
    r: A.r + (B.r - A.r) * amount,
    g: A.g + (B.g - A.g) * amount,
    b: A.b + (B.b - A.b) * amount,
  });
}

function rgba(hex: string, alpha: number): string {
  const { r, g, b } = parseHex(hex);
  return `rgba(${r}, ${g}, ${b}, ${Math.max(0, Math.min(1, alpha)).toFixed(3)})`;
}

function applyTheme(t: ThemeConfig): void {
  const root = document.documentElement.style;
  const accent = t.accent || DEFAULT_THEME.accent;
  const bg = t.bg || DEFAULT_THEME.bg;
  const text = t.text || DEFAULT_THEME.text;
  const glowLevel = Math.max(0, Math.min(100, t.glow)) / 100;
  const glowAlpha = glowLevel * 0.7;

  root.setProperty('--bg', bg);
  root.setProperty('--color-bg', bg);
  root.setProperty('--color-panel', mix(bg, '#ffffff', 0.055));
  root.setProperty('--color-field', mix(bg, '#000000', 0.22));
  root.setProperty('--color-track', mix(bg, text, 0.11));
  root.setProperty('--color-line', mix(bg, text, 0.16));
  root.setProperty('--color-muted', mix(text, bg, 0.45));
  root.setProperty('--color-text', text);
  root.setProperty('--color-text-soft', mix(text, '#ffffff', 0.28));
  root.setProperty('--color-lime', accent);
  root.setProperty('--color-lime-dark', mix(accent, '#000000', 0.16));
  root.setProperty('--color-inverse', bg);
  root.setProperty('--neon-glow', rgba(accent, glowAlpha));
  root.setProperty('--neon-glow-strong', rgba(accent, Math.min(0.95, glowAlpha * 1.7)));
  root.setProperty('--neon-glow-soft', rgba(accent, glowAlpha * 0.5));
  root.setProperty('--neon-core', rgba(mix(accent, '#ffffff', 0.55), Math.min(1, glowAlpha * 1.5)));
  root.setProperty('--neon-glow-size', `${Math.round(14 + glowLevel * 26)}px`);
  root.setProperty('--font-family-sans', (FONTS[t.font] ?? FONTS.manrope).stack);

  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', bg);
}

const theme = reactive<ThemeConfig>(loadTheme());
export const customizerOpen = ref(false);
let initialized = false;

export function useTheme() {
  if (!initialized) {
    initialized = true;
    watch(
      theme,
      (t) => {
        applyTheme(t);
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(t));
        } catch {
          // almacenamiento no disponible
        }
      },
      { deep: true, immediate: true },
    );
  }

  function applyPreset(p: ThemePreset) {
    theme.accent = p.accent;
    theme.bg = p.bg;
    theme.text = p.text;
    theme.font = p.font;
    theme.glow = p.glow;
  }

  function resetTheme() {
    Object.assign(theme, DEFAULT_THEME);
  }

  return {
    theme,
    customizerOpen,
    presets: PRESETS,
    fonts: FONTS,
    applyPreset,
    resetTheme,
  };
}
