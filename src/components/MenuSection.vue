<template>
  <section id="menu" class="py-24 sm:py-36 px-6 sm:px-12 bg-[#EDEAE2] border-t border-[#161412]/10">
    <div class="max-w-[1320px] mx-auto">
      <!-- Header -->
      <div class="text-center max-w-2xl mx-auto mb-14 sm:mb-16">
        <p class="text-[11px] uppercase tracking-[0.24em] text-[#6B645C]">
          02 — {{ copy.menu.kicker }}
        </p>
        <h2
          data-tc-editable="menu_title"
          class="font-serif font-light text-4xl sm:text-5xl lg:text-[56px] leading-[1.08] text-[#161412] mt-3"
        >
          {{ copy.menu.title }}
        </h2>
        <p class="text-sm font-light text-[#6B645C] leading-relaxed mt-4">
          {{ copy.menu.subtitle }}
        </p>
      </div>

      <!-- Category Tabs -->
      <div class="border-b border-[#161412]/14 pb-4 mb-6">
        <div class="flex flex-wrap items-center justify-center gap-x-6 sm:gap-x-8 gap-y-3">
          <button
            v-for="sec in MENU_SECTIONS"
            :key="sec.id"
            type="button"
            @click="activeCat = sec.id"
            class="text-[11px] uppercase tracking-[0.2em] pb-4 -mb-[17px] border-b transition-colors cursor-pointer whitespace-nowrap"
            :class="
              activeCat === sec.id
                ? 'border-[#161412] text-[#161412]'
                : 'border-transparent text-[#6B645C] hover:text-[#161412]'
            "
          >
            {{ sec[lang] || sec.es }}
          </button>
        </div>
      </div>

      <!-- Dietary Filters -->
      <div class="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 mb-12 text-[11px] uppercase tracking-[0.16em]">
        <button
          v-for="f in filterOptions"
          :key="f.id"
          type="button"
          @click="activeFilter = f.id"
          class="cursor-pointer transition-colors"
          :class="
            activeFilter === f.id
              ? 'text-[#7C4A33] underline underline-offset-4'
              : 'text-[#6B645C] hover:text-[#161412]'
          "
        >
          {{ f.label }}
        </button>
      </div>

      <!-- Dishes List -->
      <div v-if="filteredDishes.length" class="grid md:grid-cols-2 gap-x-16">
        <article
          v-for="dish in filteredDishes"
          :key="dish.cat + dish.name.ca"
          class="py-5 sm:py-6 border-b border-[#161412]/12 flex flex-col justify-between gap-1.5"
        >
          <div class="flex items-baseline justify-between gap-6">
            <h3 class="font-serif text-[20px] sm:text-[22px] font-normal leading-snug text-[#161412]">
              {{ dish.name[lang] || dish.name.es }}
            </h3>
            <span class="text-[14px] sm:text-[15px] font-normal tracking-wide text-[#161412] tabular-nums whitespace-nowrap shrink-0">
              {{ dish.price }}
            </span>
          </div>

          <div v-if="dish.tags.length || dish.allergens.length" class="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-[11px]">
            <span v-if="dish.allergens.length" class="font-light text-[#6B645C]">
              {{ formatAllergens(dish.allergens) }}
            </span>
            <span v-else></span>
            <span v-if="dish.tags.length" class="uppercase tracking-[0.18em] text-[#7C4A33] shrink-0">
              {{ formatTags(dish.tags) }}
            </span>
          </div>
        </article>
      </div>

      <div v-else class="py-16 border-b border-[#161412]/12 flex flex-wrap items-center justify-center gap-6 text-center">
        <p class="font-serif italic text-2xl font-light text-[#6B645C]">
          {{ activeSectionLabel }} — {{ activeFilterLabel }}
        </p>
        <button
          type="button"
          @click="activeFilter = 'all'"
          class="text-[11px] uppercase tracking-[0.2em] text-[#161412] border-b border-[#161412]/40 hover:border-[#161412] pb-1 cursor-pointer"
        >
          {{ copy.menu.allFilters }}
        </button>
      </div>

      <!-- Legend & Takeaway -->
      <div class="mt-14 pt-8 border-t border-[#161412]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[12px] text-[#6B645C]">
        <div class="flex flex-wrap items-center gap-x-5 gap-y-1 text-[11px] uppercase tracking-[0.16em]">
          <span>GF · {{ copy.menu.tags.GF }}</span>
          <span>V · {{ copy.menu.tags.V }}</span>
          <span>✦ · {{ copy.menu.tags.CHEF }}</span>
        </div>

        <div class="flex flex-wrap items-center gap-4 font-light">
          <span>{{ copy.menu.takeawayNote }}</span>
          <a
            :href="RESTAURANT_INFO.phoneHref"
            class="border-b border-[#161412]/35 hover:border-[#161412] text-[#161412] pb-0.5 whitespace-nowrap transition-colors"
          >
            {{ RESTAURANT_INFO.phoneDisplay }} →
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue';
import { RESTAURANT_INFO } from '../data/translations';
import { MENU_SECTIONS, MENU_ITEMS, ALLERGEN_LABELS } from '../data/menu';

const props = defineProps({
  copy: { type: Object, required: true },
  lang: { type: String, default: 'es' },
});

const activeCat = ref('tapas');
const activeFilter = ref('all');

const filterOptions = computed(() => [
  { id: 'all', label: props.copy.menu.allFilters },
  { id: 'GF', label: props.copy.menu.filterGF },
  { id: 'V', label: props.copy.menu.filterV },
  { id: 'CHEF', label: props.copy.menu.filterChef },
]);

const activeSectionLabel = computed(() => {
  const sec = MENU_SECTIONS.find((s) => s.id === activeCat.value);
  return sec ? sec[props.lang] || sec.es : '';
});

const activeFilterLabel = computed(() => {
  const f = filterOptions.value.find((o) => o.id === activeFilter.value);
  return f ? f.label : '';
});

const filteredDishes = computed(() =>
  MENU_ITEMS.filter((item) => {
    if (item.cat !== activeCat.value) return false;
    if (activeFilter.value === 'all') return true;
    return item.tags.includes(activeFilter.value);
  })
);

const formatTags = (tags) =>
  tags.map((tag) => (tag === 'CHEF' ? '✦' : tag)).join(' · ');

const formatAllergens = (codes) =>
  codes
    .map((c) => (ALLERGEN_LABELS[c] ? ALLERGEN_LABELS[c][props.lang] || ALLERGEN_LABELS[c].es : c))
    .join(' · ');
</script>
