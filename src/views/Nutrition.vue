<script setup lang="ts">
  import { computed, ref } from 'vue';
  import { useAppStore } from '../stores/app';
  import { useI18n } from 'vue-i18n';
  import { Plus, Utensils } from 'lucide-vue-next';
  import WelcomeBlock from '../components/common/WelcomeBlock.vue';
  import Card from '../components/ui/Card.vue';
  import SectionTitle from '../components/common/SectionTitle.vue';
  import MealRow from '../components/common/MealRow.vue';
  import Button from '../components/ui/Button.vue';
  import Input from '../components/ui/Input.vue';

  const { t } = useI18n();
  const s = useAppStore();

  const pct = computed(() => Math.min(100, (s.calories / s.calorieTarget) * 100));

  const formName = ref('');
  const formKcal = ref(0);
  const formProtein = ref(0);
  const formCarbs = ref(0);
  const formFat = ref(0);

  function addManualMeal() {
    if (!formName.value.trim() || formKcal.value <= 0) return;
    s.addMeal({
      name: formName.value,
      description: 'Registro manual',
      calories: formKcal.value,
      protein: formProtein.value,
      carbs: formCarbs.value,
      fat: formFat.value,
    });
    formName.value = '';
    formKcal.value = 0;
    formProtein.value = 0;
    formCarbs.value = 0;
    formFat.value = 0;
  }
</script>

<template>
  <section class="mx-auto max-w-[1120px]">
    <WelcomeBlock
      :label="t('nutrition.title')"
      :title="t('nutrition.headline')"
      :highlight="t('nutrition.headlineAccent')"
      :description="t('nutrition.description')"
    />

    <div class="grid grid-cols-2 gap-[13px] md:grid-cols-1">
      <Card class="p-[20px]">
        <small class="font-mono text-[10px] tracking-wider text-muted block">
          {{ t('nutrition.caloriesTitle') }}
        </small>
        <div class="font-mono text-[35px] mb-[17px]">
          {{ s.calories }}
          <small class="text-[11px] text-muted">{{ t('nutrition.caloriesUnit') }}</small>
        </div>
        <div class="h-[6px] rounded-[9px] bg-[#343c36] overflow-hidden">
          <div class="h-full bg-lime rounded-[9px]" :style="{ width: `${pct}%` }" />
        </div>
        <label
          class="field-row flex items-center justify-between gap-[10px] text-[11px] text-muted mt-[17px]"
        >
          {{ t('nutrition.dailyTarget') }}
          <Input
            v-model.number="s.calorieTarget"
            type="number"
            min="1000"
            max="5000"
            step="50"
            class="w-[105px]"
          />
        </label>
      </Card>

      <Card class="p-[20px]">
        <small class="font-mono text-[10px] tracking-wider text-muted block">
          {{ t('nutrition.macrosTitle') }}
        </small>
        <div class="grid grid-cols-3 gap-[8px] mt-[22px] mb-[10px]">
          <div class="grid gap-[6px]">
            <b class="font-mono text-[20px]">{{ s.protein }}g</b>
            <small class="font-mono text-[9px] text-muted">{{ t('nutrition.protein') }}</small>
          </div>
          <div class="grid gap-[6px]">
            <b class="font-mono text-[20px]">{{ s.carbs }}g</b>
            <small class="font-mono text-[9px] text-muted">{{ t('nutrition.carbs') }}</small>
          </div>
          <div class="grid gap-[6px]">
            <b class="font-mono text-[20px]">{{ s.fat }}g</b>
            <small class="font-mono text-[9px] text-muted">{{ t('nutrition.fat') }}</small>
          </div>
        </div>
        <p class="text-[11px] text-muted line-height-[1.7] m-0">
          {{ t('nutrition.macrosNote') }}
        </p>
      </Card>
    </div>

    <SectionTitle :label="t('nutrition.mealIdeasTitle')" :title="t('nutrition.addMealIdeas')" />

    <div class="grid grid-cols-4 gap-[10px] md:grid-cols-2 lg:grid-cols-4">
      <button
        v-for="m in s.mealIdeas"
        :key="m.name"
        class="card flex flex-col gap-[9px] min-h-[160px] cursor-pointer border border-line rounded-xl p-[15px] text-text hover:border-lime-dark transition-colors"
        @click="s.addMeal(m)"
      >
        <small class="text-lime font-mono text-[9px]"
          >{{ m.calories }} {{ t('nutrition.caloriesUnit') }}</small
        >
        <b class="text-[12px]">{{ m.name }}</b>
        <span class="text-[10px] text-muted line-height-[1.5]">{{ m.description }}</span>
        <small class="font-mono text-[9px] text-[#b4beb4] mt-auto">{{
          t('nutrition.macrosShort', { protein: m.protein, carbs: m.carbs, fat: m.fat })
        }}</small>
        <i class="flex items-center gap-[4px] text-[10px] text-lime mt-auto">
          <Plus :size="14" /> {{ t('common.add') }}
        </i>
      </button>
    </div>

    <SectionTitle :label="t('nutrition.manualTitle')" :title="t('nutrition.manualHeadline')" />

    <form class="card custom-form p-[20px]" @submit.prevent="addManualMeal">
      <Input
        v-model="formName"
        type="text"
        placeholder="{{ t('nutrition.mealName') }}"
        required
        class="w-full"
      />
      <div class="input-grid grid grid-cols-4 gap-[10px] mt-[5px]">
        <label class="font-mono text-[10px] text-muted block">
          {{ t('nutrition.kcalLabel') }}
          <Input
            v-model.number="formKcal"
            type="number"
            min="1"
            required
            class="w-full block mt-[5px]"
          />
        </label>
        <label class="font-mono text-[10px] text-muted block">
          {{ t('nutrition.proteinLabel') }}
          <Input v-model.number="formProtein" type="number" min="0" class="w-full block mt-[5px]" />
        </label>
        <label class="font-mono text-[10px] text-muted block">
          {{ t('nutrition.carbsLabel') }}
          <Input v-model.number="formCarbs" type="number" min="0" class="w-full block mt-[5px]" />
        </label>
        <label class="font-mono text-[10px] text-muted block">
          {{ t('nutrition.fatLabel') }}
          <Input v-model.number="formFat" type="number" min="0" class="w-full block mt-[5px]" />
        </label>
      </div>
      <Button variant="primary" class="justify-self-start" @click="addManualMeal">
        <Plus :size="15" /> {{ t('nutrition.addMealButton') }}
      </Button>
    </form>

    <SectionTitle :label="t('nutrition.todayTitle')" :title="t('nutrition.todayHeadline')" />

    <div
      v-if="!s.meals.length"
      class="empty border border-dashed border-line rounded-[10px] p-[28px] grid justify-center gap-[9px] text-muted text-[12px]"
    >
      <Utensils :size="24" />
      {{ t('nutrition.empty') }}
    </div>

    <MealRow v-for="m in s.meals" :key="m.id" :meal="m" @remove="s.removeMeal" />

    <p class="disclaimer text-[10px] text-muted line-height-[1.7] mt-[20px]">
      {{ t('nutrition.disclaimer') }}
    </p>
  </section>
</template>
