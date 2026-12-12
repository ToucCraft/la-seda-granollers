<template>
  <footer class="bg-night text-paper/70">
    <div class="container-x pt-20 sm:pt-24 pb-10">
      <div class="text-center font-display font-light text-paper text-[40px] sm:text-[76px] lg:text-[108px] leading-[0.95] tracking-tight text-balance">
        La Seda Granollers
      </div>

      <div class="mt-14 sm:mt-16 pt-10 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-10 sm:gap-8 text-[13px] text-center sm:text-left">
        <div class="space-y-1.5">
          <p class="text-paper/90">{{ info.address }}</p>
          <p>{{ info.city }}</p>
        </div>

        <div class="space-y-1.5 sm:text-center">
          <a :href="info.phoneHref" class="block hover:text-paper transition-colors">{{ info.phoneDisplay }}</a>
          <a :href="info.emailHref" class="block hover:text-paper transition-colors break-all">{{ info.email }}</a>
          <a
            :href="info.instagramUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1.5 pt-1 text-paper/90 hover:text-white transition-colors"
          >
            <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
            </svg>
            <span>{{ info.instagramHandle }}</span>
          </a>
        </div>

        <nav class="flex flex-wrap justify-center sm:justify-end items-start gap-x-6 gap-y-2.5 label">
          <a href="#story" class="hover:text-paper transition-colors">{{ copy.nav.story }}</a>
          <a href="#menu" class="hover:text-paper transition-colors">{{ copy.nav.menu }}</a>
          <a href="#rooftop" class="hover:text-paper transition-colors">{{ copy.nav.rooftop }}</a>
          <a href="#contact" class="hover:text-paper transition-colors">{{ copy.nav.contact }}</a>
        </nav>
      </div>

      <div class="mt-14 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3 text-[12px] text-paper/45">
        <span>© {{ new Date().getFullYear() }} {{ copy.footer.rights }}</span>
        <button type="button" @click="imprintOpen = true" class="hover:text-paper transition-colors cursor-pointer">
          {{ copy.footer.imprint }}
        </button>
      </div>
    </div>

    <Transition name="fade">
      <div
        v-if="imprintOpen"
        class="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm"
        @click.self="imprintOpen = false"
      >
        <div class="bg-paper text-ink max-w-md w-full p-8 sm:p-10">
          <div class="flex items-start justify-between gap-6 mb-8">
            <h3 class="font-display text-[28px] sm:text-[30px] leading-tight">{{ copy.footer.imprintTitle }}</h3>
            <button type="button" @click="imprintOpen = false" class="label cursor-pointer pt-2">✕</button>
          </div>
          <dl class="text-[14px] divide-y divide-line border-y border-line">
            <div v-for="row in imprintRows" :key="row[0]" class="py-3 flex justify-between gap-6">
              <dt class="text-muted shrink-0">{{ row[0] }}</dt>
              <dd class="text-right break-words min-w-0">{{ row[1] }}</dd>
            </div>
          </dl>
        </div>
      </div>
    </Transition>
  </footer>
</template>

<script setup>
import { ref } from 'vue';
import { RESTAURANT_INFO } from '../data/translations';

defineProps({
  copy: { type: Object, required: true },
});

const info = RESTAURANT_INFO;
const imprintOpen = ref(false);
const imprintRows = [
  ['Titular', info.imprint.owner],
  ['Dirección', info.imprint.address],
  ['Teléfono', info.imprint.phone],
  ['Email', info.imprint.email],
  ['NIF', info.imprint.taxId],
];
</script>
