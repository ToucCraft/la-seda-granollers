<template>
  <header
    class="fixed top-0 inset-x-0 z-40 transition-colors duration-300"
    :class="
      scrolled
        ? 'bg-[#F6F4EF]/95 backdrop-blur-sm border-b border-[#161412]/12 text-[#161412]'
        : 'bg-transparent border-b border-[#F6F4EF]/10 text-[#F6F4EF]'
    "
  >
    <div class="max-w-[1320px] mx-auto px-6 sm:px-12 h-20 flex items-center justify-between gap-6">
      <a
        href="#top"
        class="font-serif text-lg sm:text-xl tracking-[0.28em] uppercase font-normal shrink-0 transition-opacity hover:opacity-75"
      >
        La Seda
      </a>

      <nav class="hidden lg:flex items-center gap-9 text-[11px] uppercase tracking-[0.22em] font-normal">
        <a href="#story" class="opacity-80 hover:opacity-100 transition-opacity">{{ copy.nav.story }}</a>
        <a href="#menu" class="opacity-80 hover:opacity-100 transition-opacity">{{ copy.nav.menu }}</a>
        <a href="#rooftop" class="opacity-80 hover:opacity-100 transition-opacity">{{ copy.nav.rooftop }}</a>
        <a href="#visit" class="opacity-80 hover:opacity-100 transition-opacity">{{ copy.nav.contact }}</a>
      </nav>

      <div class="flex items-center gap-5 shrink-0">
        <div class="hidden sm:flex items-center gap-2 text-[11px] uppercase tracking-[0.18em]">
          <template v-for="(code, idx) in ['es', 'ca', 'en']" :key="code">
            <span v-if="idx > 0" class="opacity-30 select-none">/</span>
            <button
              type="button"
              @click="$emit('set-lang', code)"
              class="transition-opacity cursor-pointer uppercase"
              :class="lang === code ? 'opacity-100 underline underline-offset-4' : 'opacity-50 hover:opacity-100'"
            >
              {{ code }}
            </button>
          </template>
        </div>

        <button
          type="button"
          @click="$emit('open-reserve')"
          class="hidden sm:inline-block border border-current px-5 py-2 text-[11px] uppercase tracking-[0.22em] rounded-none transition-colors cursor-pointer"
          :class="
            scrolled
              ? 'hover:bg-[#161412] hover:text-[#F6F4EF]'
              : 'hover:bg-[#F6F4EF] hover:text-[#161412]'
          "
        >
          {{ copy.nav.reserve }}
        </button>

        <button
          type="button"
          @click="mobileOpen = !mobileOpen"
          class="lg:hidden w-8 h-8 flex flex-col items-end justify-center gap-1.5 cursor-pointer"
          aria-label="Toggle Menu"
        >
          <span
            class="block h-px w-6 bg-current transition-transform duration-300"
            :class="mobileOpen ? 'translate-y-[3.5px] rotate-45' : ''"
          ></span>
          <span
            class="block h-px w-4 bg-current transition-all duration-300"
            :class="mobileOpen ? 'w-6 -translate-y-[3.5px] -rotate-45' : ''"
          ></span>
        </button>
      </div>
    </div>

    <div
      v-if="mobileOpen"
      class="lg:hidden fixed inset-0 top-20 z-50 bg-[#F6F4EF] text-[#161412] px-6 py-10 flex flex-col justify-between border-t border-[#161412]/12"
    >
      <div class="flex flex-col divide-y divide-[#161412]/12 border-b border-[#161412]/12">
        <a href="#story" @click="mobileOpen = false" class="font-serif font-light text-3xl py-4">
          {{ copy.nav.story }}
        </a>
        <a href="#menu" @click="mobileOpen = false" class="font-serif font-light text-3xl py-4">
          {{ copy.nav.menu }}
        </a>
        <a href="#rooftop" @click="mobileOpen = false" class="font-serif font-light text-3xl py-4">
          {{ copy.nav.rooftop }}
        </a>
        <a href="#reviews" @click="mobileOpen = false" class="font-serif font-light text-3xl py-4">
          {{ copy.nav.reviews }}
        </a>
        <a href="#visit" @click="mobileOpen = false" class="font-serif font-light text-3xl py-4">
          {{ copy.nav.contact }}
        </a>
      </div>

      <div class="space-y-6 pt-8">
        <div class="flex items-center gap-4 text-[11px] uppercase tracking-[0.22em]">
          <template v-for="(code, idx) in ['es', 'ca', 'en']" :key="code">
            <span v-if="idx > 0" class="opacity-30">/</span>
            <button
              type="button"
              @click="$emit('set-lang', code)"
              class="uppercase cursor-pointer"
              :class="lang === code ? 'text-[#161412] underline underline-offset-4' : 'text-[#6B645C]'"
            >
              {{ code }}
            </button>
          </template>
        </div>

        <button
          type="button"
          @click="mobileOpen = false; $emit('open-reserve')"
          class="w-full bg-[#161412] text-[#F6F4EF] py-4 text-[11px] uppercase tracking-[0.22em] rounded-none cursor-pointer"
        >
          {{ copy.nav.reserve }}
        </button>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

defineProps({
  lang: { type: String, required: true },
  copy: { type: Object, required: true },
});

defineEmits(['set-lang', 'open-reserve']);

const mobileOpen = ref(false);
const scrolled = ref(false);

const onScroll = () => {
  scrolled.value = window.scrollY > 40;
};

onMounted(() => {
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
});

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll);
});
</script>
