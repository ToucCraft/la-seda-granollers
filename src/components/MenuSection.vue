<template>
  <section id="menu" class="py-24 sm:py-36 px-6 sm:px-12 bg-[#EDEAE2] border-t border-[#161412]/10">
    <div class="max-w-[1320px] mx-auto">
      <div class="grid lg:grid-cols-12 gap-6 items-end mb-14">
        <div class="lg:col-span-7">
          <p class="text-[11px] uppercase tracking-[0.24em] text-[#6B645C]">
            02 — {{ copy.menu.kicker }}
          </p>
          <h2
            data-tc-editable="menu_title"
            class="font-serif font-light text-4xl sm:text-5xl leading-[1.06] text-[#161412] mt-3"
          >
            {{ copy.menu.title }}
          </h2>
        </div>

        <div class="lg:col-span-5">
          <p class="text-sm font-light text-[#6B645C] leading-relaxed lg:text-right">
            {{ copy.menu.subtitle }}
          </p>
        </div>
      </div>

      <div class="flex flex-wrap items-center justify-between gap-6 border-b border-[#161412]/14 pb-4 mb-10">
        <div class="flex flex-wrap items-center gap-x-8 gap-y-3">
          <button
            v-for="cat in MENU_CATEGORIES"
            :key="cat.id"
            type="button"
            @click="activeCat = cat.id"
            class="text-[11px] uppercase tracking-[0.2em] pb-4 -mb-[17px] border-b transition-colors cursor-pointer"
            :class="
              activeCat === cat.id
                ? 'border-[#161412] text-[#161412]'
                : 'border-transparent text-[#6B645C] hover:text-[#161412]'
            "
          >
            {{ copy.menu.categories[cat.id] }}
          </button>
        </div>

        <div class="flex flex-wrap items-center gap-5 text-[11px] uppercase tracking-[0.16em]">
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
      </div>

      <div v-if="filteredDishes.length" class="grid md:grid-cols-2 gap-x-16">
        <article
          v-for="dish in filteredDishes"
          :key="dish.name"
          class="py-6 border-b border-[#161412]/12"
        >
          <div class="flex items-start justify-between gap-6">
            <h3 class="font-serif text-[21px] sm:text-[23px] font-normal leading-snug text-[#161412]">
              {{ dish.name }}
            </h3>
            <span
              v-if="dish.tags && dish.tags.length"
              class="text-[10px] uppercase tracking-[0.2em] text-[#7C4A33] shrink-0 pt-1.5"
            >
              {{ formatTags(dish.tags) }}
            </span>
          </div>
          <p class="text-[13.5px] font-light text-[#6B645C] leading-relaxed mt-1.5">
            {{ dish.desc }}
          </p>
        </article>
      </div>

      <div v-else class="py-16 border-b border-[#161412]/12 flex flex-wrap items-center justify-between gap-4">
        <p class="font-serif italic text-2xl font-light text-[#6B645C]">
          {{ copy.menu.categories[activeCat] }} — {{ activeFilter }}
        </p>
        <button
          type="button"
          @click="activeFilter = 'all'"
          class="text-[11px] uppercase tracking-[0.2em] text-[#161412] border-b border-[#161412]/40 hover:border-[#161412] pb-1 cursor-pointer"
        >
          {{ copy.menu.allFilters }}
        </button>
      </div>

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
import { MENU_CATEGORIES, RESTAURANT_INFO } from '../data/translations';

const props = defineProps({
  copy: { type: Object, required: true },
});

const activeCat = ref('starters');
const activeFilter = ref('all');

const filterOptions = computed(() => [
  { id: 'all', label: props.copy.menu.allFilters },
  { id: 'GF', label: props.copy.menu.filterGF },
  { id: 'V', label: props.copy.menu.filterV },
  { id: 'CHEF', label: props.copy.menu.filterChef },
]);

const filteredDishes = computed(() => {
  const items = props.copy.menu.items || [];
  return items.filter((item) => {
    if (item.cat !== activeCat.value) return false;
    if (activeFilter.value === 'all') return true;
    return (item.tags || []).includes(activeFilter.value);
  });
});

const formatTags = (tags) =>
  tags
    .map((tag) => (tag === 'CHEF' ? '✦' : tag))
    .join(' · ');
</script>
