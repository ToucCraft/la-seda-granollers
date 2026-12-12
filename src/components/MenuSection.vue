<template>
  <section id="menu" class="py-24 sm:py-32 lg:py-40 bg-bone/60 border-y border-line">
    <div class="container-x">
      <SectionHeader
        index="02"
        :kicker="copy.menu.kicker"
        :title="copy.menu.title"
        :subtitle="copy.menu.subtitle"
        editable="menu_title"
      />

      <!-- Categories -->
      <nav class="mt-14 sm:mt-16 flex flex-wrap justify-center gap-x-6 sm:gap-x-9 gap-y-3">
        <button
          v-for="cat in categories"
          :key="cat.id"
          type="button"
          @click="activeCategory = cat.id"
          class="text-[15px] sm:text-[16px] transition-colors cursor-pointer py-1"
          :class="activeCategory === cat.id ? 'text-ink' : 'text-muted/70 hover:text-ink'"
        >
          <span class="link-line" :class="{ 'is-active': activeCategory === cat.id }">
            {{ copy.menu.categories[cat.id] }}
          </span>
        </button>
      </nav>

      <!-- Filters -->
      <div class="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2.5">
        <button
          v-for="f in filterButtons"
          :key="f.id"
          type="button"
          @click="activeFilter = f.id"
          class="label flex items-center gap-2 cursor-pointer transition-colors"
          :class="activeFilter === f.id ? 'text-ink' : 'text-muted/70 hover:text-ink'"
        >
          <span
            class="w-1.5 h-1.5 rounded-full border border-current"
            :class="activeFilter === f.id ? 'bg-current' : ''"
          ></span>
          {{ f.label }}
        </button>
      </div>

      <!-- Dishes -->
      <ul class="mt-12 sm:mt-14 max-w-4xl mx-auto border-t border-line">
        <li
          v-for="dish in filteredItems"
          :key="dish.name"
          class="py-7 sm:py-8 border-b border-line text-center"
        >
          <h3 class="font-display text-[24px] sm:text-[28px] leading-snug text-balance">
            {{ dish.name }}
            <span v-if="dish.tags.length" class="align-middle ml-2 label text-muted/80 whitespace-nowrap">
              {{ shortTags(dish.tags) }}
            </span>
          </h3>
          <p class="mt-2 text-[14px] leading-relaxed text-muted max-w-xl mx-auto text-balance">{{ dish.desc }}</p>
        </li>
        <li v-if="!filteredItems.length" class="py-10 text-center text-muted text-[14px]">—</li>
      </ul>

      <div class="mt-14 text-center space-y-4">
        <p class="text-[14px] text-muted max-w-md mx-auto leading-relaxed text-balance">{{ copy.menu.takeawayNote }}</p>
        <a :href="info.phoneHref" class="label link-line text-ink">
          {{ copy.menu.takeawayBtn }} — {{ info.phoneDisplay }}
        </a>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue';
import { MENU_CATEGORIES, RESTAURANT_INFO } from '../data/translations';
import SectionHeader from './SectionHeader.vue';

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

const filteredItems = computed(() =>
  props.copy.menu.items.filter((item) => {
    if (item.cat !== activeCategory.value) return false;
    if (activeFilter.value === 'ALL') return true;
    return item.tags.includes(activeFilter.value);
  })
);

const SHORT = { GF: 'GF', V: 'V', VG: 'VG', CHEF: '★' };
const shortTags = (tags) => tags.map((t) => SHORT[t] || t).join(' · ');
</script>
