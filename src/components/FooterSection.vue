<template>
  <footer class="bg-[#171412] text-[#D7CCC0] py-14 border-t border-[#2A2521]">
    <div class="max-w-7xl mx-auto px-5 sm:px-8">
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-[#2A2521]">
        <div class="space-y-1.5">
          <div class="font-display text-2xl font-bold text-[#F8F4EE]">La Seda Granollers</div>
          <p class="text-xs text-[#A89B8F]">{{ copy.footer.tagline }}</p>
        </div>

        <div class="flex flex-wrap items-center gap-5 text-xs font-semibold">
          <a href="#story" class="hover:text-[#D9AE68] transition">{{ copy.nav.story }}</a>
          <a href="#menu" class="hover:text-[#D9AE68] transition">{{ copy.nav.menu }}</a>
          <a href="#rooftop" class="hover:text-[#D9AE68] transition">{{ copy.nav.rooftop }}</a>
          <a href="#contact" class="hover:text-[#D9AE68] transition">{{ copy.nav.contact }}</a>
          <button type="button" @click="imprintOpen = true" class="hover:text-[#D9AE68] underline cursor-pointer">
            {{ copy.footer.imprint }}
          </button>
        </div>
      </div>

      <div class="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#8C7B6E]">
        <span>© {{ new Date().getFullYear() }} {{ copy.footer.rights }}</span>
        <span>{{ info.address }}, {{ info.city }} · {{ info.phoneDisplay }}</span>
      </div>
    </div>

    <!-- Legal Imprint Modal -->
    <div
      v-if="imprintOpen"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      @click.self="imprintOpen = false"
    >
      <div class="bg-[#F8F4EE] text-[#171412] rounded-3xl border border-[#E2D5C5] max-w-md w-full p-6 space-y-4 shadow-2xl">
        <div class="flex items-center justify-between">
          <h3 class="font-display text-xl font-bold">{{ copy.footer.imprintTitle }}</h3>
          <button type="button" @click="imprintOpen = false" class="text-[#6B5E53] hover:text-[#171412] cursor-pointer">
            <i class="fas fa-times"></i>
          </button>
        </div>
        <div class="text-sm space-y-1.5 text-[#564B43]">
          <p><strong class="text-[#171412]">Owner / Titular:</strong> {{ info.imprint.owner }}</p>
          <p><strong class="text-[#171412]">Address:</strong> {{ info.imprint.address }}</p>
          <p><strong class="text-[#171412]">Phone:</strong> {{ info.imprint.phone }}</p>
          <p><strong class="text-[#171412]">Email:</strong> {{ info.imprint.email }}</p>
          <p><strong class="text-[#171412]">Tax ID / NIF:</strong> {{ info.imprint.taxId }}</p>
        </div>
      </div>
    </div>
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
</script>
