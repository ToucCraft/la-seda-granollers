<template>
  <div
    v-if="open"
    @click.self="$emit('close')"
    class="fixed inset-0 z-50 bg-[#12110F]/75 backdrop-blur-[2px] flex items-center justify-center p-4 sm:p-6"
  >
    <div class="bg-[#F6F4EF] border border-[#161412]/15 w-full max-w-3xl rounded-none overflow-hidden">
      <div class="px-6 py-5 border-b border-[#161412]/12 flex items-center justify-between gap-4">
        <div>
          <h3 class="font-serif text-2xl sm:text-3xl font-light text-[#161412]">
            {{ copy.modal.title }}
          </h3>
          <p class="text-xs font-light text-[#6B645C] mt-0.5">
            {{ copy.modal.subtitle }}
          </p>
        </div>

        <button
          type="button"
          @click="$emit('close')"
          class="text-2xl font-light text-[#161412] hover:opacity-60 leading-none px-2 py-1 cursor-pointer transition-opacity"
          :aria-label="copy.modal.close"
        >
          ×
        </button>
      </div>

      <div class="bg-white">
        <iframe
          :src="RESTAURANT_INFO.reservationUrl"
          title="La Seda Granollers DISH Reservation"
          class="h-[65vh] sm:h-[580px] w-full bg-white border-0"
          loading="lazy"
        ></iframe>
      </div>

      <div class="px-6 py-4 border-t border-[#161412]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[11px] uppercase tracking-[0.18em]">
        <span class="text-[#6B645C]">{{ copy.modal.fallback }}</span>
        <div class="flex flex-wrap items-center gap-6">
          <a
            :href="RESTAURANT_INFO.reservationUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="text-[#161412] border-b border-[#161412]/35 hover:border-[#161412] pb-0.5 transition-colors"
          >
            {{ copy.modal.openNewTab }} →
          </a>
          <a
            :href="RESTAURANT_INFO.phoneHref"
            class="text-[#161412] border-b border-[#161412]/35 hover:border-[#161412] pb-0.5 transition-colors"
          >
            {{ copy.modal.callNow }}
          </a>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { RESTAURANT_INFO } from '../data/translations';

defineProps({
  open: { type: Boolean, required: true },
  copy: { type: Object, required: true },
});

defineEmits(['close']);
</script>
