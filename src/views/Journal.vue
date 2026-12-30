<script setup lang="ts">
  import { computed } from 'vue';
  import { useAppStore } from '../stores/app';
  import { useI18n } from 'vue-i18n';
  import { BookOpen } from 'lucide-vue-next';
  import WelcomeBlock from '../components/common/WelcomeBlock.vue';
  import Card from '../components/ui/Card.vue';
  import Tag from '../components/ui/Tag.vue';
  import Input from '../components/ui/Input.vue';
  import SectionTitle from '../components/common/SectionTitle.vue';

  const { t } = useI18n();
  const s = useAppStore();

  const words = computed(() => (s.journal.trim() ? s.journal.trim().split(/\s+/).length : 0));
</script>

<template>
  <section class="mx-auto max-w-[1120px]">
    <WelcomeBlock
      :label="t('journal.title')"
      :title="t('journal.headline')"
      :highlight="t('journal.headlineAccent')"
      :description="t('journal.description')"
    />

    <Card class="journal p-[20px]">
      <div class="card-head flex items-center justify-between mb-[0]">
        <b class="font-mono text-[10px] tracking-wider text-muted flex items-center gap-[7px]">
          <BookOpen :size="17" />
          {{ t('journal.entryTitle') }}
        </b>
        <Tag variant="lime">{{ t('journal.words', { count: words }) }}</Tag>
      </div>
      <textarea
        v-model="s.journal"
        rows="14"
        class="w-full min-h-[240px] resize-vertical leading-[1.7] text-[12px] mt-[17px] bg-field border border-line rounded-lg text-text px-3 py-2 transition-colors"
        :placeholder="t('journal.placeholder')"
      />
      <div class="flex justify-between mt-[10px] font-mono text-[9px] text-muted">
        <small>{{ t('common.autoSaved') }}</small>
        <span>{{ t('journal.wordCount', { count: words }) }}</span>
      </div>
    </Card>

    <SectionTitle :label="t('journal.dailyClose')" :title="t('journal.fiveWins')" />

    <Card class="wins p-[20px]">
      <label v-for="(_, i) in s.wins" :key="i" class="flex items-center gap-[12px] block">
        <b class="font-mono text-[11px] text-lime">{{ String(i + 1).padStart(2, '0') }}</b>
        <Input
          v-model="s.wins[i]"
          :placeholder="t('journal.winPlaceholder', { n: i + 1 })"
          class="flex-1 text-[11px]"
        />
      </label>
    </Card>
  </section>
</template>
