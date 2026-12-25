<script setup lang="ts">
  import { computed, ref } from 'vue';
  import { routines } from '../data';
  import { useI18n } from 'vue-i18n';
  import { Info } from 'lucide-vue-next';
  import WelcomeBlock from '../components/common/WelcomeBlock.vue';
  import Tag from '../components/ui/Tag.vue';
  import SectionTitle from '../components/common/SectionTitle.vue';
  import ExerciseItem from '../components/common/ExerciseItem.vue';
  import Button from '../components/ui/Button.vue';

  const { t } = useI18n();

  const selected = ref('upperA');
  const done = ref<string[]>([]);
  const loads = ref<Record<string, string>>({});

  const current = computed(() => routines.find((r) => r.id === selected.value)!);

  function isExerciseDone(key: string): boolean {
    return done.value.includes(key);
  }

  function toggleExercise(key: string) {
    if (done.value.includes(key)) {
      done.value = done.value.filter((x) => x !== key);
    } else {
      done.value.push(key);
    }
  }

  function save() {
    localStorage.setItem(
      'pc-last-training',
      JSON.stringify({
        date: new Date().toISOString(),
        routine: selected.value,
        done: done.value,
        loads: loads.value,
      }),
    );
    alert(t('training.sessionSaved'));
  }
</script>

<template>
  <section class="mx-auto max-w-[1120px]">
    <WelcomeBlock
      :label="t('training.title')"
      :title="t('training.headline')"
      :highlight="t('training.headlineAccent')"
      :description="t('training.description')"
    />

    <div
      class="notice flex gap-[10px] items-start p-[14px_16px] rounded-[9px] bg-[#242a22] border border-[#4a563c] text-[#c5cfbf] text-[11px] line-height-[1.65] mt-[0]"
    >
      <Info :size="18" class="text-lime shrink-0" />
      <span>{{ t('training.notice') }}</span>
    </div>

    <div class="tabs flex gap-[8px] flex-wrap mb-[22px] mt-[22px]">
      <button
        v-for="r in routines"
        :key="r.id"
        :class="
          [
            'bg-[#1b201d] text-muted border border-line rounded-lg text-xs px-4 py-2.5',
            selected === r.id ? 'bg-lime/16 text-lime border-lime-dark' : '',
          ].join(' ')
        "
        @click="selected = r.id"
      >
        {{ r.name }}
      </button>
    </div>

    <SectionTitle :label="current.focus" :title="current.name">
      <template #right>
        <Tag variant="lime">{{ t('training.exercises', { count: current.items.length }) }}</Tag>
      </template>
    </SectionTitle>

    <div class="exercise-list grid gap-[10px]">
      <ExerciseItem
        v-for="(e, i) in current.items"
        :key="e.name"
        :index="i"
        :exercise="e"
        :done="isExerciseDone(selected + e.name)"
        :load="loads[selected + e.name] ?? ''"
        @toggle="toggleExercise(selected + e.name)"
        @load-change="(value) => (loads[selected + e.name] = value)"
      />
    </div>

    <div class="save-row flex items-center justify-between text-[#929b94] text-[11px] mt-[16px]">
      <span>{{ done.length }} {{ t('training.marked', { count: done.length }) }}</span>
      <Button variant="primary" @click="save">{{ t('training.saveSession') }}</Button>
    </div>

    <div
      class="notice flex gap-[10px] items-start p-[14px_16px] rounded-[9px] bg-[#242a22] border border-[#4a563c] text-[#c5cfbf] text-[11px] line-height-[1.65] mt-[16px]"
    >
      <span>{{ t('training.cardioNotice') }}</span>
    </div>
  </section>
</template>
