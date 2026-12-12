<template>
  <header
    class="fixed inset-x-0 top-0 z-40 transition-[background-color,color,border-color] duration-500 border-b"
    :class="solid
      ? 'bg-paper/95 backdrop-blur-md text-ink border-line'
      : 'bg-transparent text-white border-transparent'"
  >
    <div class="container-x w-full h-[72px] flex items-center justify-between gap-6">
      <a href="#top" class="font-display text-[22px] sm:text-[25px] leading-none tracking-tight whitespace-nowrap">
        La Seda Granollers
      </a>

      <nav class="hidden lg:flex items-center gap-10 label">
        <a v-for="l in links" :key="l.href" :href="l.href" class="link-line">{{ copy.nav[l.key] }}</a>
      </nav>

      <div class="flex items-center gap-5 sm:gap-6">
        <div class="hidden sm:flex items-center gap-3 label" role="group" aria-label="Language">
          <button
            v-for="code in ['es', 'ca', 'en']"
            :key="code"
            type="button"
            @click="$emit('set-lang', code)"
            class="cursor-pointer transition-opacity"
            :class="lang === code ? 'opacity-100' : 'opacity-40 hover:opacity-80'"
          >
            {{ code }}
          </button>
        </div>

        <button
          type="button"
          @click="$emit('open-reserve')"
          class="hidden sm:inline-flex label border px-5 py-2.5 transition-colors cursor-pointer"
          :class="solid
            ? 'border-ink hover:bg-ink hover:text-paper'
            : 'border-white/60 hover:bg-white hover:text-ink'"
        >
          {{ copy.nav.reserve }}
        </button>

        <button
          type="button"
          @click="mobileOpen = true"
          class="lg:hidden -mr-2 w-11 h-11 inline-flex items-center justify-center cursor-pointer transition-opacity hover:opacity-70"
          aria-label="Open menu"
        >
          <span class="flex flex-col items-end gap-[6px]">
            <span class="block w-6 h-[1.5px] bg-current"></span>
            <span class="block w-4 h-[1.5px] bg-current"></span>
          </span>
        </button>
      </div>
    </div>
  </header>

  <!-- Mobile overlay -->
  <Transition name="fade">
    <div v-if="mobileOpen" class="fixed inset-0 z-50 bg-paper text-ink flex flex-col">
      <div class="container-x w-full h-[72px] flex items-center justify-between border-b border-line/70 shrink-0">
        <a href="#top" @click="mobileOpen = false" class="font-display text-[22px] sm:text-[25px] leading-none tracking-tight whitespace-nowrap">
          La Seda Granollers
        </a>
        <button
          type="button"
          class="-mr-2 w-11 h-11 inline-flex items-center justify-center cursor-pointer transition-opacity hover:opacity-60"
          aria-label="Close menu"
          @click="mobileOpen = false"
        >
          <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">
            <path d="M5 5l14 14M19 5L5 19" stroke-linecap="square" />
          </svg>
        </button>
      </div>

      <nav class="container-x w-full flex-1 flex flex-col items-center justify-center text-center gap-6 py-8">
        <a
          v-for="l in links"
          :key="l.href"
          :href="l.href"
          @click="mobileOpen = false"
          class="font-display text-[40px] sm:text-[48px] leading-[1.1] hover:text-rust transition-colors"
        >
          {{ copy.nav[l.key] }}
        </a>
      </nav>

      <div class="container-x w-full pb-10 pt-6 border-t border-line/70 space-y-6 shrink-0">
        <button
          type="button"
          class="btn-dark w-full"
          @click="mobileOpen = false; $emit('open-reserve')"
        >
          {{ copy.nav.reserve }}
        </button>

        <div class="flex items-center justify-between gap-4 label text-muted">
          <div class="flex items-center gap-4" role="group" aria-label="Language">
            <button
              v-for="code in ['es', 'ca', 'en']"
              :key="code"
              type="button"
              @click="$emit('set-lang', code)"
              class="cursor-pointer transition-colors"
              :class="lang === code ? 'text-ink' : 'text-muted/50 hover:text-ink'"
            >
              {{ code }}
            </button>
          </div>

          <a
            :href="info.instagramUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="hover:text-ink transition-colors"
          >
            Instagram ↗
          </a>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup>
import { ref, watch, onMounted, onUnmounted } from 'vue';
import { RESTAURANT_INFO } from '../data/translations';

defineProps({
  lang: { type: String, required: true },
  copy: { type: Object, required: true },
});
defineEmits(['set-lang', 'open-reserve']);

const info = RESTAURANT_INFO;

const links = [
  { href: '#story', key: 'story' },
  { href: '#menu', key: 'menu' },
  { href: '#rooftop', key: 'rooftop' },
  { href: '#contact', key: 'contact' },
];

const solid = ref(false);
const mobileOpen = ref(false);

watch(mobileOpen, (open) => {
  document.body.style.overflow = open ? 'hidden' : '';
});

const onScroll = () => {
  solid.value = window.scrollY > window.innerHeight * 0.85;
};

onMounted(() => {
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
});
onUnmounted(() => {
  document.body.style.overflow = '';
  window.removeEventListener('scroll', onScroll);
});
</script>
