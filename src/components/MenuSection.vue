<template>
  <section id="menu" class="py-20 sm:py-28 bg-[#F8F4EE]">
    <div class="max-w-7xl mx-auto px-5 sm:px-8">
      <!-- Header -->
      <div class="max-w-2xl mb-10 space-y-3">
        <p class="text-xs font-bold uppercase tracking-[0.22em] text-[#B85D3B]">
          {{ copy.menu.kicker }}
        </p>
        <h2
          data-tc-editable="menu_title"
          class="font-display text-3xl sm:text-5xl font-bold text-[#171412] leading-tight"
        >
          {{ copy.menu.title }}
        </h2>
        <p class="text-base text-[#564B43]">{{ copy.menu.subtitle }}</p>
      </div>

      <!-- Category Tabs & Dietary Filter Bar -->
      <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-8 border-b border-[#E2D5C5]">
        <div class="flex flex-wrap gap-2">
          <button
            v-for="cat in categories"
            :key="cat.id"
            type="button"
            @click="activeCategory = cat.id"
            class="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer border"
            :class="activeCategory === cat.id
              ? 'bg-[#171412] text-[#F8F4EE] border-[#171412] shadow-sm'
              : 'bg-white text-[#564B43] border-[#E2D5C5] hover:border-[#B85D3B] hover:text-[#171412]'"
          >
            <i class="fas text-xs" :class="cat.icon"></i>
            <span>{{ copy.menu.categories[cat.id] }}</span>
          </button>
        </div>

        <div class="flex flex-wrap items-center gap-2">
          <button
            v-for="f in filterButtons"
            :key="f.id"
            type="button"
            @click="activeFilter = f.id"
            class="px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer border"
            :class="activeFilter === f.id
              ? 'bg-[#B85D3B] text-white border-[#B85D3B]'
              : 'bg-[#EFE7DC] text-[#564B43] border-transparent hover:border-[#D9CBB9]'"
          >
            {{ f.label }}
          </button>
        </div>
      </div>

      <!-- Dishes Editorial Two-Column Grid -->
      <div class="grid md:grid-cols-2 gap-6 pt-8">
        <div
          v-for="dish in filteredItems"
          :key="dish.name"
          class="group p-6 rounded-2xl bg-white border border-[#E2D5C5] hover:border-[#B85D3B]/50 hover:shadow-md transition-all flex flex-col justify-between gap-3"
        >
          <div class="space-y-2">
            <div class="flex items-start justify-between gap-3">
              <h3 class="font-display text-lg sm:text-xl font-bold text-[#171412] group-hover:text-[#B85D3B] transition-colors">
                {{ dish.name }}
              </h3>
              <div class="flex items-center gap-1.5 shrink-0 flex-wrap justify-end">
                <span
                  v-for="tag in dish.tags"
                  :key="tag"
                  class="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border"
                  :class="tagClass(tag)"
                >
                  {{ copy.menu.tags[tag] || tag }}
                </span>
              </div>
            </div>
            <p class="text-sm text-[#564B43] leading-relaxed">{{ dish.desc }}</p>
          </div>
        </div>
      </div>

      <!-- Takeaway Call Banner (No Cart) -->
      <div class="mt-10 rounded-3xl bg-[#171412] text-[#F8F4EE] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div class="flex items-start sm:items-center gap-4">
          <div class="w-12 h-12 rounded-2xl bg-[#B85D3B]/20 text-[#D9AE68] flex items-center justify-center shrink-0">
            <i class="fas fa-bag-shopping text-lg"></i>
          </div>
          <p class="text-sm sm:text-base text-[#EAE2D6] leading-relaxed">
            {{ copy.menu.takeawayNote }}
          </p>
        </div>
        <a
          :href="info.phoneHref"
          class="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#B85D3B] hover:bg-[#9A482A] text-white text-xs font-bold uppercase tracking-wider shrink-0 transition"
        >
          <i class="fas fa-phone"></i>
          <span>{{ copy.menu.takeawayBtn }} · {{ info.phoneDisplay }}</span>
        </a>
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

const info = RESTAURANT_INFO;
const categories = MENU_CATEGORIES;
const activeCategory = ref('starters');
const activeFilter = ref('ALL');

const filterButtons = computed(() => [
  { id: 'ALL', label: props.copy.menu.allFilters },
  { id: 'GF', label: props.copy.menu.filterGF },
  { id: 'V', label: props.copy.menu.filterV },
  { id: 'CHEF', label: props.copy.menu.filterChef },
]);

const filteredItems = computed(() => {
  return props.copy.menu.items.filter((item) => {
    if (item.cat !== activeCategory.value) return false;
    if (activeFilter.value === 'ALL') return true;
    return item.tags.includes(activeFilter.value);
  });
});

const tagClass = (tag) => {
  if (tag === 'GF') return 'bg-amber-50 text-amber-800 border-amber-200';
  if (tag === 'V' || tag === 'VG') return 'bg-emerald-50 text-emerald-800 border-emerald-200';
  if (tag === 'CHEF') return 'bg-[#B85D3B]/10 text-[#9A482A] border-[#B85D3B]/25';
  return 'bg-stone-100 text-stone-700 border-stone-200';
};
</script>
