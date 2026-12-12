<template>
  <section id="top" class="relative h-[100svh] min-h-[620px] overflow-hidden bg-night text-white">
    <img
      src="/images/hero-dining.jpg"
      alt="La Seda Granollers"
      class="absolute inset-0 w-full h-full object-cover hero-zoom"
    />
    <div class="absolute inset-0 bg-black/45"></div>
    <div class="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/60 to-transparent"></div>

    <div class="relative h-full container-x flex flex-col justify-end pb-14 sm:pb-20">
      <p data-tc-editable="hero_eyebrow" v-reveal class="label text-white/70 mb-6">
        {{ copy.hero.eyebrow }}
      </p>

      <h1
        data-tc-editable="hero_title"
        v-reveal="100"
        class="font-display font-light text-[52px] sm:text-[84px] lg:text-[112px] leading-[0.95] max-w-5xl"
      >
        {{ copy.hero.title }}
      </h1>

      <div class="mt-10 sm:mt-14 flex flex-col lg:flex-row lg:items-end justify-between gap-10">
        <p
          data-tc-editable="hero_subtitle"
          v-reveal="200"
          class="text-[15px] sm:text-base text-white/75 leading-relaxed max-w-md font-light"
        >
          {{ copy.hero.subtitle }}
        </p>

        <div v-reveal="300" class="flex flex-wrap items-center gap-6">
          <button
            type="button"
            data-tc-editable="hero_cta"
            @click="$emit('open-reserve')"
            class="btn-light"
          >
            {{ copy.hero.ctaPrimary }}
          </button>
          <a href="#menu" class="label link-line text-white/90">{{ copy.hero.ctaSecondary }}</a>
        </div>
      </div>

      <div class="mt-12 pt-6 border-t border-white/20 flex flex-wrap items-center justify-between gap-4 label text-white/60">
        <span class="flex items-center gap-2.5">
          <span class="w-1.5 h-1.5 rounded-full" :class="isOpenNow ? 'bg-emerald-400' : 'bg-white/40'"></span>
          {{ isOpenNow ? copy.hero.openNow : copy.hero.closedNow }}
        </span>
        <a :href="info.phoneHref" class="link-line hover:text-white transition-colors">{{ info.phoneDisplay }}</a>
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
