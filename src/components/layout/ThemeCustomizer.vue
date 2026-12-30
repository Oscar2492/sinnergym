<script setup lang="ts">
  import { computed, onMounted, onUnmounted } from 'vue';
  import { X, Palette, RotateCcw, Check } from 'lucide-vue-next';
  import { useI18n } from 'vue-i18n';
  import { useTheme, type ThemePreset, type ThemeFont } from '../../composables/useTheme';

  const { t } = useI18n();
  const { theme, customizerOpen, presets, fonts, applyPreset, resetTheme } = useTheme();
  const fontKeys = Object.keys(fonts) as ThemeFont[];

  function isActive(p: ThemePreset) {
    return (
      p.accent.toLowerCase() === theme.accent.toLowerCase() &&
      p.bg.toLowerCase() === theme.bg.toLowerCase() &&
      p.text.toLowerCase() === theme.text.toLowerCase() &&
      p.font === theme.font
    );
  }

  const isCustom = computed(() => !presets.some((p) => isActive(p)));

  function onKeydown(e: KeyboardEvent) {
    if (e.key === 'Escape') customizerOpen.value = false;
  }

  onMounted(() => window.addEventListener('keydown', onKeydown));
  onUnmounted(() => window.removeEventListener('keydown', onKeydown));

  const accentSwatches = ['#c8ff00', '#00e5ff', '#ff3df2', '#00ff88', '#ffb300', '#ff5c5c'];
</script>

<template>
  <Teleport to="body">
    <Transition name="drawer">
      <div
        v-if="customizerOpen"
        class="drawer-backdrop"
        @click.self="customizerOpen = false"
      >
        <aside
          class="drawer-panel"
          role="dialog"
          aria-modal="true"
          :aria-label="t('customizer.title')"
        >
          <header class="drawer-header">
            <div class="flex items-center gap-3 min-w-0">
              <span class="drawer-title-icon" aria-hidden="true">
                <Palette :size="17" />
              </span>
              <div class="min-w-0">
                <h2 class="text-[15px] font-bold tracking-tight text-text-soft m-0 leading-tight">
                  {{ t('customizer.title') }}
                </h2>
                <p class="text-[10px] text-muted m-0 mt-[3px] truncate">
                  {{ t('customizer.subtitle') }}
                </p>
              </div>
            </div>
            <button
              class="icon-btn shrink-0"
              :aria-label="t('customizer.close')"
              @click="customizerOpen = false"
            >
              <X :size="17" />
            </button>
          </header>

          <p class="drawer-desc">
            {{ t('customizer.description') }}
          </p>

          <!-- Live preview: stays visible with breathing room while scrolling -->
          <div class="preview-sticky">
            <div class="preview-card" aria-live="polite">
              <div class="flex items-center justify-between mb-2.5">
                <span class="font-mono text-[9px] tracking-[0.16em] text-muted">
                  {{ t('customizer.previewTitle') }}
                </span>
                <span class="tag-base tag-accent">{{ t('customizer.previewTag') }}</span>
              </div>
              <h4 class="text-[17px] font-bold leading-tight m-0 text-text-soft">
                {{ t('customizer.previewHeadline') }}
                <em class="accent-text not-italic">{{ t('customizer.previewAccent') }}</em>
              </h4>
              <p class="text-[11px] text-muted m-0 mt-1.5 leading-[1.5]">
                {{ t('customizer.previewText') }}
              </p>
              <div class="h-1.5 rounded-full bg-track mt-3">
                <div class="h-full neon-progress" :style="{ width: '62%' }" />
              </div>
              <div class="flex items-center gap-2 mt-3.5">
                <button
                  type="button"
                  tabindex="-1"
                  class="glow-primary bg-lime text-inverse font-bold text-[11px] px-3.5 py-1.5 rounded-lg"
                >
                  {{ t('customizer.previewPrimary') }}
                </button>
                <button
                  type="button"
                  tabindex="-1"
                  class="glow-hover bg-panel border border-line text-lime text-[11px] px-3.5 py-1.5 rounded-lg"
                >
                  {{ t('customizer.previewSecondary') }}
                </button>
                <span class="ml-auto font-mono text-[10px] text-muted">104.0 kg</span>
              </div>
            </div>
          </div>

          <!-- Presets -->
          <section class="drawer-section">
            <div class="section-head">
              <h3 class="field-label m-0">{{ t('customizer.presetsTitle') }}</h3>
              <span v-if="isCustom" class="custom-badge">{{ t('customizer.custom') }}</span>
              <span class="section-rule" aria-hidden="true"></span>
            </div>
            <div class="grid grid-cols-2 gap-2.5">
              <button
                v-for="p in presets"
                :key="p.id"
                type="button"
                class="preset-btn"
                :class="[
                  p.id === 'solar' ? 'col-span-2' : '',
                  { 'preset-btn--active': isActive(p) },
                ]"
                :aria-pressed="isActive(p)"
                @click="applyPreset(p)"
              >
                <span class="flex items-center gap-2.5 min-w-0">
                  <span class="preset-swatch" aria-hidden="true">
                    <span
                      class="w-3.5 h-3.5 rounded-full border border-white/20"
                      :style="{ backgroundColor: p.bg }"
                    />
                    <span
                      class="w-3.5 h-3.5 rounded-full border border-white/20"
                      :style="{ backgroundColor: p.accent }"
                    />
                  </span>
                  <span class="truncate">{{ t(`customizer.presets.${p.id}`) }}</span>
                </span>
                <Check v-if="isActive(p)" :size="14" class="text-lime shrink-0" />
              </button>
            </div>
          </section>

          <!-- Colors -->
          <section class="drawer-section">
            <div class="section-head">
              <h3 class="field-label m-0">{{ t('customizer.colorsTitle') }}</h3>
              <span class="section-rule" aria-hidden="true"></span>
            </div>
            <div class="grid gap-2.5">
              <div class="grid gap-2.5">
                <label class="color-row">
                  <span class="grid gap-[2px]">
                    <span class="text-[12px] font-medium text-text">{{
                      t('customizer.accent')
                    }}</span>
                    <code class="font-mono text-[10px] text-muted">{{
                      theme.accent.toUpperCase()
                    }}</code>
                  </span>
                  <input
                    v-model="theme.accent"
                    type="color"
                    class="color-input"
                    :aria-label="t('customizer.accent')"
                  />
                </label>
                <div class="flex items-center gap-2 px-1" role="group" :aria-label="t('customizer.accent')">
                  <button
                    v-for="sw in accentSwatches"
                    :key="sw"
                    type="button"
                    class="swatch-btn"
                    :class="theme.accent.toLowerCase() === sw ? 'swatch-btn--active' : ''"
                    :style="{ backgroundColor: sw }"
                    :aria-label="`${t('customizer.accent')} ${sw}`"
                    @click="theme.accent = sw"
                  />
                </div>
              </div>

              <label class="color-row">
                <span class="grid gap-[2px]">
                  <span class="text-[12px] font-medium text-text">{{
                    t('customizer.background')
                  }}</span>
                  <code class="font-mono text-[10px] text-muted">{{
                    theme.bg.toUpperCase()
                  }}</code>
                </span>
                <input
                  v-model="theme.bg"
                  type="color"
                  class="color-input"
                  :aria-label="t('customizer.background')"
                />
              </label>

              <label class="color-row">
                <span class="grid gap-[2px]">
                  <span class="text-[12px] font-medium text-text">{{
                    t('customizer.text')
                  }}</span>
                  <code class="font-mono text-[10px] text-muted">{{
                    theme.text.toUpperCase()
                  }}</code>
                </span>
                <input
                  v-model="theme.text"
                  type="color"
                  class="color-input"
                  :aria-label="t('customizer.text')"
                />
              </label>
            </div>
          </section>

          <!-- Typography: each option previews its own typeface -->
          <section class="drawer-section">
            <div class="section-head">
              <h3 class="field-label m-0">{{ t('customizer.typographyTitle') }}</h3>
              <span class="section-rule" aria-hidden="true"></span>
            </div>
            <div class="grid grid-cols-2 gap-2.5" role="group" :aria-label="t('customizer.font')">
              <button
                v-for="key in fontKeys"
                :key="key"
                type="button"
                class="font-preview-btn"
                :class="{ 'font-preview-btn--active': theme.font === key }"
                :aria-pressed="theme.font === key"
                :style="{ fontFamily: fonts[key].stack }"
                @click="theme.font = key"
              >
                <span class="flex items-center justify-between gap-1 w-full">
                  <span class="text-[15px] font-semibold leading-none">Aa</span>
                  <Check v-if="theme.font === key" :size="14" class="text-lime shrink-0" />
                </span>
                <span class="text-[11px] font-semibold leading-tight">{{ fonts[key].label }}</span>
                <span class="text-[9px] opacity-55 leading-tight">{{ t('customizer.fontSample') }}</span>
              </button>
            </div>
          </section>

          <!-- Glow -->
          <section class="drawer-section">
            <div class="section-head">
              <h3 class="field-label m-0">{{ t('customizer.effectsTitle') }}</h3>
              <span class="section-rule" aria-hidden="true"></span>
            </div>
            <div class="glow-box">
              <label class="block">
                <span class="flex items-center justify-between text-[11px] text-muted mb-2">
                  <span>{{ t('customizer.glow') }}</span>
                  <span class="font-mono text-[10px] text-lime">{{ theme.glow }}%</span>
                </span>
                <input
                  v-model.number="theme.glow"
                  type="range"
                  min="0"
                  max="100"
                  step="5"
                  class="glow-range"
                  :style="{ '--fill': `${theme.glow}%` }"
                  :aria-label="t('customizer.glow')"
                />
                <span class="flex justify-between text-[9px] text-muted mt-1.5">
                  <span>{{ t('customizer.glowLow') }}</span>
                  <span>{{ t('customizer.glowHigh') }}</span>
                </span>
              </label>
            </div>
          </section>

          <div class="drawer-footer">
            <button class="btn-reset" @click="resetTheme">
              <RotateCcw :size="14" />
              {{ t('customizer.reset') }}
            </button>
          </div>
        </aside>
      </div>
    </Transition>
  </Teleport>
</template>
