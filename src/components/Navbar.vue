<template>
  <header
    class="fixed inset-x-0 top-0 z-40 transition-[background-color,color,border-color] duration-500 border-b"
    :class="solid
      ? 'bg-paper/95 backdrop-blur-md text-ink border-line'
      : 'bg-transparent text-white border-transparent'"
  >
    <div class="container-x h-[72px] flex items-center justify-between gap-6">
      <a href="#top" class="font-display text-[26px] leading-none tracking-tight">
        La Seda
      </a>

      <nav class="hidden lg:flex items-center gap-10 label">
        <a v-for="l in links" :key="l.href" :href="l.href" class="link-line">{{ copy.nav[l.key] }}</a>
      </nav>

      <div class="flex items-center gap-6">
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
          class="lg:hidden label cursor-pointer"
          aria-label="Menu"
        >
          Menu
        </button>
      </div>
    </div>
  </header>

  <!-- Mobile overlay -->
  <Transition name="fade">
    <div v-if="mobileOpen" class="fixed inset-0 z-50 bg-paper text-ink flex flex-col">
      <div class="container-x h-[72px] flex items-center justify-between">
        <span class="font-display text-[26px] leading-none">La Seda</span>
        <button type="button" class="label cursor-pointer" @click="mobileOpen = false">✕</button>
      </div>
      <nav class="container-x flex-1 flex flex-col justify-center gap-5">
        <a
          v-for="l in links"
          :key="l.href"
          :href="l.href"
          @click="mobileOpen = false"
          class="font-display text-5xl"
        >
          {{ copy.nav[l.key] }}
        </a>
      </nav>
      <div class="container-x pb-10 flex items-center justify-between gap-4">
        <div class="flex items-center gap-4 label">
          <button
            v-for="code in ['es', 'ca', 'en']"
            :key="code"
            type="button"
            @click="$emit('set-lang', code)"
            :class="lang === code ? 'opacity-100' : 'opacity-40'"
          >
            {{ code }}
          </button>
        </div>
        <button type="button" class="btn-dark" @click="mobileOpen = false; $emit('open-reserve')">
          {{ copy.nav.reserve }}
        </button>
      </div>
    </div>
  </Transition>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

defineProps({
  lang: { type: String, required: true },
  copy: { type: Object, required: true },
});
defineEmits(['set-lang', 'open-reserve']);

const links = [
  { href: '#story', key: 'story' },
  { href: '#menu', key: 'menu' },
  { href: '#rooftop', key: 'rooftop' },
  { href: '#contact', key: 'contact' },
];

const solid = ref(false);
const mobileOpen = ref(false);

const onScroll = () => {
  solid.value = window.scrollY > window.innerHeight * 0.85;
};

onMounted(() => {
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
});
onUnmounted(() => window.removeEventListener('scroll', onScroll));
</script>
