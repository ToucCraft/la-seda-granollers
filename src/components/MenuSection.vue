<template>
  <section id="menu" class="py-28 sm:py-40 bg-bone/60 border-y border-line">
    <div class="container-x">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 mb-16 sm:mb-20">
        <p v-reveal class="lg:col-span-3 label text-muted">02 — {{ copy.menu.kicker }}</p>
        <div class="lg:col-span-9">
          <h2
            data-tc-editable="menu_title"
            v-reveal
            class="font-display text-[40px] sm:text-[60px] lg:text-[72px] leading-[1.02]"
          >
            {{ copy.menu.title }}
          </h2>
          <p v-reveal class="mt-6 text-[15px] text-muted max-w-lg leading-relaxed">{{ copy.menu.subtitle }}</p>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
        <!-- Category list -->
        <aside class="lg:col-span-3 min-w-0">
          <div class="lg:sticky lg:top-28 space-y-10">
            <nav class="flex lg:flex-col gap-x-6 gap-y-3 overflow-x-auto pb-2 lg:pb-0 -mx-6 px-6 lg:mx-0 lg:px-0">
              <button
                v-for="cat in categories"
                :key="cat.id"
                type="button"
                @click="activeCategory = cat.id"
                class="text-left whitespace-nowrap text-[15px] transition-colors cursor-pointer"
                :class="activeCategory === cat.id ? 'text-ink' : 'text-muted/70 hover:text-ink'"
              >
                <span class="link-line" :class="{ 'is-active': activeCategory === cat.id }">
                  {{ copy.menu.categories[cat.id] }}
                </span>
              </button>
            </nav>

            <div class="flex flex-wrap lg:flex-col gap-x-5 gap-y-2.5">
              <button
                v-for="f in filterButtons"
                :key="f.id"
                type="button"
                @click="activeFilter = f.id"
                class="label text-left flex items-center gap-2.5 cursor-pointer transition-colors"
                :class="activeFilter === f.id ? 'text-ink' : 'text-muted/70 hover:text-ink'"
              >
                <span
                  class="w-2 h-2 rounded-full border border-current"
                  :class="activeFilter === f.id ? 'bg-current' : ''"
                ></span>
                {{ f.label }}
              </button>
            </div>
          </div>
        </aside>

        <!-- Dishes -->
        <div class="lg:col-span-9 min-w-0">
          <ul class="border-t border-line">
            <li
              v-for="dish in filteredItems"
              :key="dish.name"
              class="py-7 border-b border-line grid sm:grid-cols-12 gap-x-8 gap-y-2"
            >
              <h3 class="sm:col-span-5 font-display text-[24px] sm:text-[26px] leading-snug">
                {{ dish.name }}
              </h3>
              <p class="sm:col-span-5 text-[14px] leading-relaxed text-muted">{{ dish.desc }}</p>
              <p class="sm:col-span-2 sm:text-right label text-muted/80 pt-1">
                {{ shortTags(dish.tags) }}
              </p>
            </li>
            <li v-if="!filteredItems.length" class="py-10 text-muted text-[14px]">—</li>
          </ul>

          <div class="mt-14 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <p class="text-[14px] text-muted max-w-md leading-relaxed">{{ copy.menu.takeawayNote }}</p>
            <a :href="info.phoneHref" class="label link-line text-ink shrink-0">
              {{ copy.menu.takeawayBtn }} — {{ info.phoneDisplay }}
            </a>
          </div>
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
