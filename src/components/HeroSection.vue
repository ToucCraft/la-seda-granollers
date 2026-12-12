<template>
  <section id="top" class="relative overflow-hidden bg-[#F8F4EE] pt-8 pb-16 sm:pt-12 sm:pb-24">
    <div class="max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
      <!-- Left Editorial Copy -->
      <div class="lg:col-span-6 space-y-7">
        <div class="flex flex-wrap items-center gap-2.5">
          <span
            data-tc-editable="hero_eyebrow"
            class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-[0.16em] bg-[#EFE7DC] text-[#7D381F] border border-[#E2D5C5]"
          >
            <i class="fas fa-location-dot text-[#B85D3B]"></i>
            {{ copy.hero.eyebrow }}
          </span>
          <span
            class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[11px] font-semibold border"
            :class="isOpenNow
              ? 'bg-[#1F2A24]/10 text-[#1F2A24] border-[#1F2A24]/20'
              : 'bg-white text-[#6B5E53] border-[#E2D5C5]'"
          >
            <span
              class="w-2 h-2 rounded-full"
              :class="isOpenNow ? 'bg-emerald-600 animate-pulse' : 'bg-amber-600'"
            ></span>
            {{ isOpenNow ? copy.hero.openNow : copy.hero.closedNow }}
          </span>
        </div>

        <h1
          data-tc-editable="hero_title"
          class="font-display text-4xl sm:text-5xl lg:text-[3.65rem] font-bold text-[#171412] leading-[1.06] tracking-tight"
        >
          {{ copy.hero.title }}
        </h1>

        <p
          data-tc-editable="hero_subtitle"
          class="text-base sm:text-lg text-[#564B43] leading-relaxed max-w-xl"
        >
          {{ copy.hero.subtitle }}
        </p>

        <div class="flex flex-wrap items-center gap-4 pt-1">
          <button
            type="button"
            @click="$emit('open-reserve')"
            data-tc-editable="hero_cta"
            class="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-[#B85D3B] hover:bg-[#9A482A] text-white text-sm font-bold tracking-wide shadow-lg shadow-[#B85D3B]/20 transition-all hover:-translate-y-0.5 cursor-pointer"
          >
            <i class="fas fa-calendar-check text-xs"></i>
            <span>{{ copy.hero.ctaPrimary }}</span>
          </button>

          <a
            href="#menu"
            class="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-white hover:bg-[#EFE7DC] text-[#171412] text-sm font-bold border border-[#D9CBB9] transition-all cursor-pointer"
          >
            <i class="fas fa-utensils text-xs text-[#B85D3B]"></i>
            <span>{{ copy.hero.ctaSecondary }}</span>
          </a>
        </div>

        <!-- Subtle Trust & Craft Bar -->
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-[#E2D5C5]">
          <div class="space-y-1">
            <div class="text-xs font-bold text-[#171412] flex items-center gap-1.5">
              <i class="fas fa-star text-[#C99449]"></i>
              <span>{{ copy.hero.highlightFood }}</span>
            </div>
            <p class="text-[11px] text-[#7A6E65]">Food &amp; Service</p>
          </div>
          <div class="space-y-1">
            <div class="text-xs font-bold text-[#171412] flex items-center gap-1.5">
              <i class="fas fa-fire-burner text-[#B85D3B]"></i>
              <span>{{ copy.hero.highlightKitchen }}</span>
            </div>
            <p class="text-[11px] text-[#7A6E65]">Granollers Center</p>
          </div>
          <div class="space-y-1">
            <div class="text-xs font-bold text-[#171412] flex items-center gap-1.5">
              <i class="fas fa-seedling text-emerald-700"></i>
              <span>{{ copy.hero.highlightDietary }}</span>
            </div>
            <p class="text-[11px] text-[#7A6E65]">Inclusive Menu</p>
          </div>
          <div class="space-y-1">
            <div class="text-xs font-bold text-[#171412] flex items-center gap-1.5">
              <i class="fas fa-martini-glass-citrus text-[#B85D3B]"></i>
              <span>{{ copy.hero.highlightRooftop }}</span>
            </div>
            <p class="text-[11px] text-[#7A6E65]">Cocktails &amp; Music</p>
          </div>
        </div>
      </div>

      <!-- Right Hero Visual -->
      <div class="lg:col-span-6 relative">
        <div class="relative rounded-[2rem] overflow-hidden shadow-2xl border border-[#E2D5C5] aspect-[16/11] lg:aspect-[5/4.5] bg-[#171412]">
          <img
            src="/images/hero-dining.jpg"
            alt="La Seda Granollers dining table and botanical cocktail"
            class="w-full h-full object-cover"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-[#171412]/55 via-transparent to-transparent"></div>
          <div class="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 text-white">
            <div class="backdrop-blur-md bg-[#171412]/65 border border-white/15 rounded-2xl px-4 py-3">
              <p class="text-[10px] uppercase tracking-[0.2em] text-[#D9AE68] font-bold">La Seda Granollers</p>
              <p class="text-xs sm:text-sm font-medium text-[#F8F4EE]">Brunch · Lunch · Dinner · Rooftop Cocktails</p>
            </div>
            <a
              :href="info.phoneHref"
              class="hidden sm:inline-flex items-center gap-2 px-4 py-3 rounded-2xl backdrop-blur-md bg-[#F8F4EE]/90 text-[#171412] text-xs font-bold hover:bg-white transition"
            >
              <i class="fas fa-phone text-[#B85D3B]"></i>
              {{ info.phoneDisplay }}
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue';
import { RESTAURANT_INFO } from '../data/translations';

defineProps({
  copy: { type: Object, required: true },
});
defineEmits(['open-reserve']);

const info = RESTAURANT_INFO;

const isOpenNow = computed(() => {
  try {
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Madrid',
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).formatToParts(new Date());
    const map = Object.fromEntries(parts.map((p) => [p.type, p.value]));
    const mins = parseInt(map.hour, 10) * 60 + parseInt(map.minute, 10);
    const day = map.weekday;
    if (day === 'Fri' || day === 'Sat') {
      return mins >= 13 * 60 && mins < 24 * 60;
    }
    return (mins >= 13 * 60 && mins < 16 * 60) || (mins >= 20 * 60 && mins < 24 * 60);
  } catch {
    return true;
  }
});
</script>
