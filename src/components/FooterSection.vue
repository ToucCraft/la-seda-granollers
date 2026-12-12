<template>
  <footer class="bg-night text-paper/70">
    <div class="container-x pt-24 pb-10">
      <div class="font-display font-light text-paper text-[64px] sm:text-[120px] lg:text-[168px] leading-[0.85] tracking-tight">
        La Seda
      </div>

      <div class="mt-16 pt-8 border-t border-white/10 grid sm:grid-cols-3 gap-8 text-[13px]">
        <div class="space-y-1">
          <p>{{ info.address }}</p>
          <p>{{ info.city }}</p>
        </div>
        <div class="space-y-1">
          <a :href="info.phoneHref" class="block hover:text-paper transition-colors">{{ info.phoneDisplay }}</a>
          <a :href="info.emailHref" class="block hover:text-paper transition-colors">{{ info.email }}</a>
        </div>
        <nav class="flex flex-wrap sm:justify-end gap-x-6 gap-y-2 label">
          <a href="#story" class="hover:text-paper transition-colors">{{ copy.nav.story }}</a>
          <a href="#menu" class="hover:text-paper transition-colors">{{ copy.nav.menu }}</a>
          <a href="#rooftop" class="hover:text-paper transition-colors">{{ copy.nav.rooftop }}</a>
          <a href="#contact" class="hover:text-paper transition-colors">{{ copy.nav.contact }}</a>
        </nav>
      </div>

      <div class="mt-16 flex flex-col sm:flex-row justify-between gap-3 text-[12px] text-paper/40">
        <span>© {{ new Date().getFullYear() }} {{ copy.footer.rights }}</span>
        <button type="button" @click="imprintOpen = true" class="text-left hover:text-paper transition-colors cursor-pointer">
          {{ copy.footer.imprint }}
        </button>
      </div>
    </div>

    <Transition name="fade">
      <div
        v-if="imprintOpen"
        class="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm"
        @click.self="imprintOpen = false"
      >
        <div class="bg-paper text-ink max-w-md w-full p-10">
          <div class="flex items-start justify-between gap-6 mb-8">
            <h3 class="font-display text-[30px] leading-tight">{{ copy.footer.imprintTitle }}</h3>
            <button type="button" @click="imprintOpen = false" class="label cursor-pointer pt-2">✕</button>
          </div>
          <dl class="text-[14px] divide-y divide-line border-y border-line">
            <div v-for="row in imprintRows" :key="row[0]" class="py-3 flex justify-between gap-6">
              <dt class="text-muted">{{ row[0] }}</dt>
              <dd class="text-right">{{ row[1] }}</dd>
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
