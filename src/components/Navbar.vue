<template>
  <header
    class="sticky top-0 z-40 transition-all duration-300 border-b"
    :class="scrolled
      ? 'bg-[#F8F4EE]/95 backdrop-blur-md border-[#E2D5C5] shadow-sm'
      : 'bg-[#F8F4EE]/85 backdrop-blur-sm border-transparent'"
  >
    <div class="max-w-7xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between gap-4">
      <!-- Brand -->
      <a href="#top" class="flex items-center gap-3 group shrink-0">
        <div class="w-10 h-10 rounded-full bg-[#171412] text-[#F8F4EE] flex items-center justify-center font-serif text-lg font-semibold tracking-tight group-hover:bg-[#B85D3B] transition-colors">
          LS
        </div>
        <div class="leading-tight">
          <div class="font-display text-lg sm:text-xl font-bold tracking-tight text-[#171412]">
            La Seda
          </div>
          <div class="text-[10px] uppercase tracking-[0.22em] text-[#B85D3B] font-semibold">
            Granollers
          </div>
        </div>
      </a>

      <!-- Desktop Nav Links -->
      <nav class="hidden lg:flex items-center gap-7 text-sm font-medium text-[#2A2521]">
        <a href="#story" class="hover:text-[#B85D3B] transition-colors">{{ copy.nav.story }}</a>
        <a href="#menu" class="hover:text-[#B85D3B] transition-colors">{{ copy.nav.menu }}</a>
        <a href="#rooftop" class="hover:text-[#B85D3B] transition-colors">{{ copy.nav.rooftop }}</a>
        <a href="#reviews" class="hover:text-[#B85D3B] transition-colors">{{ copy.nav.reviews }}</a>
        <a href="#contact" class="hover:text-[#B85D3B] transition-colors">{{ copy.nav.contact }}</a>
      </nav>

      <!-- Actions: Language Toggle + Reserve CTA -->
      <div class="flex items-center gap-2.5 sm:gap-3 shrink-0">
        <div
          class="inline-flex items-center bg-[#EFE7DC] p-1 rounded-full border border-[#E2D5C5]"
          role="group"
          aria-label="Language switch"
        >
          <button
            v-for="code in ['es', 'ca', 'en']"
            :key="code"
            type="button"
            @click="$emit('set-lang', code)"
            class="px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider transition-all cursor-pointer"
            :class="lang === code
              ? 'bg-[#171412] text-[#F8F4EE] shadow-xs'
              : 'text-[#6B5E53] hover:text-[#171412]'"
          >
            {{ code }}
          </button>
        </div>

        <button
          type="button"
          @click="$emit('open-reserve')"
          class="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#B85D3B] hover:bg-[#9A482A] text-white text-xs font-bold uppercase tracking-wider shadow-sm transition-all cursor-pointer"
        >
          <i class="fas fa-calendar-check text-[11px]"></i>
          <span>{{ copy.nav.reserve }}</span>
        </button>

        <button
          type="button"
          @click="mobileOpen = !mobileOpen"
          class="lg:hidden w-10 h-10 rounded-full border border-[#E2D5C5] bg-white/80 flex items-center justify-center text-[#171412] cursor-pointer"
          aria-label="Toggle Menu"
        >
          <i class="fas" :class="mobileOpen ? 'fa-times' : 'fa-bars'"></i>
        </button>
      </div>
    </div>

    <!-- Mobile Menu Drawer -->
    <div v-if="mobileOpen" class="lg:hidden border-t border-[#E2D5C5] bg-[#F8F4EE] px-6 py-5 space-y-3">
      <div class="grid grid-cols-2 gap-3 text-sm font-medium text-[#171412]">
        <a @click="mobileOpen = false" href="#story" class="py-2 hover:text-[#B85D3B]">{{ copy.nav.story }}</a>
        <a @click="mobileOpen = false" href="#menu" class="py-2 hover:text-[#B85D3B]">{{ copy.nav.menu }}</a>
        <a @click="mobileOpen = false" href="#rooftop" class="py-2 hover:text-[#B85D3B]">{{ copy.nav.rooftop }}</a>
        <a @click="mobileOpen = false" href="#reviews" class="py-2 hover:text-[#B85D3B]">{{ copy.nav.reviews }}</a>
        <a @click="mobileOpen = false" href="#contact" class="py-2 hover:text-[#B85D3B]">{{ copy.nav.contact }}</a>
      </div>
      <button
        type="button"
        @click="mobileOpen = false; $emit('open-reserve')"
        class="w-full py-3 rounded-full bg-[#B85D3B] hover:bg-[#9A482A] text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2"
      >
        <i class="fas fa-calendar-check"></i>
        <span>{{ copy.nav.reserve }}</span>
      </button>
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

const scrolled = ref(false);
const mobileOpen = ref(false);

const onScroll = () => {
  scrolled.value = window.scrollY > 18;
};

onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }));
onUnmounted(() => window.removeEventListener('scroll', onScroll));
</script>
