<template>
  <Transition name="fade">
    <div
      v-if="open"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-black/60 backdrop-blur-sm"
      @click.self="$emit('close')"
    >
      <div class="bg-paper w-full max-w-2xl flex flex-col max-h-[92vh]">
        <div class="px-8 pt-8 pb-6 flex items-start justify-between gap-6 border-b border-line">
          <div>
            <h3 class="font-display text-[34px] leading-none">{{ copy.modal.title }}</h3>
            <p class="mt-3 text-[13px] text-muted">{{ copy.modal.subtitle }}</p>
          </div>
          <button
            type="button"
            @click="$emit('close')"
            class="label cursor-pointer pt-1"
            :aria-label="copy.modal.close"
          >
            ✕
          </button>
        </div>

        <div class="flex-1 bg-white min-h-[420px]">
          <iframe
            :src="info.reservationUrl"
            class="w-full h-[480px] border-0"
            title="La Seda Granollers — Reservas"
          ></iframe>
        </div>

        <div class="px-8 py-5 border-t border-line flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <span class="text-[13px] text-muted">{{ copy.modal.fallback }}</span>
          <div class="flex items-center gap-6 label">
            <a :href="info.reservationUrl" target="_blank" rel="noopener noreferrer" class="link-line">
              {{ copy.modal.openNewTab }} ↗
            </a>
            <a :href="info.phoneHref" class="link-line">{{ info.phoneDisplay }}</a>
          </div>
        </div>
      </div>
    </div>
  </Transition>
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
