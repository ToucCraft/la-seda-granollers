<template>
  <section id="top" class="relative h-[100svh] min-h-[600px] overflow-hidden bg-night text-white">
    <img
      src="/images/hero-interior.webp"
      alt="Interior y barra de La Seda Granollers"
      class="absolute inset-0 w-full h-full object-cover object-[76%_30%] sm:object-[68%_35%] hero-zoom"
      fetchpriority="high"
    />
    <div class="absolute inset-0 bg-night/55"></div>
    <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(18,19,17,0.15)_0%,rgba(18,19,17,0.65)_100%)]"></div>

    <div class="relative h-full container-x flex flex-col items-center justify-center text-center">
      <h1
        data-tc-editable="hero_title"
        v-reveal
        class="font-display font-light text-[44px] leading-[1] sm:text-[72px] lg:text-[96px] xl:text-[108px] max-w-[14ch] sm:max-w-4xl text-balance"
      >
        {{ copy.hero.title }}
      </h1>

      <span v-reveal="100" class="block w-12 h-px bg-white/40 my-8 sm:my-10"></span>

      <p
        data-tc-editable="hero_subtitle"
        v-reveal="150"
        class="text-[15px] sm:text-[17px] text-white/80 leading-relaxed max-w-xl font-light text-balance"
      >
        {{ copy.hero.subtitle }}
      </p>

      <div v-reveal="250" class="mt-10 sm:mt-12 flex flex-col sm:flex-row items-center gap-5 sm:gap-8">
        <button
          type="button"
          data-tc-editable="hero_cta"
          @click="$emit('open-reserve')"
          class="btn-light min-w-[220px]"
        >
          {{ copy.hero.ctaPrimary }}
        </button>
        <a href="#menu" class="label link-line text-white/90">{{ copy.hero.ctaSecondary }}</a>
      </div>
    </div>

    <!-- Bottom status -->
    <div class="absolute inset-x-0 bottom-0">
      <div class="container-x pb-6 sm:pb-8 flex items-center justify-center gap-3 label text-white/60">
        <span class="w-1.5 h-1.5 rounded-full" :class="schedule.isOpen ? 'bg-emerald-400' : 'bg-white/40'"></span>
        <span>{{ statusText }}</span>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';

const props = defineProps({
  copy: { type: Object, required: true },
});
defineEmits(['open-reserve']);

const now = ref(new Date());
let timer;

onMounted(() => {
  timer = setInterval(() => {
    now.value = new Date();
  }, 60_000);
});
onUnmounted(() => clearInterval(timer));

const schedule = computed(() => {
  try {
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Madrid',
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).formatToParts(now.value);
    const map = Object.fromEntries(parts.map((p) => [p.type, p.value]));
    const hour = parseInt(map.hour, 10) % 24;
    const mins = hour * 60 + parseInt(map.minute, 10);
    const day = map.weekday;

    // Fri–Sat: 13:00–00:00 continuous
    if (day === 'Fri' || day === 'Sat') {
      if (mins >= 13 * 60) return { isOpen: true, nextOpen: null };
      return { isOpen: false, nextOpen: '13:00' };
    }

    // Mon–Thu & Sun: 13:00–16:00, 20:00–00:00
    if ((mins >= 13 * 60 && mins < 16 * 60) || mins >= 20 * 60) {
      return { isOpen: true, nextOpen: null };
    }
    if (mins < 13 * 60) {
      return { isOpen: false, nextOpen: '13:00' };
    }
    return { isOpen: false, nextOpen: '20:00' };
  } catch {
    return { isOpen: true, nextOpen: null };
  }
});

const statusText = computed(() => {
  if (schedule.value.isOpen) return props.copy.hero.openNow;
  return props.copy.hero.closedAt.replace('{time}', schedule.value.nextOpen);
});
</script>
