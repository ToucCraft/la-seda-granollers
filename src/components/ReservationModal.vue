<template>
  <div
    v-if="open"
    class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#171412]/70 backdrop-blur-sm"
    @click.self="$emit('close')"
  >
    <div class="bg-[#F8F4EE] border border-[#E2D5C5] rounded-3xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]">
      <div class="px-6 py-4 bg-white border-b border-[#E2D5C5] flex items-center justify-between gap-4">
        <div>
          <h3 class="font-display text-xl font-bold text-[#171412]">{{ copy.modal.title }}</h3>
          <p class="text-xs text-[#6B5E53]">{{ copy.modal.subtitle }}</p>
        </div>
        <button
          type="button"
          @click="$emit('close')"
          class="w-9 h-9 rounded-full bg-[#EFE7DC] hover:bg-[#E2D5C5] text-[#171412] flex items-center justify-center transition cursor-pointer"
          :aria-label="copy.modal.close"
        >
          <i class="fas fa-times"></i>
        </button>
      </div>

      <div class="flex-1 bg-white min-h-[420px]">
        <iframe
          :src="info.reservationUrl"
          class="w-full h-[460px] border-0"
          title="La Seda Granollers Online Table Reservation"
        ></iframe>
      </div>

      <div class="px-6 py-4 bg-[#F8F4EE] border-t border-[#E2D5C5] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
        <span class="text-[#564B43]">{{ copy.modal.fallback }}</span>
        <div class="flex flex-wrap items-center gap-2">
          <a
            :href="info.reservationUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[#D9CBB9] font-bold text-[#171412] hover:border-[#B85D3B]"
          >
            <i class="fas fa-arrow-up-right-from-square text-[10px]"></i>
            <span>{{ copy.modal.openNewTab }}</span>
          </a>
          <a
            :href="info.phoneHref"
            class="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#B85D3B] text-white font-bold hover:bg-[#9A482A]"
          >
            <i class="fas fa-phone text-[10px]"></i>
            <span>{{ copy.modal.callNow }}</span>
          </a>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { RESTAURANT_INFO } from '../data/translations';

defineProps({
  open: { type: Boolean, default: false },
  copy: { type: Object, required: true },
});
defineEmits(['close']);

const info = RESTAURANT_INFO;
</script>
